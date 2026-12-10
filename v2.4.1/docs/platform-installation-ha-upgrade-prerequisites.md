---
title: "HA Upgrade Prerequisites"
description: "Define dedicated Consul key entries for JMX, HTTP, and GRPC ports before an HA upgrade."
reading_time: 9
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:48:53.478Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "087c2bf2-5822-452b-8461-c494297a9f47"
---

> **Note:** These prerequisites are for upgrades to HEAL v2.3.4; to upgrade HEAL v2.3.4 to v2.4.1, follow [Upgrading to HEAL v2.4.1](upgrading-to-heal-v2-4-1-guide/index.md) instead.

## High Availability {#high-availability}

### HAProxy Integration {#haproxy-integration}

In multiple primary modules, dedicated Consul key entries must be defined for all the port keys such as JMX, HTTP, and GRPC.

For example: The following entries are from nomadFile.

```bash
template {
  data = <<EOH
   UID="{{ key "service/users/userid" }}"
   GID="{{ key "service/users/groupid" }}"
   CONSUL_URL="{{ key "service/consul/https/url" }}"
   JMX_PORT="{{key "service/data_receiver/198.51.100.17_DATA_RECEIVER_PRIMARY_2/port/jmx"}}"
   HTTP_PORT="{{key "service/data_receiver/198.51.100.17_DATA_RECEIVER_PRIMARY_2/port/http"}}"
   GRPC_PORT="{{key "service/data_receiver/198.51.100.17_DATA_RECEIVER_PRIMARY_2/port/grpc"}}"
```

These keys are required to dynamically render and update the haproxy.cfg configuration through Consul Template, ensuring accurate backend routing and service discovery.

## Upgrade from HEAL v2.3.2 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-2-to-heal-v2-3-4}

Follow the below steps to upgrade from HEAL v2.3.2 to HEAL v2.3.4:

**1.** Verify that all Percona DB Cluster nodes are fully synchronized.

**Reason:** The upgrade installer validates sync status and proceeds only when the cluster state is healthy and properly synced.

**2.** To enable Percona HA, ensure a virtual IP and netmask are configured and available.

**3.** Ensure NFS server is available.

**4.** Misc zoning should be enabled.

Refer to the Misc zoning section in the OpenSearch document.

**5.** Ensure the below consul key value is `yes`:

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**6.** Ensure the below consul key:

```bash
consul kv put service/upgrade/registryport 8091
```

**7.** Ensure both the PERCONA DB servers (primary and secondary) are in sync.

**8.** In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**9.** Navigate to the directory below:

`<a1home>/HEAL_Upgrade_2.3.4/conf`

a. Ensure the entries in config file (**config.txt**), are as below:

<div class="admonition note"><p class="admonition-title">Note</p><p>Depending on your environment, ensure the below criteria is met:</p><p>i. If a module already exists, ensure that its entry in the config file uses the <strong>InfraModule</strong> suffix.<br>For example: <code>heal-action-detector_2.1.1.tar InfraModule</code></p><p>ii. For newly introduced modules, use the <strong>NewModule</strong> suffix.<br>For example: <code>heal-api-service_1.0.6.tar NewModule</code></p></div>

For reference:

```bash
heal-opentelemetry-collector Template
migrate-db_0.1.1.tar DBupgrade
ALL RPMUpgrade
a1eventhandler Plugins
mle_r.tar.gz A1Module
analytics-workstation.tar.gz A1Module
advanced-analytics-ds_1.4.0.tar InfraModule
appsone-event-handler_2.1.1.tar InfraModule
heal-action-detector_2.1.1.tar InfraModule
heal-api-service_1.0.6.tar InfraModule
heal-computed-service_2.1.1.tar InfraModule
heal-controlcenter_2.2.5.tar InfraModule
heal-data-emitter_2.1.5.tar InfraModule
heal-data-receiver_2.3.4.tar InfraModule
heal-event-detector_2.1.4.tar InfraModule
heal-job-executor_1.3.3.tar InfraModule
heal-llm-integration-service_1.0.2.tar InfraModule
heal-notification-processor_2.1.4.tar InfraModule
heal-opentelemetry-collector_1.2.0.tar InfraModule
heal-redis-service_2.1.4.tar InfraModule
heal-reporting-data-service_2.2.1.tar InfraModule
heal-scheduler-service_1.2.1.tar InfraModule
heal-signal-detector_2.2.3.tar InfraModule
heal-supervisor-controller_2.1.3.tar InfraModule
heal-ui_1.0.3.tar InfraModule
heal-ui-service_2.1.4.tar InfraModule
correlation-engine_1.2.0.tar InfraModule
event-graph-generator_1.2.0.tar InfraModule
minio_1.0.0.tar InfraModule
mlflow_1.0.2.tar InfraModule
grafana_11.3.8.tar InfraModule
haproxy_2.8.5.tar InfraModule
jaeger-query_1.63.0.tar InfraModule
keycloak_26.0.6.2.tar InfraModule
mlwb_5.2.2.tar InfraModule
opensearch_2.18.0.tar InfraModule
percona_8.0.42.tar InfraModule
rabbitmq_4.0.2.tar InfraModule
redis_7.4.2.tar InfraModule
trinodb_468.tar InfraModule
correlation-engine.tar.gz A1ModuleNew
event-graph-generator.tar.gz A1ModuleNew
```

