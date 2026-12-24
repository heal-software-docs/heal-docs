---
title: "Upgrade Issues and Resolutions"
description: "Checks, known issues and fixes for the v2.4.2 upgrade."
reading_time: 7
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T12:45:22.768Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "518c9246-f889-47e1-abe4-6f013ad6ef9f"
---

These issues were seen during upgrades from HEAL v2.3.4 to HEAL v2.4.1, which uses the same steps as the upgrade to HEAL v2.4.2. They do not occur in every environment: apply a resolution only if you see the same symptom. The upgrade itself is described in [Upgrade from HEAL v2.3.4 to HEAL v2.4.2](upg241-upgrade-from-heal-v2-3-4-to-heal-v2-4-1.md) and [Installation](upg241-installation.md). In the commands, `<a1home>` is the HEAL installation directory.

## <span id="before-you-start"></span>Before you start the upgrade {#before-you-start-the-upgrade}

1.  Close all open signals. In the `<a1home>/HEAL_Upgrade_2.4.2` directory, open `upgrade.sh` and uncomment line 1601, `deleteSignalRedisKeys`. Then run the signal cleanup:
    
    ```bash
    ./upgrade.sh closesignals
    ```
    
    Then check in the HEAL UI (Signals) that every signal, and its events and anomalies, is closed. You can also check in OpenSearch Dashboards that no open events, anomalies or signals remain. Start the upgrade only when everything is closed (see [Prerequisites](upg241-prerequisites.md), steps 11 and 12).

2.  HA only: check that Percona replication is running and in sync on every node, with no replication errors (see [Prerequisites](upg241-prerequisites.md), step 13).

## <span id="while-upgrading"></span>Issues while running the upgrade {#issues-while-running-the-upgrade}

### <span id="genconf-missing"></span>genconf.py is missing from the upgrade configuration directory {#genconf-py-is-missing-from-the-upgrade-configuration-directory}

**Symptom:** the upgrade stops with an error about `genconf.py`.

**Resolution:** copy `genconf.py` from the existing configuration directory to the upgrade configuration directory:

```bash
cp <a1home>/conf/genconf.py <a1home>/HEAL_Upgrade_2.4.2/conf/
```

### <span id="percona-login-check"></span>The Percona login check in upgrade.sh fails with correct credentials {#the-percona-login-check-in-upgrade-sh-fails-with-correct-credentials}

**Symptom:** `upgrade.sh` reports the following error, although the Percona credentials are correct and you can log in to Percona:

```text
Entered user name or Password is not correct
Exit code: 1
```

**Cause:** a known issue in the build. The MySQL command in `lib/database.sh` (line 112) uses `--ssl-mode=disabled`. With `caching_sha2_password`, Percona 8.4 can reject this connection while its authentication cache is empty (MySQL error 2061). The script writes the real error to `/tmp/null`, so it is not shown.

**Workaround:** until a fixed build is available:

1.  In the `<a1home>/HEAL_Upgrade_2.4.2` directory, back up the file:
    
    ```bash
    cp lib/database.sh lib/database.sh.orig
    ```
    
2.  In `lib/database.sh`, add `--get-server-public-key` to the MySQL connection command (line 112).
3.  Run the upgrade again.

### <span id="startservices-directory"></span>startServices.sh fails when run from the build directory {#startservices-sh-fails-when-run-from-the-build-directory}

**Cause:** the script must run from the HEAL installation directory, not from the build directory.

**Resolution:** go to `<a1home>` and run `startServices.sh` from there.

## <span id="starting-services"></span>Issues when the services start {#issues-when-the-services-start}

### <span id="nomad-version-mismatch"></span>Docker containers keep running after the Nomad jobs are stopped {#docker-containers-keep-running-after-the-nomad-jobs-are-stopped}

**Cause:** the Nomad servers run different Nomad versions.

**Resolution:**

1.  Check the Nomad version of every server member:
    
    ```bash
    nomad server members
    ```
    
2.  Upgrade Nomad on the servers that differ, so that every server runs the Nomad version that the HEAL v2.4.2 build requires.
3.  Restart the Nomad service on those servers.

### <span id="opensearch-exit-1"></span>OpenSearch nodes exit with code 1 after the upgrade {#opensearch-nodes-exit-with-code-1-after-the-upgrade}

**Cause:** `path.repo` is set to `/usr/share/opensearch/opensearchsnapshot`, but the regenerated OpenSearch Nomad job files do not mount that directory, so OpenSearch cannot reach its snapshot repository.

