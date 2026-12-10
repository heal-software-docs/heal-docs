---
title: "Cloudera Cluster KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera Cluster in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.733Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b2c88183-7fdd-4a30-904d-af6173c1014e"
---

Component key: `Cloudera Cluster`. Inventory type: Host.

## Atlas {#atlas}

Category identifier: `Cloudera_Atlas`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Atlas Server Status | `CC_ATLAS_SERVER_STATUS` | Count | Health of Atlas Server Status |
| Atlas Gateway Status | `CC_ATLAS_GATEWAY_STATUS` | Count | Health of Atlas Gateway Status |

## CDP INFRA SOLR {#cdp-infra-solr}

Category identifier: `Cloudera_CDP-INFRA-SOLR`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Solr Server Status | `CC_SOLR_SERVER_STATUS` | Count | Health of Solr Server roles |
| Solr Gateway Status | `CC_SOLR_GATEWAY_STATUS` | Count | Health of Solr Gateway roles |

## Cluster Availability {#cluster-availability}

Category identifier: `Cloudera_Cluster_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cluster Availability | `CC_CLUSTER_AVAILABILITY` | Count | Health of the Cluster |

## Cluster Health {#cluster-health}

Category identifier: `Cloudera_Cluster_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number of Host Count | `CC_NUMBER_OF_HOST_COUNT` | Count | Number of Hosts |
| Healthy Host Count | `CC_HEALTHY_HOST_COUNT` | Count | Healthy hosts |
| Unhealthy Host Count | `CC_UNHEALTHY_HOST_COUNT` | Count | Unhealthy hosts |
| Number of Service Count | `CC_NUMBER_OF_SERVICE_COUNT` | Count | Number of Services |
| Healthy Service Count | `CC_HEALTHY_SERVICE_COUNT` | Count | Healthy services |
| Unhealthy Service Count | `CC_UNHEALTHY_SERVICE_COUNT` | Count | Unhealthy services |
| Host Health Status | `CC_HOST_HEALTH_STATUS` | Count | Health Status of each host in the Cloudera Cluster. Health Map: GOOD\_HEALTH=1, BAD\_HEALTH=0, CONCERNING\_HEALTH=2, DISABLED\_HEALTH=3, NONE=4, STOPPED=5 |
| Service Health Status | `CC_SERVICE_HEALTH_STATUS` | Count | Health Status of each service in the Cloudera Cluster. Health Map: GOOD\_HEALTH=1, BAD\_HEALTH=0, CONCERNING\_HEALTH=2, DISABLED\_HEALTH=3, NONE=4, STOPPED=5 |

## CRUISE CONTROL {#cruise-control}

Category identifier: `Cloudera_CRUISE_CONTROL`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cruise Control Server Status | `CC_CRUISE_CONTROL_SERVER_STATUS` | Count | Health of Cruise Control Server roles |

## Flink {#flink}

Category identifier: `Cloudera_Flink`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Flink Gateway Status | `CC_FLINK_GATEWAY_STATUS` | Count | Health of Flink Gateway roles |
| Flink History Server Status | `CC_FLINK_HISTORY_SERVER_STATUS` | Count | Health of Flink History Server |

## HBase {#hbase}

Category identifier: `Cloudera_HBase`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Master Role Status  | `CC_MASTER_STATUS` | Count | Health Status of Master Role |
| Region Server Role Status | `CC_REGION_SERVER_STATUS` | Count | Health Status of Regional Server Role |
| Gateway Role Status | `CC_GATEWAY_STATUS` | Count | Health Status of Gateway Role |
| HBase REST Server Role Status | `CC_HBASE_REST_SERVER_STATUS` | Count | Health Status of HBase Rest Server Role |
| HBase Thrift Server Role Status | `CC_HBASE_THRIFT_SERVER_STATUS` | Count | Health Status of HBase Thrift Server Role |

## HDFS {#hdfs}

