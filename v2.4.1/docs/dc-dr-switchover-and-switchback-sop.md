---
title: "DC–DR Switchover and Switchback SOP"
description: "Switch HEAL from the DC site to DR and back."
reading_time: 10
updated: "Nov 3, 2026"
updated_iso: "2026-11-03T05:45:47.739Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "71fd8482-aa07-4f46-8b9e-c5d354aac5ab"
---

Use this procedure to move HEAL from the primary data center (DC) to the disaster recovery (DR) site, for example for a DR drill or for DC maintenance, and to move it back afterwards. It assumes that the DR site has its own HEAL installation that mirrors DC.

## Before you start {#before-you-start}

-   Agree on the switchover window with the customer's infrastructure team. The customer changes the HEAL DNS name, takes the VM snapshots and patches the servers; the HEAL team does the other steps.
-   Replace the values in angle brackets with the values for your environment:

| Placeholder | Value |
| --- | --- |
| &lt;a1home&gt; | HEAL installation directory, for example `/opt/Heal`. |
| &lt;DC\_Percona\_IP&gt;, &lt;DR\_Percona\_IP&gt; | Address of the Percona (MySQL) server at DC and at DR. |
| &lt;Percona\_port&gt; | Percona port. If it differs between the sites, use the port of the site in the command. |
| &lt;connector\_database&gt; | A connector database. Connector database names start with `dataadapter_`. |
| &lt;OpenSearch\_IP&gt;, &lt;OpenSearch\_port&gt;, &lt;OpenSearch\_user&gt; | Address, port and user name of OpenSearch at the site you check. |
| &lt;HEAL\_DNS\_name&gt; | The DNS name that users and agents use to reach HEAL. |

**Note:** Do not type passwords into commands. When you leave a password out, `mysql`, `mysqldump`, `curl` and `keytool` ask for it, so it is not saved in the shell history.

## <span id="pre-checks"></span>1\. Pre-checks {#1-pre-checks}

Do these steps before you switch over.

### <span id="back-up"></span>Back up DC and DR, and copy the data to DR {#back-up-dc-and-dr-and-copy-the-data-to-dr}

1.  Ask the customer to take snapshots of the HEAL virtual machines.
2.  On the DC Percona server, prepare a backup folder, remove old dump files from it, and list the connector databases:
    
    ```bash
    mkdir -p /tmp/BACKUP_DUMPS_FOR_Activity
    rm -f /tmp/BACKUP_DUMPS_FOR_Activity/*.sql
    cd /tmp/BACKUP_DUMPS_FOR_Activity
    mysql -h <DC_Percona_IP> -P <Percona_port> -u dbadmin -p -e "SHOW DATABASES LIKE 'dataadapter%';"
    ```
    
3.  Dump the `appsone` database and each connector database:
    
    ```bash
    mysqldump -h <DC_Percona_IP> -P <Percona_port> -u dbadmin -p --source-data --routines --triggers appsone > appsone.sql
    mysqldump -h <DC_Percona_IP> -P <Percona_port> -u dbadmin -p --source-data --routines --triggers <connector_database> > <connector_database>.sql
    ```
    
    `--source-data` works on Percona 8.0 and 8.4. It replaces `--master-data`, which is deprecated.

4.  Copy the dump files to `/tmp/DC_DUMPS_LATEST` on the DR Percona server, for example with `scp` or WinSCP. Remove older `.sql` files from that folder first.
5.  Back up the DR databases before you overwrite them:
    
    ```bash
    mkdir -p /tmp/Before_Activity_dump && cd /tmp/Before_Activity_dump
    mysqldump -h <DR_Percona_IP> -P <Percona_port> -u dbadmin -p --source-data --routines --triggers appsone > appsone.sql
    mysqldump -h <DR_Percona_IP> -P <Percona_port> -u dbadmin -p --source-data --routines --triggers <connector_database> > <connector_database>.sql
    ```
    
6.  Import the DC dumps into the DR Percona:
    
    ```bash
    cd /tmp/DC_DUMPS_LATEST
    mysql -h <DR_Percona_IP> -P <Percona_port> -u dbadmin -p appsone < appsone.sql
    mysql -h <DR_Percona_IP> -P <Percona_port> -u dbadmin -p <connector_database> < <connector_database>.sql
    ```
    