**10.** To apply the same, follow below steps:

a. Navigate to configuration directory: `a1home/conf/`

b. Take a backup of **generalConf.py** file.

c. Open the **generalConf.py** file.

d. Under `DOCKER_SERVICES`, modify the changes.

i. Ensure the `CORRELATION` is spelled correctly.

<div class="admonition note"><p class="admonition-title">Note</p><p>Ensure the <code>UI_SERVICE_PRIMARY</code> and <code>REPORTING_DATA_SERVICE_PRIMARY</code> should be on the same server. Similarly for SECONDARY SERVICE.</p></div>

iii. For 6-node and 8-node deployments, assign each module a PRIMARY and a SECONDARY and distribute these pairs across different servers.

For example:

-   The module that already exists on a server is the PRIMARY; create its SECONDARY on a different server.
-   Ensure no single server hosts both the PRIMARY and SECONDARY of the same module.

Services are strategically placed across three servers to ensure high availability, fault tolerance, and scalability.

#### 6 Nodes Setup (3 Apps + 3 DBs) {#6-nodes-setup-3-apps-3-dbs}

| Server | Services |
| --- | --- |
| server-01 | PERCONA\_NODE1, OPENSEARCH\_NODE1 |
| server-02 | PERCONA\_NODE2, OPENSEARCH\_NODE2 |
| server-03 | OPENSEARCH\_NODE3 |
| server-04 | REDIS\_NODE1, REDIS\_NODE2, RABBITMQ\_NODE1, REDIS\_MICROSERVICE\_PRIMARY, HEAL\_API\_SERVICE\_PRIMARY, HEAL\_SCHEDULER\_SERVICE\_SECONDARY, ADVANCED\_ANALYTICS\_DS\_PRIMARY, INCIDENT\_MANAGEMENT\_BROKER\_SECONDARY, MLE\_SECONDARY, CORELATION\_ENGINE\_SECONDARY, MLFLOW\_SECONDARY, MINIO\_SECONDARY, CONTROLCENTER\_SECONDARY:1, UISERVICE\_SECONDARY:1, RCA\_PRIMARY, OTEL\_COLLECTOR\_NODE1, HEAL\_JOB\_EXECUTOR\_SECONDARY, UI2X\_SECONDARY, DATA\_EMITTER\_PRIMARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_SECONDARY:1, HEAL\_COMPUTED\_SERVICE\_PRIMARY, A1EVENTHANDLER\_PRIMARY, ACTIONDETECTOR\_SECONDARY:1 |
| server-05 | REDIS\_NODE3, REDIS\_NODE4, RABBITMQ\_NODE2, HEAL\_API\_SERVICE\_SECONDARY, TRINODB\_PRIMARY, GRAFANA\_PRIMARY, ADVANCED\_ANALYTICS\_DS\_SECONDARY, LLM\_INTG\_SERVICE\_PRIMARY, DATA\_RECEIVER\_PRIMARY:1, DATA\_EMITTER\_SECONDARY:1, SIGNALDETECTOR\_SECONDARY:1, SUPERVISOR\_CTRL\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_PRIMARY:1, JAEGER\_NODE1, A1EVENTHANDLER\_SECONDARY, EVENTDETECTOR\_PRIMARY:1, OTEL\_COLLECTOR\_NODE2, HEAL\_SCHEDULER\_SERVICE\_PRIMARY, UI2X\_PRIMARY, CORELATION\_ENGINE\_PRIMARY, MINIO\_PRIMARY, RCA\_SECONDARY, KEYCLOAK\_SECONDARY, HAPROXY\_NODE1 |
| server-06 | REDIS\_NODE5, REDIS\_NODE6, RABBITMQ\_NODE3, REDIS\_MICROSERVICE\_SECONDARY, HEAL\_JOB\_EXECUTOR\_PRIMARY, TRINODB\_SECONDARY, GRAFANA\_SECONDARY, INCIDENT\_MANAGEMENT\_BROKER\_PRIMARY, LLM\_INTG\_SERVICE\_SECONDARY, DATA\_RECEIVER\_SECONDARY:1, EVENTDETECTOR\_SECONDARY:1, ACTIONDETECTOR\_PRIMARY:1, SUPERVISOR\_CTRL\_SECONDARY:1, JAEGER\_NODE2, SIGNALDETECTOR\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_SECONDARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_PRIMARY:1, KEYCLOAK\_PRIMARY, HEAL\_COMPUTED\_SERVICE\_SECONDARY, MLFLOW\_PRIMARY, MLE\_PRIMARY, CONTROLCENTER\_PRIMARY:1, UISERVICE\_PRIMARY:1, HAPROXY\_NODE2 |