Category identifier: `Cloudera_HDFS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Balancer Status | `CC_BALANCER_STATUS` | Count | Health of Balancer roles |
| NameNode Status | `CC_NAMENODE_STATUS` | Count | Health of NameNode roles |
| DataNode Status | `CC_DATANODE_STATUS` | Count | Health of DataNode roles |
| Failover Controller Status | `CC_FAILOVERCONTROLLER_STATUS` | Count | Health of Failover Controller roles |
| HDFS Gateway Status | `CC_HDFS_GATEWAY_STATUS` | Count | Health of HDFS Gateway roles |
| HttpFS Server Status | `CC_HTTPFS_STATUS` | Count | Health of HttpFS Server roles |
| JournalNode Status | `CC_JOURNALNODE_STATUS` | Count | Health of JournalNode roles |
| NFS Gateway Status | `CC_NFSGATEWAY_STATUS` | Count | Health of NFS Gateway roles |
| HttpFS Gateway Status | `CC_HTTPFS_GATEWAY_STATUS` | Count | Health of HttpFS Gateway roles |

## Hive {#hive}

Category identifier: `cc_hive`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Progress | `hive_custom_job_running_progress_percent` | Percentage | percentage of Progress for hive JOB. |
| Running Containers | `hive_custom_job_running_containers` | Count | Number of hive containers. |
| Finished Duration | `hive_custom_job_finished_duration_millis` | Milliseconds | Time taken to complete the hive job finished. |
| Failed Duration | `hive_custom_job_failed_duration_millis` | Milliseconds | Time taken to complete the hive job failed. |
| hive Allocated Memory Seconds | `hive_allocatedMemorySeconds` | Milliseconds | Total memory resources allocated by hive over time, measured as allocated memory multiplied by the duration of allocation. |
| hive Allocated vCore Seconds | `hive_allocatedVcoreSeconds` | Milliseconds | Total virtual CPU resources allocated by hive over time, measured as allocated vCores multiplied by the duration of allocation. |
| hive Allocated Memory | `hive_allocatedMB` | Megabytes | Current amount of memory allocated by hive to applications or containers. |
| hive Allocated vCores | `hive_allocatedVCores` | Count | Current number of virtual CPU cores allocated by hive to applications or containers. |
| Hive Failed Application Diagnostics | `HIVE_FAILED_APP_DIAGNOSTICS` | Count | Error KPI: failure description (diagnostics) per failed Hive YARN application, shipped as errorCode to the heal\_error\_kpi OpenSearch index. data\_type=String, value\_type=Snapshot (never Delta) |

## HIVE {#hive-2}

Category identifier: `Cloudera_HIVE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hive Metastore Status | `CC_HIVEMETASTORE_STATUS` | Count | Health of Hive Metastore roles |
| Hive Gateway Status | `CC_HIVE_GATEWAY_STATUS` | Count | Health of Hive Gateway roles |

## HIVE ON TEZ {#hive-on-tez}

Category identifier: `Cloudera_HIVE_ON_TEZ`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hive on Tez Gateway Status | `CC_HIVE_ON_TEZ_GATEWAY_STATUS` | Count | Health of Hive on Tez Gateway roles |
| Hive on Tez HiveServer2 Status | `CC_HIVE_ON_TEZ_HIVESERVER2_STATUS` | Count | Health of HiveServer2 roles running on Tez |

## Hue {#hue}

Category identifier: `Cloudera_Hue`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hue Server Status | `CC_HUE_SERVER_STATUS` | Count | Health of Hue Server roles |
| Hue Load Balancer Status | `CC_HUE_LOAD_BALANCER_STATUS` | Count | Health of Hue Load Balancer roles |
| Hue KT Renewer Status | `CC_HUE_KT_RENEWER_STATUS` | Count | Health of Hue KT Renewer roles |

## ICEBERG REPLICATION {#iceberg-replication}

Category identifier: `Cloudera_ICEBERG_REPLICATION`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Iceberg Replication Admin Server Status | `CC_ICEBERG_REPLICATION_ADMINSERVER_STATUS` | Count | Health of Iceberg Replication Admin Server roles |

