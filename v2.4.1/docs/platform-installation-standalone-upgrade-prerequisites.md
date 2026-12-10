---
title: "Standalone Upgrade Prerequisites"
description: "Update OpenSearch replica and shard settings before a standalone upgrade."
reading_time: 6
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:48:53.379Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b5a6abf9-8632-4c63-866a-bea9308b768d"
---

> **Note:** These prerequisites are for upgrades to HEAL v2.3.4; to upgrade HEAL v2.3.4 to v2.4.1, follow [Upgrading to HEAL v2.4.1](upgrading-to-heal-v2-4-1-guide/index.md) instead.

## Standalone {#standalone}

Follow the below steps in the standalone environment:

## Updating Replicas and Shards Configuration {#updating-replicas-and-shards-configuration}

a. Ensure the number of replicas and shards in the appsone.os\_templates table as required.

b. Execute the following SQL command:

```bash
UPDATE appsone.os_templates
SET no_of_replica = '0', no_of_shards = '1';
```

This command sets the number of replicas to "0" and the number of shards to "1", optimizing the system for a standalone setup.

c. For the Jaeger index, configure the as below:

When SET no\_of\_replica = '0', no\_of\_shards = '1';

But when one shard can store approximately 35 GB of data. Calculate the required number of shards based on the expected daily data volume.

For example:

If the total Jaeger (JIM) data for a day is 100 GB and each shard can store 35 GB. Hence, configure three shards:

```bash
SET no_of_replica = '0', no_of_shards = '3';
```

**Under DOCKER\_SERVICES, modify the changes.**

i. Ensure the CORRELATION is spelled correctly.

1.  Only if you are enabling NFS, mount the NFS file system by running the following command: mount -t nfs &lt;NFS server IP&gt;:/&lt;NFS server path&gt;/&lt;NFS client path&gt; For example:

```bash
mount -t nfs 203.0.113.21:/opt/nfsshare/15.30_Instance /opt/15.30_Instance
```

### Upgrade from HEAL v2.3.0 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-0-to-heal-v2-3-4}

Follow the below steps if the upgrade is from HEAL v2.3.0 to HEAL v2.3.4:

**Add the below consul key:**

```bash
consul kv put service/upgrade/registryport 8091
```

1.  In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**Navigate to the directory below**

&lt;a1home&gt;/HEAL\_Upgrade\_2.3.4/conf

a. Ensure the entries in config file (config.txt), are as below:

**Note:** Depending on your environment, ensure the below criteria is met: i. If a module already exists, ensure that its entry in the config file uses the InfraModule suffix. For example: heal-action-detector\_2.1.1.tar InfraModule.

ii. For newly introduced modules, use the NewModule suffix. For example: heal-api-service\_1.0.6.tar NewModule.

**For reference:**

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
heal-api-service_1.0.6.tar NewModule
heal-computed-service_2.1.1.tar InfraModule
heal-controlcenter_2.2.5.tar InfraModule
heal-data-emitter_2.1.5.tar InfraModule
heal-data-receiver_2.3.4.tar InfraModule
heal-event-detector_2.1.4.tar InfraModule
heal-job-executor_1.3.3.tar InfraModule
heal-llm-integration-service_1.0.2.tar NewModule
heal-notification-processor_2.1.4.tar InfraModule
heal-opentelemetry-collector_1.2.0.tar NewModule
heal-redis-service_2.1.4.tar InfraModule
heal-reporting-data-service_2.2.1.tar InfraModule
heal-scheduler-service_1.2.1.tar InfraModule
heal-signal-detector_2.2.3.tar InfraModule
heal-supervisor-controller_2.1.3.tar InfraModule
heal-ui_1.0.3.tar NewModule
heal-ui-service_2.1.4.tar InfraModule
correlation-engine_1.2.0.tar NewModule
event-graph-generator_1.2.0.tar NewModule
minio_1.0.0.tar NewModule
mlflow_1.0.2.tar NewModule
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

### Upgrade from HEAL v2.3.0HF to HEAL v2.3.4 {#upgrade-from-heal-v2-3-0hf-to-heal-v2-3-4}

Follow the following steps if the upgrade is from HEAL v2.3.0HF to HEAL v2.3.4:

**Add the below consul key:**

```bash
consul kv put service/upgrade/registryport 8091
```