7.  Point the connectors at the DR Percona. After the import, the `adapter_chain_repository` table of each connector database still holds the DC address. Log in to the DR Percona and run this for each connector database. Only the address changes; the database names in the URLs stay as they are:
    
    ```sql
    USE <connector_database>;
    SELECT id, connection_url FROM adapter_chain_repository;
    UPDATE adapter_chain_repository
    SET connection_url = REPLACE(connection_url, '//<DC_Percona_IP>:<Percona_port>/', '//<DR_Percona_IP>:<Percona_port>/')
    WHERE connection_url LIKE '%//<DC_Percona_IP>:<Percona_port>/%';
    SELECT id, connection_url FROM adapter_chain_repository;
    ```
    
    In the last output, every URL must show `<DR_Percona_IP>`.

8.  Check that each connector sends KPI data to the Data Receiver by DNS name, not by IP address, so that it keeps working after the DNS switch:
    
    ```sql
    SELECT * FROM <connector_database>.worker_parameters WHERE name = 'data-receiver.kpi.endpoint';
    ```
    
    The value must use the HEAL DNS name, for example `https://<HEAL_DNS_name>:<port>/raw-agents-kpi-data`. If it uses an IP address, change it to the DNS name.

9.  If a Kubernetes connector at DR connects to its clusters over TLS, import the certificates of each cluster into the connector's truststore. Without them, the connector fails with a PKIX error. On the DR application server that runs the connector:
    
    ```bash
    cd <a1home>/Appsone_Service/<connector_folder>/conf
    echo | openssl s_client -connect '<cluster_API_host>:6443' | sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' > cert.crt
    keytool -import -trustcacerts -keystore cacerts -noprompt -alias <unique_alias> -file cert.crt
    ```
    
    `keytool` asks for the truststore password. Repeat for the Thanos Querier address of the cluster (`<thanos_querier_host>:443`) and for each cluster, with a new alias each time.

10.  Take an OpenSearch snapshot. If disk space is short, include at least the last 3 days of indices. See [OpenSearch Snapshot and Restore](os-guide-opensearch-snapshot-and-restore.md).
11.  Back up the Consul keys and the Nomad files:
     
     ```bash
     consul kv get -recurse > consulkey_backup
     cd <a1home>
     cp -rpf nomadFile nomadFile_backup
     ```
     

### <span id="component-agents"></span>Compare the Component Agents {#compare-the-component-agents}

1.  List the Component Agents installed at DC and at DR, with their install paths, and make sure that each agent has the same version at both sites.
2.  Note which agents run at DC: you stop them at switchover. The agent of the HEAL health account keeps running.

### <span id="dr-matches-dc"></span>Check that DR matches DC {#check-that-dr-matches-dc}

In the screenshots on this page, IP addresses and host names are covered with gray bars, including the IP address at the start of names such as `<server_IP>_UISERVICE_1`.

-   **Network:** All required ports are open, and the connections work at both sites.
-   **HEAL module versions:** Every HEAL module has the same version at both sites. Run this in `<a1home>/nomadFile` at DC and at DR, and compare the output:
    
    ```bash
    grep -i image *.nomad | awk -F'=' '{print $2}' | tr -d ' "' | sort -u
    ```
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-module-versions.png" alt="Terminal output of the module version command on a HEAL v2.3.x system: one line for each image and version in the Nomad job files. The registry addresses and host name are covered."><figcaption>Example from a HEAL v2.3.x system. Each line is an image and version that a job file uses; the registry address in front of it is covered. A module listed twice, such as heal-controlcenter, has job files with two versions.</figcaption></figure>
    
    Install any version that is missing or different.

-   **Infrastructure modules and services:** The modules and services that run at DC also run at DR, with the same versions. For example, if DC runs a given version of the OpenTelemetry Collector load balancer, DR runs the same version. HAProxy is installed on the web servers at both sites.
-   **Consul keys:** Both sites have the same number of keys, with the same values, except IP addresses, ports and tuning values. Update any other value that differs.
-   **Percona:** Replication is in sync, and the Percona versions match. After the import, run this at both sites and compare the output:
    -   Percona 8.0 (HEAL v2.3.x): `SHOW MASTER STATUS\G`
    -   Percona 8.4 (HEAL v2.4.1): `SHOW BINARY LOG STATUS\G`
-   **OpenSearch:** The cluster is healthy at both sites, zoning and indices are in sync, and the versions match. Check the health at each site; `green` means healthy:
    
    ```bash
    curl -k -u <OpenSearch_user> "https://<OpenSearch_IP>:<OpenSearch_port>/_cat/health?pretty"
    ```
    