#### 8 Nodes Setup (2 Webs + 3 Apps + 3 DBs) {#8-nodes-setup-2-webs-3-apps-3-dbs}

| Server | Services |
| --- | --- |
| server-01 | PERCONA\_NODE1, OPENSEARCH\_NODE1 |
| server-02 | PERCONA\_NODE2, OPENSEARCH\_NODE2 |
| server-03 | OPENSEARCH\_NODE3 |
| server-04 | REDIS\_NODE1, REDIS\_NODE2, RABBITMQ\_NODE1, REDIS\_MICROSERVICE\_PRIMARY, HEAL\_API\_SERVICE\_PRIMARY, HEAL\_SCHEDULER\_SERVICE\_SECONDARY, ADVANCED\_ANALYTICS\_DS\_PRIMARY, INCIDENT\_MANAGEMENT\_BROKER\_SECONDARY, MLE\_SECONDARY, CORELATION\_ENGINE\_SECONDARY, MLFLOW\_SECONDARY, MINIO\_SECONDARY, CONTROLCENTER\_SECONDARY:1, UISERVICE\_SECONDARY:1, RCA\_PRIMARY, OTEL\_COLLECTOR\_NODE1, HEAL\_JOB\_EXECUTOR\_SECONDARY, UI2X\_SECONDARY, DATA\_EMITTER\_PRIMARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_SECONDARY:1, HEAL\_COMPUTED\_SERVICE\_PRIMARY, A1EVENTHANDLER\_PRIMARY, ACTIONDETECTOR\_SECONDARY:1 |
| server-05 | REDIS\_NODE3, REDIS\_NODE4, RABBITMQ\_NODE2, HEAL\_API\_SERVICE\_SECONDARY, TRINODB\_PRIMARY, GRAFANA\_PRIMARY, ADVANCED\_ANALYTICS\_DS\_SECONDARY, LLM\_INTG\_SERVICE\_PRIMARY, DATA\_RECEIVER\_PRIMARY:1, DATA\_EMITTER\_SECONDARY:1, SIGNALDETECTOR\_SECONDARY:1, SUPERVISOR\_CTRL\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_PRIMARY:1, JAEGER\_NODE1, A1EVENTHANDLER\_SECONDARY, EVENTDETECTOR\_PRIMARY:1, OTEL\_COLLECTOR\_NODE2, HEAL\_SCHEDULER\_SERVICE\_PRIMARY, UI2X\_PRIMARY, CORELATION\_ENGINE\_PRIMARY, MINIO\_PRIMARY, RCA\_SECONDARY, KEYCLOAK\_SECONDARY |
| server-06 | REDIS\_NODE5, REDIS\_NODE6, RABBITMQ\_NODE3, REDIS\_MICROSERVICE\_SECONDARY, HEAL\_JOB\_EXECUTOR\_PRIMARY, TRINODB\_SECONDARY, GRAFANA\_SECONDARY, INCIDENT\_MANAGEMENT\_BROKER\_PRIMARY, LLM\_INTG\_SERVICE\_SECONDARY, DATA\_RECEIVER\_SECONDARY:1, EVENTDETECTOR\_SECONDARY:1, ACTIONDETECTOR\_PRIMARY:1, SUPERVISOR\_CTRL\_SECONDARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_PRIMARY:1, SIGNALDETECTOR\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_SECONDARY:1, JAEGER\_NODE2, HEAL\_COMPUTED\_SERVICE\_SECONDARY, MLFLOW\_PRIMARY, MLE\_PRIMARY, CONTROLCENTER\_PRIMARY:1, UISERVICE\_PRIMARY:1, KEYCLOAK\_PRIMARY |
| server-07 | HAPROXY\_NODE1 |
| server-08 | HAPROXY\_NODE2 |