**Resolution:** add the snapshot mount point as described in [Prerequisites](upg241-prerequisites.md), step 7:

1.  Create the snapshot directory on the host if it does not exist.
2.  Add the volume mount to every OpenSearch Nomad job file.
3.  Restart the OpenSearch jobs, and check that every OpenSearch node starts and joins the cluster.

### <span id="haproxy-exit-1"></span>The HAProxy container exits with code 1 {#the-haproxy-container-exits-with-code-1}

**Cause:** a known issue in the HAProxy 3.3.10 image. When the Consul key `service/haproxy/log/status` is `ENABLE`, the container runs `service rsyslog start` at startup, but the image does not contain rsyslog.

**Workaround:**

1.  Set the Consul key to `DISABLE`:
    
    ```bash
    consul kv put service/haproxy/log/status DISABLE
    ```
    
2.  Restart the HAProxy Nomad job.

HAProxy file logging stays disabled until a corrected HAProxy image is available.

## <span id="after-upgrade"></span>Issues after the upgrade {#issues-after-the-upgrade}

### <span id="ca-read-timeout"></span>Component Agent: read timeout when it fetches its configuration {#component-agent-read-timeout-when-it-fetches-its-configuration}

**Symptom:** Component Agent data collection fails, and the agent log shows a read timeout on the Control Center API:

```text
ERROR c.a.a.c.core.util.HttpClient:214 - Error during Rest Call, request url:https://<cc_host>:9998/heal-controlcenter/v2.0/api/agent-config-data
java.net.SocketTimeoutException: Read timed out
```

**Cause:** the Control Center API responds, but more slowly than the timeouts set in the Component Agent.

**Resolution:** increase the timeouts in the Component Agent’s `advanced.properties` file:

```text
component.agent.conf.request.time.out=45
component.agent.conf.socket.read.time.out=60
```

The agent then retrieves its configuration data.

### <span id="rabbitmq-precondition"></span>Event Detector: RabbitMQ PRECONDITION\_FAILED for x-dead-letter-exchange {#event-detector-rabbitmq-precondition-failed-for-x-dead-letter-exchange}

**Symptom:** the Event Detector log shows:

```text
channel error; protocol method: #method<channel.close>(reply-code=406, reply-text=PRECONDITION_FAILED - inequivalent arg 'x-dead-letter-exchange' for queue 'anomaly-messages' in vhost '/': received none but current is the value 'notification.dlx' of type 'longstr', class-id=50, method-id=10)
```

**Cause:** the services declare the queue without the `x-dead-letter-exchange` argument that the existing queue has (`notification.dlx`), because they do not pick up the RabbitMQ address.

**Resolution:** in the Nomad job files of the Event Detector, Supervisor Controller, Control Center and Data Emitter, rename the parameter `RABBITMQ_ADDRESS` to `RABBTIMQ_ADDRESS`, then restart those jobs. This is the workaround for the misspelled parameter in the configuration templates, described in [Post Installation](upg241-post-installation.md).

### <span id="document-missing"></span>Event Detector: document\_missing\_exception during bulk indexing {#event-detector-document-missing-exception-during-bulk-indexing}

**Symptom:** the OpenSearch client is healthy, but the Event Detector log shows `document_missing_exception` during bulk indexing.

**Cause:** signals that were not closed properly leave stale open-signal keys in Redis.

**Resolution:**

1.  Open a shell in the Redis container and connect with `redis-cli`.
2.  Look for keys that match `*/signals/open*`.
3.  For the affected application, check whether its signal is still open, then delete the stale key:
    
    ```text
    hgetall /applications/<application_id>/signals/open
    del /applications/<application_id>/signals/open
    ```
    
4.  Check that the corresponding signal is closed.

### <span id="unknown-delivery-tag"></span>Notification Processor: RabbitMQ unknown delivery tag {#notification-processor-rabbitmq-unknown-delivery-tag}

**Symptom:** the Notification Processor log repeatedly shows:

```text
ERROR o.s.a.r.c.CachingConnectionFactory:781 - Shutdown Signal: channel error; protocol method: #method<channel.close>(reply-code=406, reply-text=PRECONDITION_FAILED - unknown delivery tag 1, class-id=60, method-id=80)
```

**Cause:** the RabbitMQ acknowledgement mode.

**Resolution:**