## Impala {#impala}

Category identifier: `cc_impala`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queries Count | `custom_job_impala_QueriesCount` | Count | Status wise queries count. |
| Finished Duration | `custom_job_impala_finished_duration_millis` | Milliseconds | Time taken to complete the job. |
| Failed Duration | `custom_job_failed_impala_duration_millis` | Milliseconds | Time taken to complete the job failed. |

## IMPALA {#impala-2}

Category identifier: `Cloudera_IMPALA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Impala Daemon Status | `CC_IMPALA_DAEMON_STATUS` | Count | Health of Impala Daemon roles |
| Impala Catalog Server Status | `CC_IMPALA_CATALOG_SERVER_STATUS` | Count | Health of Impala Catalog Server roles |
| Impala StateStore Status | `CC_IMPALA_STATESTORE_STATUS` | Count | Health of Impala StateStore roles |

## Kafka {#kafka}

Category identifier: `Cloudera_Kafka`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Kafka Broker Status | `CC_KAFKA_BROKER_STATUS` | Count | Health of Kafka Broker roles |
| Kafka Connect Status | `CC_KAFKA_CONNECT_STATUS` | Count | Health of Kafka Connect roles |
| Kafka Gateway Status | `CC_KAFKA_GATEWAY_STATUS` | Count | Health of Kafka Gateway roles |

## Knox {#knox}

Category identifier: `Cloudera_Knox`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Knox Gateway Status | `CC_KNOX_GATEWAY_STATUS` | Count | Health of Knox Gateway Role |
| Knox Proxy Gateway Status | `CC_KNOX_PROXY_GATEWAY_STATUS` | Count | Health of Knox proxy gateway rRole |

## KUDU {#kudu}

Category identifier: `Cloudera_KUDU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Kudu Master Status | `CC_KUDU_MASTER_STATUS` | Count | Health of Kudu Master roles |
| Kudu Tablet Server Status | `CC_KUDU_TABLET_SERVER_STATUS` | Count | Health of Kudu Tablet Server roles |

## Livy for Spark {#livy-for-spark}

Category identifier: `Cloudera_Livy_for_Spark`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Livy Server Status | `CC_LIVY_SERVER_FOR_SPARK3_STATUS` | Count | Health of Livy Server roles |
| Livy Gateway Status | `CC_LIVY_GATEWAY_STATUS` | Count | Health of Livy Gateway roles |

## NIFI {#nifi}

Category identifier: `Cloudera_NIFI`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| NiFi Node Status | `CC_NIFI_NODE_STATUS` | Count | Health of NiFi Node roles |
| NiFi Gateway Status | `CC_NIFI_GATEWAY_STATUS` | Count | Health of NiFi Gateway roles |

## NIFI REGISTRY {#nifi-registry}

Category identifier: `Cloudera_NIFI_REGISTRY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| NiFi Registry Server Status | `CC_NIFI_REGISTRY_SERVER_STATUS` | Count | Health of NiFi Registry Server roles |
| NiFi Registry Gateway Status | `CC_NIFI_REGISTRY_GATEWAY_STATUS` | Count | Health of NiFi Registry Gateway roles |

## OOZIE {#oozie}

Category identifier: `Cloudera_OOZIE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Oozie Server Status | `CC_OOZIE_SERVER_STATUS` | Count | Health of Oozie Server roles |

## Ozone {#ozone}

