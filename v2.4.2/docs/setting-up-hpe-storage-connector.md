---
title: "Setting Up HPE Storage Connector"
description: "Load the array list, set up the connector and run it in Nomad."
reading_time: 6
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:20:38.253Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e6d96354-6c74-4929-85c3-70a96e3cb9e8"
---

The HPE Storage Connector brings the performance, capacity and hardware status of HPE XP8 arrays into HEAL. It reads them from the REST API of HPE XP Performance Advisor and runs as a container that Nomad manages on a HEAL server.

## How the connector works {#how-the-connector-works}

1.  It signs in to Performance Advisor and renews the session token every 45 minutes.
2.  At every scheduled run, it requests the data of each array.
3.  It keeps only the hosts, ports, MP blades and pools that are in the array list you load in step 1.
4.  It converts the values to HEAL KPIs and sends them to HEAL through HAProxy.

| Performance Advisor data | KPIs |
| --- | --- |
| `/pa/REST/api/perf/hostview` | Host I/O (11) |
| `/pa/REST/api/perf/port` | Ports (9) and port errors (10) |
| `/pa/REST/api/perf/mpblade` | MP blades and cache partitions (5) |
| `/pa/REST/api/perf/pools` | Pools (7) |
| Hardware status | Availability of the hardware components (13) |

For the full list, see [HPE XP8 Storage KPI reference](csv-kpi-reference-hpe-xp8-storage.md).

## Before you begin {#before-you-begin}

-   Complete the HPE XP8 part of [HPE Storage — Prerequisites](prereq-storage-hpe.md), including the four exports.
-   Back up the `appsone` database. The steps below add tables and rows to it.
-   Check that Percona, Redis, RabbitMQ, HAProxy and the scheduler service are running.
-   In Control Center, create or choose the service, the component instance (HPE XP8 Storage) and the agent for each array. You need their identifiers in step 2.
-   Choose the server that runs the connector. It needs 2,000 MHz of CPU, 2,048 MB of memory, and ports 11166 (JMX), 11211 (HTTP) and 11212 (gRPC) free.
-   Install Python 3.7 or later on the machine where you run the script in step 1.
-   Get the connector package from HEAL.

| File in the package | What it does |
| --- | --- |
| `populate_hpe_xppa_mapping.py` | Builds the array list from the four exports |
| `hpe_storage_connector_domain.sql` | Adds the KPI definitions, the mappings and the schedule |
| `connector-configuration.sql` | Registers the connector and its settings |
| `heal-hpestorage-connector.nomad` | Nomad job of the connector |
| Connector image | Container image. Load it into the registry that your HEAL servers use |

## Step 1: Load the array list {#step-1-load-the-array-list}

Run the script on the four exports:

```bash
python3 populate_hpe_xppa_mapping.py \
  --array data_arraydetails.txt \
  --hostview data_perf_hostview.txt \
  --lun data_perf_lun_all.txt \
  --ldev data_conf_ldev.txt \
  --out hpe_xppa_seed.sql
```

Load the result into the `appsone` database:

```bash
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < hpe_xppa_seed.sql
```

Give each array an identifier. You use the same value in step 2, and the connector matches the array to HEAL with it.

```sql
UPDATE hpe_xppa_array
SET instance_identifier = '<entity identifier>'
WHERE array_serial_number = <serial number>;
```

## Step 2: Load the KPI definitions and mappings {#step-2-load-the-kpi-definitions-and-mappings}

In `hpe_storage_connector_domain.sql`, set these values. If you monitor more than one array, repeat the rows for each one.

| Where | What to set |
| --- | --- |
| `domain_entities`, column `entity_identifier` | The identifier that you gave the array in step 1, in all four rows |
| `domain_to_heal_instance_mappings` | The HEAL agent, instance and service identifiers of the array |
| Schedule of the `HPEStorage_KPI` job | Your collection interval |

The default schedule, `* * * * * ? *`, runs the job every second. Change it before you use the connector in production.

Then load the file:

```bash
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < hpe_storage_connector_domain.sql
```

## Step 3: Load the connector settings {#step-3-load-the-connector-settings}

In `connector-configuration.sql`, replace the placeholders:

| Setting | What to set |
| --- | --- |
| `HpeStorage.host.port` | Address of the Performance Advisor server, for example `https://pa-server.example.com:443` |
| `HpeStorage.username` | Performance Advisor user name, Base64-encoded |
| `HpeStorage.password` | Performance Advisor password, Base64-encoded |
| `datasource.url` | Host and port of your Percona database |
| `datasource.username` | Percona user name |
| `datasource.password` | Percona password, Base64-encoded |
| `data.receiver.kpi.endpoint` | `https://<HAProxy host>:9998/raw-agents-kpi-data` |
| `account_id` of the connector instance | ID of your HEAL account |

The `datasource` settings appear three times, for the extractor, the transformer and the loader. Set all three.

Encode each user name and password separately:

```bash
echo -n '<value>' | base64
```

You can keep the defaults of the other settings. You may need these two later:

-   `HpeStorage.session.timeout.minutes` is the number of minutes after which the connector renews its session token, 45 by default. Keep it below 60, because Performance Advisor ends a session after 60 minutes.
-   `HpeStorage.entity.types` lists the types of data to collect. By default, these are `HPE_XP_HOST`, `HPE_XP_PORT`, `HPE_XP_MPBLADE` and `HPE_XP_POOL`.