1.  Change the acknowledgement mode from `AUTO` to `MANUAL`:
    
    ```bash
    consul kv put service/notificationprocessor/rabbitmq/signalMessage/ackMode MANUAL
    consul kv put service/notificationprocessor/rabbitmq/customAlert/ackMode MANUAL
    ```
    
2.  Restart the Notification Processor.
3.  Check its log: the error no longer appears.

### <span id="signals-not-closing"></span>Signals do not close {#signals-do-not-close}

**Symptom:** signals are not closed in the HEAL UI.

**Resolution:**

1.  Log in to the UI 2.x dashboard and go to **Settings &gt; Anomaly Settings**.
2.  Change any one of the existing values and click **Update**.
3.  Check in the HEAL UI that the signals are closed.

### <span id="escalation-not-triggering"></span>Escalation levels do not trigger {#escalation-levels-do-not-trigger}

**Symptom:** escalation levels do not trigger, and the HEAL Redis Microservice log shows errors about service transaction thresholds.

**Cause:** the `notification_flag` column is missing from the `service_transaction_thresholds` table.

**Resolution:**

1.  In Percona, add the column:
    
    ```sql
    ALTER TABLE `service_transaction_thresholds` ADD COLUMN `notification_flag` TINYINT NOT NULL DEFAULT 1;
    ```
    
2.  Check that the column exists, then check the HEAL Redis Microservice log.
3.  Check that the escalation levels trigger.

### <span id="reports-column-not-resolved"></span>Reports are not generated: a column cannot be resolved {#reports-are-not-generated-a-column-cannot-be-resolved}

**Symptom:** a report is not generated, and the log of the Reporting Data Service (`reporting-data-service.log`) shows that a column cannot be resolved. For example:

```text
ERROR c.h.r.d.generator.ReportGenerator:128 - Error while generating report. Details:
...
Caused by: io.trino.spi.TrinoException: line 49:57: Column 'lasteventtime' cannot be resolved
```

The log can name another column, such as `entityid` or `severityid`. If it shows a different kind of error, do not use this resolution.

**Cause:** after the upgrade, the reports read new fields of the anomaly indexes in OpenSearch, such as `lastEventTime` and `entityId`. Anomaly indexes that were created before the upgrade do not have these fields, so the issue appears only when a report reads one of them.

**Resolution:** rebuild the anomaly indexes of the current week with the script `reindex-heal-anomalies.sh`:

1.  Get the script from HEAL Support, and copy it to the installer folder, `<a1home>/HEAL_Upgrade_2.4.2`.
2.  Take a snapshot of OpenSearch, because the script deletes each of these indexes and creates it again (see [OpenSearch Snapshot and Restore](os-guide-opensearch-snapshot-and-restore.md)).
3.  In the installer folder, run the script without options:
    
    ```bash
    bash reindex-heal-anomalies.sh
    ```
    
4.  The script lists the indexes that it will rebuild. Check the list, then type `y`.
5.  Wait for the message `All indexes reindexed successfully.` If the script reports an error, do not delete the index whose name ends in `_reindex`: it can hold the only copy of the data. Send `logs/reindex-heal-anomalies.log` from the installer folder to HEAL Support.
6.  Generate the report again.

The script rebuilds only the anomaly indexes of the current week. If the error remains, or if a report for an earlier week shows it, contact HEAL Support.

### <span id="cc-blank-ip"></span>Control Center shows a blank page when opened by IP address {#control-center-shows-a-blank-page-when-opened-by-ip-address}

**Symptom:** the Control Center UI is blank when you open it with the server IP address, but loads with the host name.

**Workaround:** open the Control Center with its configured host name. The cause is not confirmed: in one case, the server’s IP address was in the blocked-cookies list of Microsoft Edge.

## <span id="final-checks"></span>Final checks after the upgrade {#final-checks-after-the-upgrade}

After the upgrade and any fixes, check that:

-   All HEAL services are up and running, and the Docker containers run as expected.
-   All Nomad server members run the same, required Nomad version.
-   Percona replication is in sync (HA only).
-   Component Agents connect and collect data.
-   The Event Detector log shows no RabbitMQ or OpenSearch errors.
-   The Notification Processor works and acknowledges RabbitMQ messages.
-   Signals, anomalies and events are created and closed.
-   Escalation levels and notifications trigger.
-   The HEAL UI dashboards show all components working.

Review the application logs after every configuration change.
