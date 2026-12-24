---
title: "Post Installation"
reading_time: 10
updated: "Dec 24, 2026"
updated_iso: "2026-12-24T06:50:43.697Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4227a04c-a253-4876-8f77-924bd1076ebd"
---

After completing the installation process, it is essential to perform post-installation configuration steps, to ensure the seamless functioning of the HEAL Software.  

1\. Stop all the services

```
stopservice.sh ALL
```

2\. Remove all the mnesia, navigate to this path

```
/Appsone_Service/data/rabbitmq
```

```
rm mnesia
```

**NOTE: For HA setup do this for all the server**

3\. Update the consul key

```
consul kv put service/rabbitmq/replication/status 1
```

4\. **Remove the correlation\_db and mlflow databases** from Percona before you restart the services.

**5\. Remove the login.ftl mount from the Keycloak Nomad file**, if present. The new Keycloak does not start with it mounted.

**6**. **Remove the conf.properties mount from the Data Receiver Nomad files**, if present,.v2.4.2 gives each Data Receiver its own port from Consul, so the mount is no longer needed.

**7**. **Restore the signature backup** from pre-upgrade if your ComponentAgents stay on the previous version.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>MultiThreshold support (Component Agent v2.2.0 or later)</strong></p><p>The upgrade installer includes Component Agent v2.2.1. Component Agent v2.2.0 introduced the MultiThreshold feature. MultiThreshold allows users to configure three threshold levels, Low, Medium and High, from the HEAL UI. Earlier versions supported only a single threshold.</p><p>After the HEAL upgrade, the Component Agent behaves as follows, depending on its version:</p><table><thead><tr><th>Component Agent Version</th><th>Behaviour After Upgrade</th></tr></thead><tbody><tr><td>2.2.0 or later</td><td>Supports MultiThreshold. Forensics are triggered for all three threshold levels (Low, Medium and High).</td></tr><tr><td>2.x (earlier than 2.2.0)</td><td>Forensics are triggered for only one randomly selected threshold level. There is no impact on existing functionality.</td></tr><tr><td>1.3.x</td><td>Supports data collection only. Forensics are not triggered.</td></tr></tbody></table><p><strong>Note:</strong></p><ul><li>Upgrading the Component Agent is not mandatory for data collection.</li><li>To view forensics for all three threshold levels, kindly upgrade the Component Agent to v2.2.0 or later on the target setups. The HEAL upgrade does not do this automatically.</li></ul></div>

**8\. Re-apply customised OTel configuration** from the backup the upgrade created (the upgrade\_backup\_&lt;date&gt; folder under a1home, path Appsone\_Service/conf-template/heal-opentelemetry-collector), then restart the collector; until you do, your customisations are not in effect.

