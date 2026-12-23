---
title: "Setting Up Riverbed Connector"
description: "Load the settings, map the hosts and run the connector in Nomad."
reading_time: 7
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:57:01.316Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "30618ba1-8bd9-4297-80c5-32e52c36b5af"
---

The Riverbed Connector brings the traffic of your branch links into HEAL. It reads the traffic from the reporting REST API of Riverbed NetProfiler and runs as a container that Nomad manages on a HEAL server.

This guide covers NetProfiler only. For Riverbed AppResponse, see [Riverbed Integration](supported-technologies-riverbed.md).

## How the connector works {#how-the-connector-works}

1.  At every scheduled run, the scheduler service sends a request to the connector through a RabbitMQ queue.
2.  The connector asks NetProfiler for a report on the branch interface. It sets the start and end time of the report itself.
3.  NetProfiler returns the hosts with the most traffic on that interface, one row for each host.
4.  The connector finds the HEAL host instance of each host address, adds the values to it as KPIs, and sends them to HEAL through HAProxy.

Each row has these columns:

| Column ID | Value |
| --- | --- |
| `6` | Host address |
| `57` | KPI Avg % Util, as a percentage |
| `33` | KPI Avg Bytes/s, in bytes per second |
| `34` | KPI Avg Packets/s, in packets per second |

## Before you begin {#before-you-begin}