**11.** Only if you are enabling NFS, mount the NFS file system by running the following command:

<div class="admonition note"><p class="admonition-title">Note</p><p>If the NFS has already been executed successfully, this step can be skipped.</p></div>

```bash
mount -t nfs <NFS server IP>:/<NFS server path>/<NFS client path>
```

For example:

```bash
mount -t nfs 203.0.113.21:/opt/nfsshare/15.30_Instance /opt/15.30_Instance
```

**12.** Configuring Email Alerts in performSwitchOver.sh

<div class="admonition note"><p class="admonition-title">Note</p><p>If the <code>performSwitchOver.sh</code> script has already been executed successfully, this step can be skipped.</p></div>

To enable email alerts in the `performSwitchOver.sh` script, follow these steps:

<div class="admonition note"><p class="admonition-title">Note</p><p>Mailx should be enabled on all the App servers.</p></div>

a. Navigate to the script directory:

```bash
cd <A1Home>/Appsone_Service/utilities
```

b. Open the `performSwitchOver.sh` file:

```bash
vi performSwitchOver.sh
```

c. Provide the details for the parameters below:

-   Provide the SMTP host details: `_smtpHost=""`
-   Provide the SMTP port: `_smtpPort=""`
-   Provide the SMTP username: `_smtpUser=""`
-   Provide the SMTP password (must be base64 encoded): `_smtpPassword=""`
-   Provide the sender's email address: `_fromEmail=""`
-   Provide recipient email IDs (comma-separated): `_toEmail=""`

d. Ensure that the SMTP server and port are accessible from the application and web nodes using the following commands:

```bash
telnet <smtp_server> <smtp_server_port>
```

or

```bash
nc -vz <smtp_server> <smtp_server_port>
```

---

> *Note*:
> 
> -   The gRPC endpoint is not updated automatically during the upgrade. After the upgrade, manually update the gRPC endpoint in the YAML configuration file.
> -   Starting with HEAL v2.3.4, a three-node RabbitMQ cluster in High Availability (HA) mode is mandatory.
> 
> -   If the existing deployment has only two RabbitMQ nodes, add a third node on a new server during the upgrade.
> -   Do not modify the existing RabbitMQ configuration on the current nodes while adding the third node.

## Upgrade from HEAL v2.3.3 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-3-to-heal-v2-3-4}

Follow the following steps if the upgrade is from HEAL v2.3.3 to HEAL v2.3.4:

**1.** Verify that all Percona DB Cluster nodes are fully synchronized.

**Reason:** The upgrade installer validates sync status and proceeds only when the cluster state is healthy and properly synced.

**2.** To enable Percona HA, ensure a virtual IP and netmask are configured and available.

**3.** Ensure NFS server is available.

**4.** Misc zoning should be enabled.

**5.** Ensure the below consul key value is `yes`:

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**6.** Add the below consul key:

```bash
consul kv put service/upgrade/registryport 8091
```

**7.** Ensure both the PERCONA DB servers (primary and secondary) are in sync.

**8.** In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**9.** Navigate to the directory below:

`<a1home>/HEAL_Upgrade_2.3.4/conf`

a. Ensure the entries in config file (**config.txt**), are as below:

<div class="admonition note"><p class="admonition-title">Note</p><p>Depending on your environment, ensure the below criteria is met:</p><p>i. If a module already exists, ensure that its entry in the config file uses the <strong>InfraModule</strong> suffix.<br>For example: <code>heal-action-detector_2.1.1.tar InfraModule</code></p><p>ii. For newly introduced modules, use the <strong>NewModule</strong> suffix.<br>For example: <code>heal-api-service_1.0.6.tar NewModule</code></p></div>

For reference:

```bash
heal-opentelemetry-collector Template
migrate-db_0.1.1.tar DBupgrade
ALL RPMUpgrade
a1eventhandler Plugins
mle_r.tar.gz A1Module
analytics-workstation.tar.gz A1Module
advanced-analytics-ds_1.4.0.tar InfraModule
appsone-event-handler_2.1.1.tar InfraModule
heal-action-detector_2.1.1.tar InfraModule
heal-api-service_1.0.6.tar InfraModule
heal-computed-service_2.1.1.tar InfraModule
heal-controlcenter_2.2.5.tar InfraModule
heal-data-emitter_2.1.5.tar InfraModule
heal-data-receiver_2.3.4.tar InfraModule
heal-event-detector_2.1.4.tar InfraModule
heal-job-executor_1.3.3.tar InfraModule
heal-llm-integration-service_1.0.2.tar InfraModule
heal-notification-processor_2.1.4.tar InfraModule
heal-opentelemetry-collector_1.2.0.tar InfraModule
heal-redis-service_2.1.4.tar InfraModule
heal-reporting-data-service_2.2.1.tar InfraModule
heal-scheduler-service_1.2.1.tar InfraModule
heal-signal-detector_2.2.3.tar InfraModule
heal-supervisor-controller_2.1.3.tar InfraModule
heal-ui_1.0.3.tar InfraModule
heal-ui-service_2.1.4.tar InfraModule
correlation-engine_1.2.0.tar InfraModule
event-graph-generator_1.2.0.tar InfraModule
minio_1.0.0.tar InfraModule
mlflow_1.0.2.tar InfraModule
grafana_11.3.8.tar InfraModule
haproxy_2.8.5.tar InfraModule
jaeger-query_1.63.0.tar InfraModule
keycloak_26.0.6.2.tar InfraModule
mlwb_5.2.2.tar InfraModule
opensearch_2.18.0.tar InfraModule
percona_8.0.42.tar InfraModule
rabbitmq_4.0.2.tar InfraModule
redis_7.4.2.tar InfraModule
trinodb_468.tar InfraModule
correlation-engine.tar.gz A1ModuleNew
event-graph-generator.tar.gz A1ModuleNew
```

**10.** To apply the same, follow below steps:

a. Navigate to configuration directory: `a1home/conf/`

b. Take a backup of **generalConf.py** file.

c. Open the **generalConf.py** file.

d. Under `DOCKER_SERVICES`, modify the changes.

i. Ensure the `CORRELATION` is spelled correctly.

<div class="admonition note"><p class="admonition-title">Note</p><p>Ensure the <code>UI_SERVICE_PRIMARY</code> and <code>REPORTING_DATA_SERVICE_PRIMARY</code> should be on the same server. Similarly for SECONDARY SERVICE.</p></div>

iii. For 6-node and 8-node deployments, assign each module a PRIMARY and a SECONDARY and distribute these pairs across different servers.

For example:

-   The module that already exists on a server is the PRIMARY; create its SECONDARY on a different server.
-   Ensure no single server hosts both the PRIMARY and SECONDARY of the same module.

Services are strategically placed across three servers to ensure high availability, fault tolerance, and scalability.

#### 6 Nodes Setup (3 Apps + 3 DBs) {#6-nodes-setup-3-apps-3-dbs-2}