9. Allocate resources and open ports for the Data Aggregator. Only if it is deployed with this upgrade. The Data Aggregator is a new module and needs its own CPU, memory and open ports, listed in the [Data Aggregator prerequisites](upg241-prerequisites.md#data-aggregator). Raise firewall and change requests before the window.

**10\. Let Grafana open inside HEAL.** This lets the External Dashboard menu show Grafana dashboards inside the HEAL UI (see [Configure External Dashboards](configure-external-dashboards.md)). Do it before you start the services, so that Grafana starts with the new template and icons.

-   Back up `<a1home>/Appsone_Service/conf-template/grafana/grafana.ini.tpl`, then replace it with the updated `grafana.ini.tpl` that HEAL provides. For reference, the updated template sets these values:
    
    | Setting | Section | Value |
    | --- | --- | --- |
    | `allow_embedding` | `[security]` | `true`: lets the HEAL UI show Grafana inside its pages. |
    | `content_security_policy` | `[security]` | `true` |
    | `signout_redirect_url` | `[auth]` | The Keycloak sign-out address, which returns to Grafana. See below. |
    
    ```ini
    signout_redirect_url = "https://{{key "service/keycloak/hostname" }}:{{ key "service/keycloak/port/https" }}/auth/realms/master/protocol/openid-connect/logout?client_id=grafana-sso&post_logout_redirect_uri=https://{{key "service/grafana/ip" }}:{{ key "service/grafana/port" }}"
    ```
    
    Then add your HAProxy address to two lines of the new template. Use the HAProxy IP address or domain name for `<haproxy_IP>`, and its port for `<haproxy_Port>`.
    
    In the `[auth.proxy]` section, add it to `whitelist`:
    
    ```ini
    ;whitelist = 192.168.1.1, 192.168.2.1, https://<haproxy_IP>:<haproxy_Port>
    ```
    
    In the `[security]` section, add `frame-ancestors` to the end of `content_security_policy_template`:
    
    ```ini
    ;content_security_policy_template = """script-src 'self' 'unsafe-eval' 'unsafe-inline' 'strict-dynamic' $NONCE;object-src 'none';font-src 'self';style-src 'self' 'unsafe-inline' blob:;img-src * data:;base-uri 'self';connect-src 'self' grafana.com ws://$ROOT_PATH wss://$ROOT_PATH;manifest-src 'self';media-src 'none';form-action 'self'; frame-ancestors 'self' https://<haproxy_IP>"""
    ```
    
-   Copy the five Grafana icon files that HEAL provides to `<a1home>/Appsone_Service/conf-template/grafanaicon/`: `apple-touch-icon.png`, `fav32.png`, `grafana_icon.svg`, `grafana_icon.1e0deb6b.svg`, `grafana_mask_icon.svg`. They show the HEAL icons in Grafana. The Grafana job file from the installer already mounts them, so the job file needs no change.

**11\. Set the RabbitMQ acknowledgement mode of the Notification Processor to MANUAL.** Update these two Consul keys to `MANUAL`:

```bash
consul kv put service/notificationprocessor/rabbitmq/customAlert/ackMode \
  MANUAL
consul kv put service/notificationprocessor/rabbitmq/signalMessage/ackMode \
  MANUAL
```

Without this, the Notification Processor log shows "unknown delivery tag" errors (see [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md#notification-processor-rabbitmq-unknown-delivery-tag)).

**12\. Add the `notification_flag` column to the `service_transaction_thresholds` table, if it is missing.** Log in to Percona with the mysql client and check whether the column exists:

```sql
USE appsone;
SHOW COLUMNS FROM service_transaction_thresholds LIKE 'notification_flag';
```

If the result is empty, add the column:

```sql
ALTER TABLE `service_transaction_thresholds` ADD COLUMN `notification_flag` TINYINT NOT NULL DEFAULT 1;
```

Run the `SHOW COLUMNS` statement again: it now lists `notification_flag`. Without this column, escalation levels do not trigger (see [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md#escalation-levels-do-not-trigger)).

**13\. Reduce the memory use of MLflow.** In `<a1home>/nomadFile`, open `mlflow.nomad` (for HA, `mlflow-primary.nomad` and `mlflow-secondary.nomad`). In the `template` section, add this line with the other variables, above the closing `EOH`:

```ini
MLFLOW_SERVER_ENABLE_JOB_EXECUTION = "false"
```

This turns off the job execution feature of the MLflow server, so that the service uses less memory. MLflow reads the line when you start the services in step 15.

**14\. Add the JVM option `-XX:-UseBASE64Intrinsics` in Consul.** It mitigates CVE-2026-114938 (Java4Shell) in HEAL services that run on Java 17. First, list the current JVM options of the services:

```bash
consul kv get -recurse service/ | grep jvmparameters
```

Then add the option, after a space, to the end of the existing value of each of these Consul keys. Keep the options that a key already has. If a key does not exist in your environment, skip it.

```text
service/a1eventhandler/jvmparameters
service/actiondetector/jvmparameters
service/computedservice/jvmparameters
service/connector/jvmparameters
service/controlcenter/jvmparameters
service/custom-alerting/jvmparameters
service/data-aggregator/jvmparameters
service/data_emitter/jvmparameters
service/data_receiver/jvmparameters
service/dataemitter/jvmparameters
service/datareceiver/jvmparameters
service/eventdetector/jvmparameters
service/heal-api-service/jvmparameters
service/heal-computed-service/jvmparameters
service/healapiservice/jvmparameters
service/incident-management-broker/jvmparameters
service/jobexecutor/jvmparameters
service/notification-processor/jvmparameters
service/notificationprocessor/jvmparameters
service/redismicroservice/jvmparameters
service/signaldetector/jvmparameters
service/supervisorcontroller/jvmparameters
service/uiservice/jvmparameters
service/uiservice/jvmparameters_orig
```

For example, if the value is `-XX:+UseContainerSupport`, run:

```bash
consul kv put service/data_emitter/jvmparameters \
  "-XX:+UseContainerSupport -XX:-UseBASE64Intrinsics"
```

The Scheduler Service and the Reporting Data Service do not read such a key yet. Create the keys for these two services:

```bash
consul kv put service/schedulerservice/jvmparameters \
  "-XX:+UseContainerSupport -XX:-UseBASE64Intrinsics"
consul kv put service/reportingdataservice/jvmparameters \
  "-XX:+UseContainerSupport -XX:-UseBASE64Intrinsics"
```

Then, in `<a1home>/nomadFile`, open the Nomad files of the two services. In the `template` section, add the line of the service with the other variables, above the closing `EOH`:

-   Scheduler Service:
    
    ```ini
    JVM_PARAMETERS = "{{key "service/schedulerservice/jvmparameters"}}"
    ```
    
-   Reporting Data Service:
    
    ```ini
    JVM_PARAMETERS = "{{key "service/reportingdataservice/jvmparameters"}}"
    ```
    

To check the result, run the first command again. Each of these keys now shows the new option at the end of its value:

```text
service/data_emitter/jvmparameters:-XX:+UseContainerSupport -XX:-UseBASE64Intrinsics
```

The services read the new values when you start them in step 15. If they are already running, restart them.

<div class="admonition danger"><p class="admonition-title">Only if Percona 9.7.1 was installed before the upgrade</p><p>Before you start the services in step 15, set this Consul key to <code>0</code>, so that starting the services skips creating Percona replication:</p><pre><code class="language-bash">consul kv put service/percona/replication/status 0</code></pre><p>Then start the services as in step 15.</p><p>Only if you want to create Percona replication later, start only Percona with the old <code>startServices.sh</code> that you backed up before the upgrade (<a href="../upg241-upgrade-from-heal-v2-3-4-to-heal-v2-4-1/">Upgrade from HEAL v2.3.4 to HEAL v2.4.2</a>, step 5):</p><pre><code class="language-bash">./startServices.sh PERCONA</code></pre><p>Use the old <code>check_replication.sh</code> with it. Both old scripts support Percona 9.7.1.</p></div>

15\. Start all the services, go to a1home directory and run the script

```
startServices.sh ALL
```

**16\. Run the MLE baseline again.** The baseline built on v2.3.4 does not work with the new Correlation Engine and MLE, so it must be rebuilt on the new version.

**17.**New update will have a latest VM templates, **Test customized VM templates in UAT** before using them in production.

**18.Create the HealHealth instance for each new module**, if required such as the Data Aggregator. The upgrade does not create it, and without it HEAL does not monitor that module's own health.

**19.Only for HA, Check the RabbitMQ queues** after you start the services. If the Node column of a queue in the RabbitMQ management console shows +1 or +0 instead of +2, run ./startServices.sh fixrmq from ${SER\_INSTALL\_PATH}.

**20\. For the BMC ITSM integration, configure the ITSM anomaly life cycle** if HEAL must create ITSM events in BMC for anomalies. From v2.4.2, HEAL creates these events only for the KPIs that you map, and the mapping table has no entries by default. Follow [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md). It covers the following ITSM changes:

-   Percona: map the KPIs and attributes in `plugin_anomaly_kpi_attribute_mapping`, check that the application and the service are whitelisted, add queue 477 to the forward queues of the application, and check the BMC settings.
-   HEAL server: check the three BMC event templates.
-   Services: restart the heal-redis microservice and A1EventHandler. Then set the Consul key `service/eventdetector/forward/raw/anomalies` to `true`, and restart Event Detector.
-   OpenSearch: check the `heal_itsm_records_template` index template, and update the existing `heal_itsm_records` documents.
-   Email: turn off the Anomaly Open email alerts, if you need the anomalies only as ITSM events.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Running Multiple Data Aggregators on the Same Server</strong></p><p>Starting with upgrade 2.4.2, you can run multiple Data Aggregator (DAG) instances on the same server without modifying any files in the Nomad volume.</p><p>To run multiple Data Aggregator instances on the same server, update the following configuration keys in the Nomad file for each Data Aggregator instance:</p><ul><li>Data Aggregator instance name</li><li>Data Aggregator port</li><li>Any other instance-specific configuration keys required by your deployment</li></ul><p>Ensure that each Data Aggregator instance uses a unique name, port, and configuration values to prevent conflicts between instances. After updating the Nomad file, deploy or restart the Data Aggregator instances for the changes to take effect.</p><p>This enhancement eliminates the need to mount and modify the Data Aggregator configuration file in the Nomad file template.<br></p><p>RABBITMQ_QUEUE_ADDRESS="{{key "service/rabbitmq/addresses" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RABBITMQ_STREAM_ADDRESS=192.0.2.18:5553<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; STREAM_NAME=otlp_spans_18<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MQ_QUEUE_ENABLED=false<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MQ_STREAM_ENABLED=true<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; PUSH_TO_BUFFER_RMQ_ENABLED=true<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; BUFFER_ENABLED=false<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HTTP_PORT="{{ key "service/dataaggregator/port" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MGMT_PORT="{{key "service/dataaggregator/management/server/port" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; DAG_ID=primary-dag1</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;<span style="font-size:inherit">TXN_LAST_COLLECTION_CHECK_SCHEDULER_INTERVAL=-</span></p></div>

## <span id="6-1-keycloak-enable-captcha-on-the-browser-authentication-flow"></span>Keycloak — Enable CAPTCHA on the Browser authentication flow {#keycloak-enable-captcha-on-the-browser-authentication-flow}

This procedure binds the Browser authentication flow to a duplicated flow that uses the CAPTCHA execution, so that CAPTCHA validation is enforced on the login page.

**Prerequisites**

-   Access to the Keycloak Administration Console, with the privileges needed to modify authentication flows.
-   The custom execution Heal Username Password Form (CAPTCHA) must be available in Keycloak. It is delivered by the keycloak\_26.5.3 build.

**Procedure**

**1.** Log in to the Keycloak administration console. On this first login the CAPTCHA is not shown, because the default Browser flow is still active.  
**2\.** In the left navigation menu, select **Authentication**, then select **Browser** from the list of flows.  
**3\.** On the Browser flow page, open the **Actions** drop-down at the top right and select **Duplicate**.  
**4\.** In the **Duplicate flow** window, set **Name** to browser-captcha and leave **Description** as it is. The flow name can be changed to suit the deployment; browser-captcha is used throughout this procedure.  
**5.** Click **Duplicate**. The details page for the new browser-captcha flow opens.  
**6.** In the sub-flow, locate **Username Password Form** and click **Delete** at the right of that row. Click **Delete** again in the confirmation prompt to remove the existing execution.  
**7\.** On the same page, locate the **browser-captcha forms** row and click **+** at the right of it, then select **Add execution**.  
**8.** In the search field of the new window, type Heal and press Enter. Select **Heal Username Password Form (CAPTCHA)** and click **Add**.  
**9.** On the **Heal Username Password Form (CAPTCHA)** row, open the requirement drop-down at the right and select **Required**.  
**10\.** Select **Authentication** in the left navigation menu. In the **Flows** list, locate browser-captcha, open the three-dots menu on that row and select **Bind flow**.  
**11.** In the **Bind flow** window, click **Save** to bind browser-captcha as the Browser authentication flow.

**12\.** Sign out of Keycloak and open the login page again. The login page now displays the CAPTCHA.

**Expected result**

Once the custom flow is bound, browser-captcha becomes the active Browser authentication flow. Users reaching the Keycloak login page are shown the CAPTCHA-enabled username and password form, and CAPTCHA validation is enforced.

## <span id="6-2-list-of-microservices"></span>List of microservices {#list-of-microservices}

Below are the list of the microservices:

-   heal-redis-microservice
-   CC
-   UI
-   Action-Detector
-   Event-Detector
-   Supervisor-Controller
-   Signal-Detector
-   Notification-Processor
-   A1Event-Handler
-   Data-Receiver
-   Data-Emitter
-   Reporting Data Service
-   Scheduler Service
-   Job Executor
-   Trino DB
-   Advance Analytics DS
-   Correlation Engine
-   Minio
-   MLFlow
-   Event Graph Generator
-   HEAL API Service
-   HEAL LLM Integration Service
-   UI 2.X
-   Computed Service
-   Incident Management Broker (IMB)
-   MLE
-   Data Aggregator

## <span id="6-3-access-user-interface"></span>Access User Interface {#access-user-interface}

This section will guide you through the process of accessing various components of HEAL using their respective URLs.

The table below lists the URLs for the different user interfaces:

| User Interface | URL Format |
| --- | --- |
| HEAL | https://&lt;haproxy\_IP&gt;:&lt;haproxy\_Port&gt;/heal-ui-service/ |
| UI 2.x | https://&lt;haproxy\_IP&gt;:&lt;haproxy\_Port&gt;/heal-ui/ |
| Control Center | https:// &lt;haproxy\_IP&gt;:&lt;haproxy\_Port&gt;/heal-controlcenter/ |
| MLE | https:// &lt;MLE\_IP&gt;:&lt;MLE\_UI\_Port&gt;/mle\_static/admin/ |
| RabbitMQ | https:// &lt;RabbitMQ\_IP&gt;:&lt;RabbitMQ\_Webport&gt;/ |
| HAProxy Stats | https:// &lt;HAProxy\_IP&gt;:&lt;HAProxy\_Stats\_Port&gt;/haproxy\_stats |
| MLE API | https://&lt;MLE IP&gt;:&lt;Port&gt;/mle/api |
| Keycloak | https://&lt;haproxy\_IP&gt;:&lt;haproxy\_Port&gt;/auth/ |
| Grafana | If Grafana is behind HAProxy:<br>https://&lt;haproxy\_IP&gt;:&lt;haproxy\_Port&gt;/grafana/<br>If Grafana is not HAProxy:<br>https://&lt;grafana\_IP&gt;:&lt;grafana\_Port&gt;/ |

## <span id="6-4-otel-backup-and-restore"></span>OTEL Backup and Restore {#otel-backup-and-restore}

Post the installation, the existing config yaml files for OTEL will be over-written with the latest files by upgrade installer.

Update the latest file with required backup values as below:

1\. Navigate to below directory.

```
/upgrade_backup_2025-11-31/Appsone_Service/conf-template/heal-opentelemetry-collector
```

2\. Fetch the old values as required.

3\. Add the required existing values in the new yaml files.

4\. Restart the OTEL.

a. Stop:

```text
nomad stop otel-collector
```

b. Start:

```text
nomad start otel-collector.nomad
```

After the post-installation steps, move HEAL to TLS 1.3. This step is mandatory: see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md).

If you run into problems during or after the upgrade, see [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md).