1.  In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**Navigate to the directory below**

&lt;a1home&gt;/HEAL\_Upgrade\_2.3.4/conf

a. Ensure the entries in config file (config.txt), are as below: **Note:** Depending on your environment, ensure the below criteria is met: i. If a module already exists, ensure that its entry in the config file uses the InfraModule suffix. For example: heal-action-detector\_2.1.1.tar InfraModule. ii. For newly introduced modules, use the NewModule suffix. For example: heal-api-service\_1.0.6.tar NewModule.

**For reference:**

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
heal-api-service_1.0.6.tar NewModule
heal-computed-service_2.1.1.tar InfraModule
heal-controlcenter_2.2.5.tar InfraModule
heal-data-emitter_2.1.5.tar InfraModule
heal-data-receiver_2.3.4.tar InfraModule
heal-event-detector_2.1.4.tar InfraModule
heal-job-executor_1.3.3.tar InfraModule
heal-llm-integration-service_1.0.2.tar NewModule
heal-notification-processor_2.1.4.tar InfraModule
heal-opentelemetry-collector_1.2.0.tar InfraModule
heal-redis-service_2.1.4.tar InfraModule
heal-reporting-data-service_2.2.1.tar InfraModule
heal-scheduler-service_1.2.1.tar InfraModule
heal-signal-detector_2.2.3.tar InfraModule
heal-supervisor-controller_2.1.3.tar InfraModule
heal-ui_1.0.3.tar NewModule
heal-ui-service_2.1.4.tar InfraModule
correlation-engine_1.2.0.tar NewModule
event-graph-generator_1.2.0.tar NewModule
minio_1.0.0.tar NewModule
mlflow_1.0.2.tar NewModule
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

### Upgrade from HEAL v2.3.2 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-2-to-heal-v2-3-4}

Follow the following steps if the upgrade is from HEAL v2.3.2 to HEAL v2.3.4:

**Ensure NFS server is available.**

**Misc zoning should be enabled.**

Refer to Misc zoning section in OpenSearch document.

**Ensure the below consul key value is yes**

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**Add the below consul key:**

```bash
consul kv put service/upgrade/registryport 8091
```

1.  In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**Navigate to the directory below**

&lt;a1home&gt;/HEAL\_Upgrade\_2.3.4/conf

a. Ensure the entries in config file (config.txt), are as below:

**Note:** Depending on your environment, ensure the below criteria is met: i. If a module already exists, ensure that its entry in the config file uses the InfraModule suffix. For example: heal-action-detector\_2.1.1.tar InfraModule.

ii. For newly introduced modules, use the NewModule suffix. For example: heal-api-service\_1.0.6.tar NewModule.

**For reference:**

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

> ***Note***:
> 
> -   The gRPC endpoint is not updated automatically during the upgrade. After the upgrade, manually update the gRPC endpoint in the YAML configuration file.
> -   Starting with **HEAL v2.3.4**, a **three-node RabbitMQ cluster** in **High Availability (HA)** mode is mandatory.
> 
> -   If the existing deployment has only two RabbitMQ nodes, add a third node on a new server during the upgrade.
> -   Do not modify the existing RabbitMQ configuration on the current nodes while adding the third node.

### Upgrade from HEAL v2.3.3 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-3-to-heal-v2-3-4}

Follow the following steps if the upgrade is from HEAL v2.3.3 to HEAL v2.3.4:

**Misc zoning should be enabled.**

**Ensure the below consul key value is yes**

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**Add the below consul key:**

```bash
consul kv put service/upgrade/registryport 8091
```

1.  In a1home directory, untar the upgrade installer file by executing below command:

```bash
tar -xvf <upgrade installer file>
```

For example:

```bash
tar -xvf HEAL_Upgrade_2.3.4.tar.gz
```

**Navigate to the directory below**

&lt;a1home&gt;/HEAL\_Upgrade\_2.3.4/conf

a. Ensure the entries in config file (config.txt), are as below:

**Note:** Depending on your environment, ensure the below criteria is met: i. If a module already exists, ensure that its entry in the config file uses the InfraModule suffix. For example: heal-action-detector\_2.1.1.tar InfraModule.

ii. For newly introduced modules, use the NewModule suffix. For example: heal-api-service\_1.0.6.tar NewModule.

**For reference:**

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