| Server | Services |
| --- | --- |
| server-01 | PERCONA\_NODE1, OPENSEARCH\_NODE1 |
| server-02 | PERCONA\_NODE2, OPENSEARCH\_NODE2 |
| server-03 | OPENSEARCH\_NODE3 |
| server-04 | REDIS\_NODE1, REDIS\_NODE2, RABBITMQ\_NODE1, REDIS\_MICROSERVICE\_PRIMARY, HEAL\_API\_SERVICE\_PRIMARY, HEAL\_SCHEDULER\_SERVICE\_SECONDARY, ADVANCED\_ANALYTICS\_DS\_PRIMARY, INCIDENT\_MANAGEMENT\_BROKER\_SECONDARY, MLE\_SECONDARY, CORELATION\_ENGINE\_SECONDARY, MLFLOW\_SECONDARY, MINIO\_SECONDARY, CONTROLCENTER\_SECONDARY:1, UISERVICE\_SECONDARY:1, RCA\_PRIMARY, OTEL\_COLLECTOR\_NODE1, HEAL\_JOB\_EXECUTOR\_SECONDARY, UI2X\_SECONDARY, DATA\_EMITTER\_PRIMARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_SECONDARY:1, HEAL\_COMPUTED\_SERVICE\_PRIMARY, A1EVENTHANDLER\_PRIMARY, ACTIONDETECTOR\_SECONDARY:1 |
| server-05 | REDIS\_NODE3, REDIS\_NODE4, RABBITMQ\_NODE2, HEAL\_API\_SERVICE\_SECONDARY, TRINODB\_PRIMARY, GRAFANA\_PRIMARY, ADVANCED\_ANALYTICS\_DS\_SECONDARY, LLM\_INTG\_SERVICE\_PRIMARY, DATA\_RECEIVER\_PRIMARY:1, DATA\_EMITTER\_SECONDARY:1, SIGNALDETECTOR\_SECONDARY:1, SUPERVISOR\_CTRL\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_PRIMARY:1, JAEGER\_NODE1, A1EVENTHANDLER\_SECONDARY, EVENTDETECTOR\_PRIMARY:1, OTEL\_COLLECTOR\_NODE2, HEAL\_SCHEDULER\_SERVICE\_PRIMARY, UI2X\_PRIMARY, CORELATION\_ENGINE\_PRIMARY, MINIO\_PRIMARY, RCA\_SECONDARY, KEYCLOAK\_SECONDARY, HAPROXY\_NODE1 |
| server-06 | REDIS\_NODE5, REDIS\_NODE6, RABBITMQ\_NODE3, REDIS\_MICROSERVICE\_SECONDARY, HEAL\_JOB\_EXECUTOR\_PRIMARY, TRINODB\_SECONDARY, GRAFANA\_SECONDARY, INCIDENT\_MANAGEMENT\_BROKER\_PRIMARY, LLM\_INTG\_SERVICE\_SECONDARY, DATA\_RECEIVER\_SECONDARY:1, EVENTDETECTOR\_SECONDARY:1, ACTIONDETECTOR\_PRIMARY:1, SUPERVISOR\_CTRL\_SECONDARY:1, JAEGER\_NODE2, SIGNALDETECTOR\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_SECONDARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_PRIMARY:1, KEYCLOAK\_PRIMARY, HEAL\_COMPUTED\_SERVICE\_SECONDARY, MLFLOW\_PRIMARY, MLE\_PRIMARY, CONTROLCENTER\_PRIMARY:1, UISERVICE\_PRIMARY:1, HAPROXY\_NODE2 |

#### 8 Nodes Setup (2 Webs + 3 Apps + 3 DBs) {#8-nodes-setup-2-webs-3-apps-3-dbs-2}