Category identifier: `Cloudera_OZONE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ozone Manager Status | `CC_OZONE_MANAGER_STATUS` | Count | Health of Ozone Manager roles |
| Ozone Storage Container Manager Status | `CC_SCM_STATUS` | Count | Health of Storage Container Manager roles |
| Ozone DataNode Status | `CC_OZONE_DATANODE_STATUS` | Count | Health of Ozone DataNode roles |
| Ozone Recon Status | `CC_OZONE_RECON_STATUS` | Count | Health of Ozone Recon roles |
| Ozone S3 Gateway Status | `CC_OZONE_S3GATEWAY_STATUS` | Count | Health of Ozone S3 Gateway roles |
| Ozone Gateway Status | `CC_OZONE_GATEWAY_STATUS` | Count | Health of Ozone Gateway roles |

## Ranger {#ranger}

Category identifier: `Cloudera_Ranger`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger Admin Status | `CC_RANGER_ADMIN_STATUS` | Count | Health of Ranger Admin roles |
| Ranger TagSync Status | `CC_RANGER_TAGSYNC_STATUS` | Count | Health of Ranger TagSync roles |
| Ranger UserSync Status | `CC_RANGER_USERSYNC_STATUS` | Count | Health of Ranger UserSync roles |

## Ranger KMS {#ranger-kms}

Category identifier: `Cloudera_Ranger_KMS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger KMS Server Status | `CC_RANGER_KMS_SERVER_STATUS` | Count | Health of Ranger KMS Server roles |

## SCHEMA REGISTRY {#schema-registry}

Category identifier: `Cloudera_SCHEMA_REGISTRY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Schema Registry Server Status | `CC_SCHEMA_REGISTRY_SERVER_STATUS` | Count | Health of Schema Registry Server roles |
| Schema Registry Gateway Status | `CC_SCHEMA_REGISTRY_GATEWAY_STATUS` | Count | Health of Schema Registry Gateway roles |

## Spark {#spark}

Category identifier: `cc_spark`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Progress | `spark_custom_job_running_progress_percent` | Percentage | percentage of Progress for spark JOB. |
| Running Containers | `spark_custom_job_running_containers` | Count | Number of spark containers. |
| Finished Duration | `spark_custom_job_finished_duration_millis` | Milliseconds | Time taken to complete the spark job finished. |
| Failed Duration | `spark_custom_job_failed_duration_millis` | Milliseconds | Time taken to complete the spark job failed. |
| spark Allocated Memory Seconds | `spark_allocatedMemorySeconds` | Milliseconds | Total memory resources allocated by spark over time, measured as allocated memory multiplied by the duration of allocation. |
| spark Allocated vCore Seconds | `spark_allocatedVcoreSeconds` | Milliseconds | Total virtual CPU resources allocated by spark over time, measured as allocated vCores multiplied by the duration of allocation. |
| spark Allocated Memory | `spark_allocatedMB` | Megabytes | Current amount of memory allocated by spark to applications or containers. |
| spark Allocated vCores | `spark_allocatedVCores` | Count | Current number of virtual CPU cores allocated by spark to applications or containers. |
| Spark Failed Application Diagnostics | `SPARK_FAILED_APP_DIAGNOSTICS` | Count | Error KPI: failure description (diagnostics) per failed Spark YARN application, shipped as errorCode to the heal\_error\_kpi OpenSearch index. data\_type=String, value\_type=Snapshot (never Delta) |

## SPARK3 {#spark3}

Category identifier: `Cloudera_SPARK3`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Spark 3 History Server Status | `CC_SPARK3_YARN_HISTORY_SERVER_STATUS` | Count | Health of Spark 3 History Server roles |
| Spark 3 Gateway Status | `CC_SPARK3_GATEWAY_STATUS` | Count | Health of Spark 3 Gateway roles |

## Sql SB {#sql-sb}

Category identifier: `Cloudera_Sql_SB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Materialized View Engine Status | `CC_MATERIALIZED_VIEW_ENGINE_STATUS` | Count | Health of SQL Stream Builder Materialized View Engine Status |
| Streaming SQL Engine Status | `CC_STREAMING_SQL_ENGINE_STATUS` | Count | Health of SQL Stream Builder  Streaming SQL Engine Status |

## SQOOP CLIENT {#sqoop-client}

Category identifier: `Cloudera_SQOOP_CLIENT`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Sqoop Client Gateway Status | `CC_SQOOP_CLIENT_GATEWAY_STATUS` | Count | Health of Sqoop Client Gateway roles |