-   Complete the NetProfiler prerequisites in [Riverbed Integration](supported-technologies-riverbed.md), including the check with `curl`.
-   Back up the `appsone` database. The steps below add tables and rows to it.
-   Check that Control Center, Percona, Redis, the Redis microservice, RabbitMQ, HAProxy and the scheduler service are running.
-   In Control Center, create or choose the account, the application and the service. Create a host instance for each host to monitor, create an agent, and map the agent to the host instances. You need the identifiers of the service, the host instances and the agent in step 4. See [Managing Hosts](managing-hosts.md), [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
-   Choose the server that runs the connector. It needs Docker and Nomad, and it must reach NetProfiler, Percona, Redis, RabbitMQ and HAProxy.
-   Get the connector package from HEAL and copy it to that server.

| File in the package | What it does |
| --- | --- |
| Image file (`.tar`) | Container image of the connector |
| `adapter.sql` | Creates the connector tables |
| `adapter-insert.sql` | Adds the connector, its settings and its schedule |
| `connector-consul-kv.txt` | Consul keys of the connector |
| `heal-riverbed-connector.nomad` | Nomad job of the connector |

## Step 1: Load the connector image {#step-1-load-the-connector-image}

Extract the package and load the image:

```bash
tar -xvf <package>.tar.gz
docker load -i <image file>.tar
```

The second command prints the name and tag of the image. Tag the image for the registry that your HEAL servers use, then push it:

```bash
docker tag heal-riverbed-connector:<tag> \
  <registry>/heal-riverbed-connector:<tag>
docker push <registry>/heal-riverbed-connector:<tag>
```

If you use Podman, run the same commands with `podman` instead of `docker`.

## Step 2: Import the certificates {#step-2-import-the-certificates}

The connector trusts the certificates in `/opt/Heal/Appsone_Service/data/cert/cacerts`. This file must contain:

-   The certificate of HAProxy, because the connector sends the KPIs to HEAL over SSL.
-   The certificate of NetProfiler, if it is self-signed. If it comes from a private certificate authority, import the CA certificate instead.

Save a copy of `cacerts` first. Then get each certificate and import it:

```bash
echo -n | openssl s_client -connect '<server IP>:<port>' \
  | sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' > /tmp/<name>.crt
keytool -import -trustcacerts \
  -keystore /opt/Heal/Appsone_Service/data/cert/cacerts \
  -alias <name> -file /tmp/<name>.crt
```

For HAProxy, use port 9998. `keytool` asks for the password of the keystore, and then whether to trust the certificate. Answer `yes`. If it says that the certificate already exists in the keystore, answer `no` and continue.

## Step 3: Load the connector settings {#step-3-load-the-connector-settings}

Open `adapter-insert.sql`. The settings are in the `INSERT` statements for `mst_connector_worker_parameters` and `mst_connector_instance_worker_parameters_mapping`, each with a name and a value.

To find the lines with the address of the NetProfiler API and the request body, run:

```bash
grep -nE 'api/profiler|traffic_expression' adapter-insert.sql
```

Set these values:

| Setting | What to set |
| --- | --- |
| Address of the NetProfiler API | `https://<server>:<port>/api/profiler/1.17/reporting/reports/synchronous` |
| Sign-in to NetProfiler | The NetProfiler account for HEAL |
| Request body | The branch interface to report on, as described below |
| `datasource.url` | Host and port of your Percona database. Leave the rest of the address as it is. |
| `datasource.username` | Percona user name |
| `datasource.password` | Percona password, Base64-encoded |
| `data.receiver.kpi.endpoint` | `https://<HAProxy host>:9998/raw-agents-kpi-data` |
| Account | Identifier of your HEAL account, in the statements for `mst_connector_instance_details` and `scheduler_details` |

To encode the Percona password:

```bash
echo -n '<password>' | base64
```

In the request body, set these two values and leave the others as they are:

| Value | What to set |
| --- | --- |
| `traffic_expression` | `interface <router IP>:<index>`, with the IP address of the branch router and the index of its interface |
| `limit` | The number of hosts in the report. The hosts with the most traffic come first. |

**If another HEAL connector is already installed,** its settings are in the same tables. Compare both SQL files with the existing rows first, so that you do not replace a table or add a row twice.

Then load the two files in this order:

```bash
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < adapter.sql
mysql -h <percona IP> -P <percona port> -u <user name> -p \
  appsone < adapter-insert.sql
```

## Step 4: Map the hosts {#step-4-map-the-hosts}

The connector finds the host instance of each host address in the table `domain_to_heal_instance_mappings`. Add one row for each host:

```sql
INSERT INTO domain_to_heal_instance_mappings
  (domain_instance_name, heal_agent_uid, heal_instance_name,
   heal_service_name, domain)
VALUES
  ('<host address>', '<agent identifier>', '<host instance identifier>',
   '<service identifier>', '<domain>');
```

| Value | What to enter |
| --- | --- |
| `<host address>` | IP address of the host, as NetProfiler reports it |
| `<agent identifier>`, `<host instance identifier>`, `<service identifier>` | The identifiers from Control Center |
| `<domain>` | The value of the `domain` setting in `adapter-insert.sql` |

A host that has no row gets no KPIs in HEAL.

## Step 5: Check the schedule {#step-5-check-the-schedule}

Show the schedule of the connector and the arguments of its job:

```sql
SELECT s.name AS schedule_name, s.cron_expression,
       j.name AS job_name, a.argument_name, a.argument_value
FROM scheduler_details s
JOIN scheduler_job_details j ON j.scheduler_id = s.id
LEFT JOIN scheduler_job_arguments a ON a.scheduler_job_id = j.id
WHERE LOWER(s.name) LIKE '%riverbed%';
```

| Value | What to check |
| --- | --- |
| `cron_expression` | How often the connector runs. The time between two runs must match `duration_min`, so that the reports have no gaps. |
| `duration_min` | The period that each report covers, in minutes. Without this argument, a report starts and ends at the same time, and the connector collects nothing. |
| `lag_duration_min` | Optional delay, in minutes, for data that NetProfiler is still processing. For example, with a period of 1 minute and a delay of 1 minute, the run at 10:05 covers 10:03 to 10:04. |

If `duration_min` is missing, add it. If you need the delay, use the same statement for `lag_duration_min`.

```sql
INSERT INTO scheduler_job_arguments
  (argument_name, argument_value, default_value, is_placeholder,
   scheduler_job_id, created_time, updated_time, user_details_id)
SELECT 'duration_min', '1', '1', '0', id, NOW(), NOW(), user_details_id
FROM scheduler_job_details
WHERE name = '<job name>';
```

## Step 6: Load the configuration into HEAL {#step-6-load-the-configuration-into-heal}

Check the values in `connector-consul-kv.txt`, then add the keys to Consul. The connector reads the addresses of Percona, Redis and RabbitMQ from them.

Restart the Redis microservice, so that it loads the new settings:

```bash
nomad stop heal-redis-microservice
nomad run heal-redis-microservice.nomad
```

Restart the scheduler service in the same way.

Then check that the settings are in Redis. Open the Redis client:

```bash
docker exec -it <redis container> bash
redis-cli -c --tls --cert /etc/redis.crt --key /etc/redis.key \
  --cacert /etc/appnomic-rootca.crt -h <redis IP> -p 7001 -a <password>
```

In the client, run:

```bash
HGETALL /accounts/<account>/connectors/<instance>/configuration
```

Use the identifier of your HEAL account, and the identifier of the Riverbed instance from the table `mst_connector_instance_details`. The result must show the settings from step 3.

## Step 7: Deploy the connector {#step-7-deploy-the-connector}

In `heal-riverbed-connector.nomad`, set these values:

| Item | What to set |
| --- | --- |
| `constraint` | IP address of the server that runs the connector |
| `QUEUE_NAME` | `RB_1`. The schedule must use the same queue, in its `queue_name` argument. |
| `image` | `<registry>/heal-riverbed-connector:<tag>` |
| `volumes` | Paths of the log directory and the certificate files on the server |
| `extra_hosts` | IP addresses of your HEAL servers |

The `volumes` section must contain these paths:

```plaintext
volumes = [
  "/opt/Heal/centralized_logs/heal-riverbed-connector:/tmp/logs",
  "/opt/Heal/Appsone_Service/data/cert/cacerts:/etc/ssl/certs/java/cacerts",
  "/opt/Heal/Appsone_Service/data/cert/appnomic-keystore.jks:/opt/heal-riverbed-connector/appnomic-keystore.jks",
  "/opt/Heal/Appsone_Service/data/cert/appnomic-truststore.jks:/opt/heal-riverbed-connector/appnomic-truststore.jks",
]
```

On that server, check that the log directory and the three certificate files exist:

```bash
ls -ld /opt/Heal/centralized_logs/heal-riverbed-connector
ls -l /opt/Heal/Appsone_Service/data/cert/
```

Start the connector and check its status:

```bash
nomad run heal-riverbed-connector.nomad
nomad status heal-riverbed-connector
```

The status must be `running`.

## Step 8: Check the data {#step-8-check-the-data}

Open the connector log and check that it shows no errors:

```bash
tail -f /opt/Heal/centralized_logs/heal-riverbed-connector/*.log
```

Then open a host instance in HEAL and check that Avg % Util, Avg Bytes/s and Avg Packets/s have values.

Before you use the connector in production, complete the [Validation &amp; Go-Live Checklist](heal-connectors-sop-validation-go-live-checklist.md).

## When you add a host {#when-you-add-a-host}

Create its host instance in Control Center, map the agent to it, and add its row as in step 4. Then restart the connector:

```bash
nomad stop heal-riverbed-connector
nomad run heal-riverbed-connector.nomad
```

## Stop the connector {#stop-the-connector}

```bash
nomad stop heal-riverbed-connector
```

## Troubleshooting {#troubleshooting}

| Symptom | Cause | What to do |
| --- | --- | --- |
| No KPIs, and the log shows no requests to NetProfiler | The scheduled runs do not reach the connector | Check that `QUEUE_NAME` is the queue of the schedule (step 7) and that the scheduler service was restarted (step 6) |
| The connector runs, but all reports are empty | `duration_min` is missing | Add the argument (step 5) |
| The latest values are often missing | NetProfiler is still processing the last minute | Set `lag_duration_min` to `1` (step 5) |
| One host has no KPIs | The host has no row in the mapping table, or other hosts have more traffic and fill the report | Check the row (step 4), then increase `limit` (step 3) |
| Error 401 from NetProfiler | The account or its password is wrong | Test the account with the `curl` request in [Riverbed Integration](supported-technologies-riverbed.md), then correct the sign-in (step 3) |
| `PKIX path building failed` | The connector does not trust the certificate of HAProxy or NetProfiler | Import the certificate (step 2), then restart the connector |
| The settings are not in Redis | The account is wrong, or the Redis microservice was not restarted | Check the account (step 3), then restart the Redis microservice (step 6) |

## Related documentation {#related-documentation}

-   [Riverbed Integration](supported-technologies-riverbed.md)
-   [Standard Installation Procedure (All Connectors)](standard-installation-procedure-all-connectors.md)
-   [Validation &amp; Go-Live Checklist](heal-connectors-sop-validation-go-live-checklist.md)