| Server | Services |
| --- | --- |
| server-01 | PERCONA\_NODE1, OPENSEARCH\_NODE1 |
| server-02 | PERCONA\_NODE2, OPENSEARCH\_NODE2 |
| server-03 | OPENSEARCH\_NODE3 |
| server-04 | REDIS\_NODE1, REDIS\_NODE2, RABBITMQ\_NODE1, REDIS\_MICROSERVICE\_PRIMARY, HEAL\_API\_SERVICE\_PRIMARY, HEAL\_SCHEDULER\_SERVICE\_SECONDARY, ADVANCED\_ANALYTICS\_DS\_PRIMARY, INCIDENT\_MANAGEMENT\_BROKER\_SECONDARY, MLE\_SECONDARY, CORELATION\_ENGINE\_SECONDARY, MLFLOW\_SECONDARY, MINIO\_SECONDARY, CONTROLCENTER\_SECONDARY:1, UISERVICE\_SECONDARY:1, RCA\_PRIMARY, OTEL\_COLLECTOR\_NODE1, HEAL\_JOB\_EXECUTOR\_SECONDARY, UI2X\_SECONDARY, DATA\_EMITTER\_PRIMARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_SECONDARY:1, HEAL\_COMPUTED\_SERVICE\_PRIMARY, A1EVENTHANDLER\_PRIMARY, ACTIONDETECTOR\_SECONDARY:1 |
| server-05 | REDIS\_NODE3, REDIS\_NODE4, RABBITMQ\_NODE2, HEAL\_API\_SERVICE\_SECONDARY, TRINODB\_PRIMARY, GRAFANA\_PRIMARY, ADVANCED\_ANALYTICS\_DS\_SECONDARY, LLM\_INTG\_SERVICE\_PRIMARY, DATA\_RECEIVER\_PRIMARY:1, DATA\_EMITTER\_SECONDARY:1, SIGNALDETECTOR\_SECONDARY:1, SUPERVISOR\_CTRL\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_PRIMARY:1, JAEGER\_NODE1, A1EVENTHANDLER\_SECONDARY, EVENTDETECTOR\_PRIMARY:1, OTEL\_COLLECTOR\_NODE2, HEAL\_SCHEDULER\_SERVICE\_PRIMARY, UI2X\_PRIMARY, CORELATION\_ENGINE\_PRIMARY, MINIO\_PRIMARY, RCA\_SECONDARY, KEYCLOAK\_SECONDARY |
| server-06 | REDIS\_NODE5, REDIS\_NODE6, RABBITMQ\_NODE3, REDIS\_MICROSERVICE\_SECONDARY, HEAL\_JOB\_EXECUTOR\_PRIMARY, TRINODB\_SECONDARY, GRAFANA\_SECONDARY, INCIDENT\_MANAGEMENT\_BROKER\_PRIMARY, LLM\_INTG\_SERVICE\_SECONDARY, DATA\_RECEIVER\_SECONDARY:1, EVENTDETECTOR\_SECONDARY:1, ACTIONDETECTOR\_PRIMARY:1, SUPERVISOR\_CTRL\_SECONDARY:1, HEAL\_REPORTING\_DATA\_SERVICE\_PRIMARY:1, SIGNALDETECTOR\_PRIMARY:1, NOTIFICATION\_PROCESSOR\_SECONDARY:1, JAEGER\_NODE2, HEAL\_COMPUTED\_SERVICE\_SECONDARY, MLFLOW\_PRIMARY, MLE\_PRIMARY, CONTROLCENTER\_PRIMARY:1, UISERVICE\_PRIMARY:1, KEYCLOAK\_PRIMARY |
| server-07 | HAPROXY\_NODE1 |
| server-08 | HAPROXY\_NODE2 |

**11.** Only if you are enabling NFS, mount the NFS file system by running the following command:

<div class="admonition note"><p class="admonition-title">Note</p><p>If the NFS has already been executed successfully, this step can be skipped.</p></div>

```bash
mount -t nfs <NFS server IP>:/<NFS server path>/<NFS client path>
```

For example:

```bash
mount -t nfs 203.0.113.21:/opt/nfsshare/15.30_Instance /opt/15.30_Instance
```

**12.** Configuring Email Alerts in performSwitchOver.sh

<div class="admonition note"><p class="admonition-title">Note</p><p>If the <code>performSwitchOver.sh</code> script has already been executed successfully, this step can be skipped.</p></div>

To enable email alerts in the `performSwitchOver.sh` script, follow these steps:

<div class="admonition note"><p class="admonition-title">Note</p><p>Mailx should be enabled on all the App servers.</p></div>

a. Navigate to the script directory:

```bash
cd <A1Home>/Appsone_Service/utilities
```

b. Open the `performSwitchOver.sh` file:

```bash
vi performSwitchOver.sh
```

c. Provide the details for the parameters below:

-   Provide the SMTP host details: `_smtpHost=""`
-   Provide the SMTP port: `_smtpPort=""`
-   Provide the SMTP username: `_smtpUser=""`
-   Provide the SMTP password (must be base64 encoded): `_smtpPassword=""`
-   Provide the sender's email address: `_fromEmail=""`
-   Provide recipient email IDs (comma-separated): `_toEmail=""`

d. Ensure that the SMTP server and port are accessible from the application and web nodes using the following commands:

```bash
telnet <smtp_server> <smtp_server_port>
```

or

```bash
nc -vz <smtp_server> <smtp_server_port>
```
