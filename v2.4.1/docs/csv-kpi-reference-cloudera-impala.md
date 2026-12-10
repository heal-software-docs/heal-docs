---
title: "Cloudera Impala KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera Impala in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.802Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "53535348-e504-4e85-bef4-226f2f5c5cc5"
---

Component key: `Cloudera Impala`. Inventory type: Services.

## Catalog Server {#catalog-server}

Category identifier: `CC_Catalog_Server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CatalogServer Heap Used | `IMPALA_CATSVR_IMPALA_CATALOGSERVER_JVM_HEAP_CURRENT_USAGE_BYTES` | Bytes | JVM heap memory currently used by the Impala CatalogServer |
| CatalogServer Heap Committed | `IMPALA_CATSVR_IMPALA_CATALOGSERVER_JVM_HEAP_COMMITTED_USAGE_BYTES` | Bytes | JVM heap memory committed for the Impala CatalogServer |
| CatalogServer Heap Max | `IMPALA_CATSVR_IMPALA_CATALOGSERVER_JVM_HEAP_MAX_USAGE_BYTES` | Bytes | Maximum JVM heap memory available to the Impala CatalogServer |
| CatalogServer Memory RSS | `IMPALA_CATALOGSERVER_MEM_RSS` | Bytes | Resident set size (physical memory in use) of this roles process. (KPI group: CatalogServer Resource recommendation: Recommended) |
| CatalogServer CPU User Rate | `IMPALA_CATALOGSERVER_CPU_USER_RATE` | Per Sec | Rate of CPU time spent in user space by this roles process. (KPI group: CatalogServer Resource recommendation: Recommended) |
| CatalogServer Health Bad Rate | `IMPALA_CATALOGSERVER_HEALTH_BAD_RATE` | Per Sec | Rate of bad health events reported for this role. (KPI group: Service Health recommendation: Critical) |

## Impalad {#impalad}

Category identifier: `CC_Impalad`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `IMPALA_IMPALAD_CPU_USER_RATE` | Percentage | Rate of CPU time spent in user space |
| CPU System Rate | `IMPALA_IMPALAD_CPU_SYSTEM_RATE` | Percentage | Rate of CPU time spent in kernel/system space |
| Memory RSS | `IMPALA_IMPALAD_MEM_RSS` | Megabytes | Resident set size (physical memory in use) of the process |
| Impala Memory RSS | `IMPALA_IMPALAD_IMPALA_MEMORY_RSS` | Bytes | Resident set size (physical memory) used by the Impala Daemon |
| Queries Rate | `IMPALA_IMPALAD_NUM_QUERIES_RATE` | Per Sec | Rate of queries submitted to the Impala Daemon |
| Successful Queries Rate | `IMPALA_IMPALAD_QUERIES_SUCCESSFUL_RATE` | Per Sec | Rate of Impala queries completing successfully |
| OOM Queries Rate | `IMPALA_IMPALAD_QUERIES_OOM_RATE` | Per Sec | Rate of Impala queries failing due to out-of-memory |
| Rejected Queries Rate | `IMPALA_IMPALAD_QUERIES_REJECTED_RATE` | Per Sec | Rate of Impala queries rejected by admission control |
| Timed Out Queries Rate | `IMPALA_IMPALAD_QUERIES_TIMED_OUT_RATE` | Per Sec | Rate of Impala queries timing out in the admission queue |
| Memory-Spilled Queries Rate | `IMPALA_IMPALAD_QUERIES_SPILLED_MEMORY_RATE` | Per Sec | Rate of Impala queries spilling to disk due to memory pressure |
| HDFS Bytes Read Rate | `IMPALA_IMPALAD_IMPALA_QUERY_HDFS_BYTES_READ_RATE` | Bytes Per Second | Rate of bytes read from HDFS by Impala queries |
| HDFS Bytes Written Rate | `IMPALA_IMPALAD_IMPALA_QUERY_HDFS_BYTES_WRITTEN_RATE` | Bytes Per Second | Rate of bytes written to HDFS by Impala queries |
| Fragments Rate | `IMPALA_IMPALAD_NUM_FRAGMENTS_RATE` | Per Sec | Rate of query fragments processed by this Impala Daemon. (KPI group: Query Workload recommendation: Recommended) |
| Fragments In Flight | `IMPALA_IMPALAD_IMPALA_NUM_FRAGMENTS_IN_FLIGHT` | Count | Number of query fragments currently in flight on this Impala Daemon. (KPI group: Query Workload recommendation: Recommended) |
| Queries Registered | `IMPALA_IMPALAD_IMPALA_NUM_QUERIES_REGISTERED` | Count | Number of queries currently registered (active) on this Impala Daemon. (KPI group: Query Workload recommendation: Recommended) |
| Impala Memory Used | `IMPALA_IMPALAD_IMPALA_MEMORY_TOTAL_USED` | Bytes | Total JVM/process memory currently used by this Impala Daemon. (KPI group: Memory recommendation: Recommended) |
| Process Memory Limit | `IMPALA_IMPALAD_MEM_TRACKER_PROCESS_LIMIT` | Bytes | Configured process-wide memory limit for this Impala Daemon. (KPI group: Memory recommendation: Recommended) |
| Process Bytes Over Limit | `IMPALA_IMPALAD_MEM_TRACKER_PROCESS_BYTES_OVER_LIMIT` | Bytes | Amount by which this Impala Daemons memory usage exceeds its configured limit. (KPI group: Memory Health recommendation: Critical) |
| Buffer Pool Limit | `IMPALA_IMPALAD_IMPALA_BUFFER_POOL_LIMIT` | Bytes | Configured buffer pool memory limit for this Impala Daemon. (KPI group: Buffer Pool recommendation: Recommended) |
| Buffer Pool Reserved | `IMPALA_IMPALAD_IMPALA_BUFFER_POOL_RESERVED` | Bytes | Buffer pool memory currently reserved by this Impala Daemon. (KPI group: Buffer Pool recommendation: Recommended) |
| Buffer Pool Free Buffer Bytes | `IMPALA_IMPALAD_IMPALA_BUFFER_POOL_FREE_BUFFER_BYTES` | Bytes | Buffer pool memory currently free/unused on this Impala Daemon. (KPI group: Buffer Pool recommendation: Recommended) |
| Admission Queue Rate | `IMPALA_IMPALAD_IMPALA_ADMISSION_CONTROLLER_TOTAL_QUEUED_RATE` | ReqPerSec | Rate of queries queued by the admission controller. (KPI group: Admission Control recommendation: Recommended) |
| Admission Accepted Rate | `IMPALA_IMPALAD_IMPALA_ADMISSION_CONTROLLER_TOTAL_ADMITTED_RATE` | ReqPerSec | Rate of queries admitted for execution by the admission controller. (KPI group: Admission Control recommendation: Recommended) |
| Admission Rejected Rate | `IMPALA_IMPALAD_IMPALA_ADMISSION_CONTROLLER_TOTAL_REJECTED_RATE` | ReqPerSec | Rate of queries rejected by the admission controller. (KPI group: Admission Control recommendation: Critical) |
| Admission Timed Out Rate | `IMPALA_IMPALAD_IMPALA_ADMISSION_CONTROLLER_TOTAL_TIMED_OUT_RATE` | ReqPerSec | Rate of queries timing out while queued in the admission controller. (KPI group: Admission Control recommendation: Critical) |
| Admission Time in Queue | `IMPALA_IMPALAD_IMPALA_ADMISSION_CONTROLLER_TIME_IN_QUEUE_MS_RATE` | Per Sec | Rate of time (ms) queries spend waiting in the admission queue. (KPI group: Admission Control recommendation: Recommended) |

## State Store {#state-store}

Category identifier: `CC_State_Store`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| StateStore Total Key Size | `IMPALA_SS_STATESTORE_TOTAL_KEY_SIZE_BYTES` | Bytes | Total size of keys stored in the Impala StateStore |
| StateStore Total Value Size | `IMPALA_SS_STATESTORE_TOTAL_VALUE_SIZE_BYTES` | Bytes | Total size of values stored in the Impala StateStore |
| StateStore Total Topic Size | `IMPALA_SS_STATESTORE_TOTAL_TOPIC_SIZE_BYTES` | Bytes | Total size of all topics tracked by the Impala StateStore |
| StateStore Connectivity | `IMPALA_IMPALAD_STATESTORE_CONNECTIVITY` | Status | Connectivity status of this Impala Daemon to the StateStore. (KPI group: Connectivity recommendation: Critical) |
| Live Backends | `IMPALA_STATESTORE_STATESTORE_LIVE_BACKENDS` | Count | Number of live Impala Daemon backends registered with the StateStore. (KPI group: StateStore Health recommendation: Critical) |
| Total Topic Size | `IMPALA_STATESTORE_STATESTORE_TOTAL_TOPIC_SIZE_BYTES` | Bytes | Total size of all topics tracked by the StateStore. (KPI group: StateStore Data recommendation: Recommended) |
| Total Key Size | `IMPALA_STATESTORE_STATESTORE_TOTAL_KEY_SIZE_BYTES` | Bytes | Total size of keys stored in the StateStore. (KPI group: StateStore Data recommendation: Optional) |
| Total Value Size | `IMPALA_STATESTORE_STATESTORE_TOTAL_VALUE_SIZE_BYTES` | Bytes | Total size of values stored in the StateStore. (KPI group: StateStore Data recommendation: Optional) |
| StateStore Connections In Use | `IMPALA_STATESTORE_THRIFT_SERVER_STATE_STORE_SERVICE_CONNECTIONS_IN_USE` | Count | Number of active Thrift connections in use on the StateStore service. (KPI group: Connectivity recommendation: Recommended) |