## Streams MM {#streams-mm}

Category identifier: `Cloudera_Streams_MM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Streams Messaging Manager Server Status | `CC_SMM_SERVER_STATUS` | Count | Health of Streams Messaging Manager Server roles |
| Streams Messaging Manager UI Status | `CC_SMM_UI_STATUS` | Count | Health of Streams Messaging Manager UI roles |

## Streams RM {#streams-rm}

Category identifier: `Cloudera_Streams_RM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| SRM Gateway Status | `CC_STREAMS_REPLICATION_MANAGER_GATEWAY_STATUS` | Count | Health of SRM Gateway roles |
| SRM Service Status | `CC_STREAMS_REPLICATION_MANAGER_SERVICE_STATUS` | Count | Health of Streams Replication Manager service |
| Streams Replication Manager Driver Status | `CC_STREAMS_REPLICATION_MANAGER_DRIVER_STATUS` | Count | Health of Streams Replication Manager Driver roles |

## TEZ {#tez}

Category identifier: `Cloudera_TEZ`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tez Gateway Status | `CC_TEZ_GATEWAY_STATUS` | Count | Health of Tez Gateway roles |

## Yarn {#yarn}

Category identifier: `cc_yarn`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Progress | `custom_job_running_progress_percent` | Percentage | percentage of Progress for JOB. |
| Running Containers | `custom_job_running_containers` | Count | Number of containers. |
| Finished Duration | `custom_job_finished_duration_millis` | Milliseconds | Time taken to complete the job finished. |
| Failed Duration | `custom_job_failed_duration_millis` | Milliseconds | Time taken to complete the job failed. |
| YARN Allocated Memory Seconds | `yarn_allocatedMemorySeconds` | Milliseconds | Total memory resources allocated by YARN over time, measured as allocated memory multiplied by the duration of allocation. |
| YARN Allocated vCore Seconds | `yarn_allocatedVcoreSeconds` | Milliseconds | Total virtual CPU resources allocated by YARN over time, measured as allocated vCores multiplied by the duration of allocation. |
| YARN Allocated Memory | `yarn_allocatedMB` | Megabytes | Current amount of memory allocated by YARN to applications or containers. |
| YARN Allocated vCores | `yarn_allocatedVCores` | Count | Current number of virtual CPU cores allocated by YARN to applications or containers. |
| YARN Failed Application Diagnostics | `YARN_FAILED_APP_DIAGNOSTICS` | Count | Error KPI: failure description (diagnostics) per failed non-Hive/non-Spark YARN application, shipped as errorCode to the heal\_error\_kpi OpenSearch index. data\_type=String, value\_type=Snapshot (never Delta) |

## YARN {#yarn-2}

Category identifier: `Cloudera_YARN`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ResourceManager Status | `CC_RESOURCEMANAGER_STATUS` | Count | Health of ResourceManager roles |
| NodeManager Status | `CC_NODEMANAGER_STATUS` | Count | Health of NodeManager roles |
| JobHistory Server Status | `CC_JOBHISTORY_SERVER_STATUS` | Count | Health of MapReduce JobHistory Server roles |
| YARN Gateway Status | `CC_YARN_GATEWAY_STATUS` | Count | Health of YARN Gateway roles |

## YARN QUEUE MANAGER {#yarn-queue-manager}

Category identifier: `Cloudera_YARN_QUEUE_MANAGER`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queue Manager WebApp Status | `CC_QUEUEMANAGER_WEBAPP_STATUS` | Count | Health of Queue Manager WebApp roles |
| Queue Manager Store Status | `CC_QUEUEMANAGER_STORE_STATUS` | Count | Health of Queue Manager Store roles |

## ZooKeeper {#zookeeper}

Category identifier: `Cloudera_ZooKeeper`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ZooKeeper Server Status | `CC_ZOOKEEPER_SERVER_STATUS` | Count | Health of ZooKeeper Server roles |