Then load the file:

```bash
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < connector-configuration.sql
```

## Step 4: Check the configuration {#step-4-check-the-configuration}

Check the array list:

```sql
SELECT a.array_serial_number, a.array_type, a.instance_identifier,
       COUNT(DISTINCT m.host) AS hosts,
       COUNT(DISTINCT m.port) AS ports,
       COUNT(DISTINCT m.pool_id) AS pools,
       COUNT(DISTINCT m.mp_blade) AS mp_blades
FROM hpe_xppa_array a
LEFT JOIN hpe_xppa_host_port_map m
  ON a.array_serial_number = m.array_serial_number AND m.is_active = 1
GROUP BY a.array_serial_number, a.array_type, a.instance_identifier;
```

Every array must have an `array_type` (16 for HPE XP8), an `instance_identifier` and counts above 0.

Check the KPI definitions:

```sql
SELECT url_path, COUNT(*)
FROM domain_url_kpi_mapping
WHERE domain = 'hpe_storage'
GROUP BY url_path;
```

The result must include 11 KPIs for `hostview`, 19 for `port`, 5 for `mpblade` and 7 for `pools`.

## Step 5: Deploy the connector {#step-5-deploy-the-connector}

In `heal-hpestorage-connector.nomad`, set these values:

| Item | What to set |
| --- | --- |
| `constraint` | IP address of the server that runs the connector |
| `image` | `<registry>/<connector image>:<tag>` |
| `QUEUE_NAME` | The queue name in the scheduler arguments, `HPES-1-connector` by default. Both must be the same. |
| `extra_hosts` | IP addresses of your HEAL servers |
| `volumes` | Paths of the log directory and the certificate files on the server |

On that server, check that the log directory exists, and that the certificate directory contains `cacerts`, `appnomic-keystore.jks` and `appnomic-truststore.jks`:

```bash
ls -ld /opt/Heal/centralized_logs/heal-hpestorage-connector
ls -l /opt/Heal/Appsone_Service/data/cert/
```

If Performance Advisor uses a certificate from a private certificate authority, import the CA certificate into `cacerts`.

Check the job, then start it:

```bash
nomad job validate heal-hpestorage-connector.nomad
nomad job plan heal-hpestorage-connector.nomad
nomad job run heal-hpestorage-connector.nomad
nomad job status heal-hpestorage-connector
```

The status must be `running`.

## Step 6: Check the data {#step-6-check-the-data}

Open the connector log:

```bash
tail -f /opt/Heal/centralized_logs/heal-hpestorage-connector/*.log
```

Look for these messages:

-   `Loaded instance-to-serial mapping` shows the identifier and the serial number of each array.
-   `Loaded array topology for N arrays` shows how many hosts, ports, pools and MP blades the connector monitors.

Then open the component instance of the array in HEAL and check that its KPIs have values.

## When arrays, hosts or ports change {#when-arrays-hosts-or-ports-change}

The connector does not report a new host, port, MP blade or pool until it is in the array list. Save the four exports again, then run the script with the previous SQL file. The new file contains only the changes.

```bash
python3 populate_hpe_xppa_mapping.py \
  --array data_arraydetails.txt \
  --hostview data_perf_hostview.txt \
  --lun data_perf_lun_all.txt \
  --ldev data_conf_ldev.txt \
  --prev-sql hpe_xppa_seed.sql \
  --out hpe_xppa_delta.sql
```

```bash
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < hpe_xppa_delta.sql
```

Items that no longer exist are marked as inactive. Add `--hard-delete true` to delete them instead.

Give a new array its identifier and mappings as in steps 1 and 2.

## Stop the connector {#stop-the-connector}

```bash
nomad job stop heal-hpestorage-connector
```

## Troubleshooting {#troubleshooting}

| Message or symptom | Cause | What to do |
| --- | --- | --- |
| `No array serial number mapping found for instance identifier` | The array has no `instance_identifier`, or it differs from `entity_identifier` in `domain_entities` | Set the same value in both places (steps 1 and 2) |
| `hpe-storage kpis unavailable for the entity types in Heal` | The KPI definitions are not loaded, or the entity types do not match | Load `hpe_storage_connector_domain.sql` and check `HpeStorage.entity.types` |
| `Failed to refresh session token` | The address is wrong, or the server cannot be reached | Check `HpeStorage.host.port`, `HpeStorage.auth.url` and the network path |
| Error 401 from Performance Advisor | The session ended before the token was renewed, or Performance Advisor was restarted | Lower `HpeStorage.session.timeout.minutes` |
| Wrong `arrayType` in the requests | The array has no `array_type`, or the array list is not loaded | Check `array_type` in `hpe_xppa_array` (step 4) |
| `No KPIs mapped to URL` or `No MetricFieldConfig found for metric` | The definition of the KPI is missing from `domain_url_kpi_mapping` | Compare the counts in step 4 |
| A host, port or pool is missing in HEAL | It is not in the array list | Update the list, as in "When arrays, hosts or ports change" |

## Related documentation {#related-documentation}

-   [HPE Storage — Prerequisites](prereq-storage-hpe.md)
-   [HPE XP8 Storage KPI reference](csv-kpi-reference-hpe-xp8-storage.md)
-   [Standard Installation Procedure (All Connectors)](standard-installation-procedure-all-connectors.md)
-   [Validation &amp; Go-Live Checklist](heal-connectors-sop-validation-go-live-checklist.md)