-   **Command Center and user access:** Command Center users can open all Grafana and HEAL dashboards, and Keycloak LDAP synchronization works.
-   **Workaround scripts:** Every workaround script and custom change that is in use at DC is also present at DR.
-   **Ownership and permissions:** The files of the infrastructure modules and HEAL services have the same owners and permissions as at DC. This includes `<a1home>/nomadFile` and the module log folders in `<a1home>/centralized_logs`. Most belong to the HEAL service user and group (`NOMAD_USER` and `NOMAD_GROUP` in `generalConf.py`). Keep `<a1home>/centralized_logs/keycloak` owned by `1000:1000`: Keycloak needs it to start.
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-nomad-files-owner.png" alt="Part of an ls -l listing of the nomadFile folder: each Nomad job file shown has healsupport as its owner and group. IP addresses at the start of some file names are covered."><figcaption>Example: part of ls -l &lt;a1home&gt;/nomadFile. The job files belong to the HEAL service user and group (healsupport in this example).</figcaption></figure>
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-log-folders-owner.png" alt="Part of an ls -l listing of the centralized_logs folder: each module log folder shown has healsupport as its owner and group. IP addresses at the start of some folder names are covered."><figcaption>Example: part of ls -l &lt;a1home&gt;/centralized_logs. These module log folders belong to the HEAL service user and group.</figcaption></figure>
    
-   **HEAL modules:** Every HEAL module is up. For each job, `nomad status <job>` shows `Status = running`, a successful latest deployment, and as many Healthy allocations as Desired. For each allocation in its Allocations table, `nomad status <allocation_ID>` shows `Deployment Health = healthy`.
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-nomad-job-status.png" alt="nomad status output for a UISERVICE job: Status running, latest deployment successful, Desired 1, Healthy 1, and one running allocation. IP addresses and host names are covered."><figcaption>Example: nomad status &lt;job&gt; for a healthy job. Status is running, the latest deployment is successful, and Healthy equals Desired. The Allocations table gives the allocation ID for the next check.</figcaption></figure>
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-nomad-allocation-status.png" alt="nomad status output for one allocation: Client Status running, Deployment Health healthy, and the task running. IP addresses and host names are covered."><figcaption>Example: nomad status &lt;allocation_ID&gt;, with the ID from the job's Allocations table, shows Deployment Health = healthy.</figcaption></figure>
    
-   **Patches and upgrades:** Any patch or upgrade applied at one site is also applied at the other site before the switchover.

## <span id="switch-over"></span>2\. Switch over to DR {#2-switch-over-to-dr}

1.  The customer switches the HEAL DNS name from DC to DR.
2.  Optional: to avoid false host availability alerts during the switchover, disable the `HEAL_HOST_AVAILABILITY` thresholds. Log in to the DR Percona (`mysql -h <DR_Percona_IP> -P <Percona_port> -u dbadmin -p appsone`) and run these statements. Save the output of the first one: you need the IDs to enable the same thresholds again when you switch back.
    
    ```sql
    -- Check: list the enabled thresholds and save the output
    SELECT id, service_id, operation_type_id, applicable_to, status
    FROM service_kpi_thresholds
    WHERE kpi_id = (
      SELECT id FROM mst_kpi_details WHERE identifier = 'HEAL_HOST_AVAILABILITY')
    AND status = 1;
    -- Disable them
    UPDATE service_kpi_thresholds
    SET status = 0
    WHERE kpi_id = (
      SELECT id FROM mst_kpi_details WHERE identifier = 'HEAL_HOST_AVAILABILITY')
    AND status = 1;
    -- Verify
    SELECT id, service_id, operation_type_id, applicable_to, status
    FROM service_kpi_thresholds
    WHERE kpi_id = (
      SELECT id FROM mst_kpi_details WHERE identifier = 'HEAL_HOST_AVAILABILITY')
    AND status = 0;
    ```
    
3.  Stop HAProxy at DC, start it at DR, and check its status:
    
    ```bash
    # At DC
    nomad stop -purge haproxy
    # At DR
    nomad run haproxy.nomad
    nomad status haproxy
    nomad status <allocation_ID>
    ```
    
4.  When HAProxy is healthy at DR, stop these at DC:
    -   All Component Agents, except the agent of the HEAL health account.
    -   The OpenTelemetry Collector: `nomad stop -purge otel-collector`
    -   The OpenTelemetry Collector load balancer. It does not run behind HAProxy: it runs from `run.sh` on a web server, in `<a1home>/Appsone_Service/conf-template/heal-opentelemetry-collector/`.
