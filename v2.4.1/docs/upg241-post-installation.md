---
title: "Post Installation"
reading_time: 6
updated: "Nov 18, 2026"
updated_iso: "2026-11-18T12:35:22.782Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "60f972eb-dd92-4559-8c38-ee580e5b4576"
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

**6**. **Remove the conf.properties mount from the Data Receiver Nomad files**, if present,.v2.4.1 gives each Data Receiver its own port from Consul, so the mount is no longer needed.

<div class="admonition danger"><p class="admonition-title">Known issue</p><p>In the configuration template files for some microservice modules, the RabbitMQ parameter is misspelled as <code>RABBTIMQ</code> when it should be <code>RABBITMQ</code>. Because of this, these services may not pick up the RabbitMQ address.</p><p><strong>Workaround:</strong> In the Nomad files for Event Detector, Data Emitter, Control Center and Supervisor Controller, rename the parameter <code>RABBITMQ_ADDRESS</code> to <code>RABBTIMQ_ADDRESS</code>.</p></div>

**7**. **Restore the signature backup** from pre-upgrade if your ComponentAgents stay on the previous version.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>MultiThreshold support (Component Agent v2.2.0)</strong></p><p>The upgrade installer includes Component Agent v2.2.0, which introduces the MultiThreshold feature. MultiThreshold allows users to configure three threshold levels, Low, Medium and High, from the HEAL UI. Earlier versions supported only a single threshold.</p><p>After the HEAL upgrade, the Component Agent behaves as follows, depending on its version:</p><table><thead><tr><th>Component Agent Version</th><th>Behaviour After Upgrade</th></tr></thead><tbody><tr><td>2.2.0</td><td>Supports MultiThreshold. Forensics are triggered for all three threshold levels (Low, Medium and High).</td></tr><tr><td>2.x (earlier than 2.2.0)</td><td>Forensics are triggered for only one randomly selected threshold level. There is no impact on existing functionality.</td></tr><tr><td>1.3.x</td><td>Supports data collection only. Forensics are not triggered.</td></tr></tbody></table><p><strong>Note:</strong></p><ul><li>Upgrading the Component Agent is not mandatory for data collection.</li><li>To view forensics for all three threshold levels, kindly upgrade the Component Agent to v2.2.0 on the target setups. The HEAL upgrade does not do this automatically.</li></ul></div>

**8\. Re-apply customised OTel configuration** from the backup the upgrade created (the upgrade\_backup\_&lt;date&gt; folder under a1home, path Appsone\_Service/conf-template/heal-opentelemetry-collector), then restart the collector; until you do, your customisations are not in effect.

9. Allocate resources and open ports for the Data Aggregator. Only if it is deployed with this upgrade. The Data Aggregator is a new module and needs its own CPU, memory and open ports, listed in the [Data Aggregator Guide](data-aggregator-guide-introduction.md). Raise firewall and change requests before the window.

10\. Start all the services, go to a1home directory and run the script

```
startservice.sh ALL
```

**11\. Run the MLE baseline again.** The baseline built on v2.3.4 does not work with the new Correlation Engine and MLE, so it must be rebuilt on the new version.

**12.**New update will have a latest VM templates, **Test customized VM templates in UAT** before using them in production.

**13.Create the HealHealth instance for each new module**, if required such as the Data Aggregator. The upgrade does not create it, and without it HEAL does not monitor that module's own health.

**14.Only for HA, Check the RabbitMQ queues** after you start the services. If the Node column of a queue in the RabbitMQ management console shows +1 or +0 instead of +2, run ./startServices.sh fixrmq from ${SER\_INSTALL\_PATH}.  
  

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Running Multiple Data Aggregators on the Same Server</strong></p><p>Starting with upgrade 2.4.1, you can run multiple Data Aggregator (DAG) instances on the same server without modifying any files in the Nomad volume.</p><p>To run multiple Data Aggregator instances on the same server, update the following configuration keys in the Nomad file for each Data Aggregator instance:</p><ul><li>Data Aggregator instance name</li><li>Data Aggregator port</li><li>Any other instance-specific configuration keys required by your deployment</li></ul><p>Ensure that each Data Aggregator instance uses a unique name, port, and configuration values to prevent conflicts between instances. After updating the Nomad file, deploy or restart the Data Aggregator instances for the changes to take effect.</p><p>This enhancement eliminates the need to mount and modify the Data Aggregator configuration file in the Nomad file template.<br></p><p>RABBITMQ_QUEUE_ADDRESS="{{key "service/rabbitmq/addresses" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RABBITMQ_STREAM_ADDRESS=192.0.2.18:5553<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; STREAM_NAME=otlp_spans_18<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MQ_QUEUE_ENABLED=false<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MQ_STREAM_ENABLED=true<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; PUSH_TO_BUFFER_RMQ_ENABLED=true<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; BUFFER_ENABLED=false<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HTTP_PORT="{{ key "service/dataaggregator/port" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MGMT_PORT="{{key "service/dataaggregator/management/server/port" }}"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; DAG_ID=primary-dag1</p><p>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;<span style="font-size:inherit">TXN_LAST_COLLECTION_CHECK_SCHEDULER_INTERVAL=-</span></p></div>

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

If you run into problems during or after the upgrade, see [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md).