5.  Start the Component Agents, the OpenTelemetry Collector load balancer and the OpenTelemetry Collector at DR, and check the collector:
    
    ```bash
    nomad run otel-collector.nomad
    nomad status otel-collector
    nomad status <allocation_ID>
    ```
    
    Then check the collector logs for errors.

6.  Stop any other service that uses the HEAL endpoints, except HAProxy, before you complete the switchover. Restart it only after the switchover has succeeded.

## <span id="validate"></span>3\. Validate {#3-validate}

Check that these work at DR:

-   KPI data collection
-   Connector data collection
-   JIM data collection
-   Signals
-   Alerts
-   Forensic logs
-   Logstash data collection
-   RabbitMQ queue limits
-   SMS alerts
-   HEAL UI
-   Command Center
-   Grafana

Record the results in the validation checklist:

| Validation item | Responsible team | Status (Pass/Fail) |
| --- | --- | --- |
| Percona database synchronization | HEAL team |  |
| Nomad jobs deployed | HEAL team |  |
| Consul keys synchronized | HEAL team |  |
| HAProxy and OpenTelemetry Collector stopped at DC | HEAL team |  |
| OpenSearch snapshot and indices restored | HEAL team |  |
| Custom KPIs, JIM and connectors | HEAL team |  |
| Grafana and Command Center dashboards | Monitoring team |  |
| RabbitMQ queues | HEAL team |  |
| LDAP login | HEAL team |  |

## <span id="dc-maintenance"></span>4\. Hand over DC for maintenance {#4-hand-over-dc-for-maintenance}

Do this when the customer patches or restarts the DC servers while HEAL runs at DR.

1.  On the DC primary node, stop all HEAL services:
    
    ```bash
    cd <a1home>
    ./stopServices.sh -f ALL
    ```
    
2.  On every DC node, stop the infrastructure services in this order:
    
    ```bash
    systemctl stop nomad
    systemctl stop consul
    systemctl stop docker
    systemctl stop docker.socket
    systemctl stop firewalld
    ```
    
3.  After the customer has patched and restarted the servers, check with `uptime` that every server has restarted.
4.  On every DC node, start the infrastructure services in this order. Check each service with `systemctl status <service>` before you start the next one:
    
    ```bash
    systemctl start firewalld
    systemctl start docker.socket
    systemctl start docker
    systemctl start consul
    systemctl start nomad
    ```
    
5.  Check that the clusters have formed again: in `consul members`, every node is `alive`; in `nomad server members`, every server is `alive` and one server is the leader.
    
    <figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/dcdr-consul-nomad-members.png" alt="consul members and nomad server members output: two servers in each list, all alive, with Leader true for one Nomad server. IP addresses and host names are covered."><figcaption>Example: every Consul member and Nomad server is alive, and one Nomad server is the leader.</figcaption></figure>
    
6.  On the DC primary node, start the HEAL services, and check that every service is running:
    
    ```bash
    cd <a1home>
    ./checkregistry.sh
    ./startServices.sh ALL
    nomad status
    ```
    

## <span id="switch-back"></span>5\. Switch back to DC {#5-switch-back-to-dc}

1.  Make sure that DC has the data that HEAL wrote at DR: Percona and OpenSearch are in sync from DR to DC. For OpenSearch replication from DR to DC, see [Data Center (DC) and Disaster Recovery (DR) Drill Steps](os-guide-dc-and-dr-drill-steps.md).
2.  The customer switches the HEAL DNS name back to DC.
3.  Stop HAProxy at DR, start it at DC, and check its status:
    
    ```bash
    # At DR
    nomad stop -purge haproxy
    # At DC
    nomad run haproxy.nomad
    nomad status haproxy
    nomad status <allocation_ID>
    ```
    
4.  When HAProxy is healthy at DC, stop the Component Agents (except the agent of the HEAL health account), the OpenTelemetry Collector and its load balancer at DR. Then start them at DC, the same way as at DR in section 2.
5.  If you disabled the `HEAL_HOST_AVAILABILITY` thresholds, log in to the DC Percona (`mysql -h <DC_Percona_IP> -P <Percona_port> -u dbadmin -p appsone`) and enable the ones in your saved list again:
    
    ```sql
    UPDATE service_kpi_thresholds
    SET status = 1
    WHERE id IN (<IDs from your saved list>);
    ```
    
6.  Validate HEAL at DC, as in section 3.
