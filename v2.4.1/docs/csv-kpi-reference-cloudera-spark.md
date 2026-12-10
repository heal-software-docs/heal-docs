---
title: "Cloudera Spark KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera Spark in the HEAL component inventory."
reading_time: 6
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.596Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0507d325-517d-4012-8609-c9e479e05883"
---

Component key: `Cloudera Spark`. Inventory type: Services.

## LIVY\_FOR\_SPARK3 - CPU {#livy-for-spark3-cpu}

Category identifier: `LIVY_FOR_SPARK3_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SPARK3_LIVY_SERVER_CPU_USER_RATE` | CPU seconds/sec | Rate of CPU time spent in user space by the Livy Server for Spark 3s process on this host. (KPI group: Node Resource recommendation: Recommended) |
| CPU System Rate | `SPARK3_LIVY_SERVER_CPU_SYSTEM_RATE` | CPU seconds/sec | Rate of CPU time spent in system/kernel space by the Livy Server for Spark 3s process on this host. (KPI group: Node Resource recommendation: Recommended) |

## LIVY\_FOR\_SPARK3 - Disk I/O {#livy-for-spark3-disk-i-o}

Category identifier: `LIVY_FOR_SPARK3_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SPARK3_LIVY_SERVER_READ_BYTES_RATE` | bytes/sec | Rate of disk bytes read by the Livy Server for Spark 3s process on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SPARK3_LIVY_SERVER_WRITE_BYTES_RATE` | bytes/sec | Rate of disk bytes written by the Livy Server for Spark 3s process on this host. (KPI group: Disk I/O recommendation: Optional) |

## LIVY\_FOR\_SPARK3 - File Descriptors {#livy-for-spark3-file-descriptors}

Category identifier: `LIVY_FOR_SPARK3_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SPARK3_LIVY_SERVER_FD_OPEN` | fds | Number of file descriptors currently open by the Livy Server for Spark 3s process. Compare against Max File Descriptors. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SPARK3_LIVY_SERVER_FD_MAX` | fds | Maximum file descriptor limit configured for the Livy Server for Spark 3s process. fd\_open approaching fd\_max causes too many open files failures. (KPI group: File Descriptors recommendation: Recommended) |

## LIVY\_FOR\_SPARK3 - Health &amp; Availability {#livy-for-spark3-health-availability}

Category identifier: `LIVY_FOR_SPARK3_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SPARK3_LIVY_SERVER_ROLE_STATE` | state | Current Cloudera Manager state of the Livy Server for Spark 3 instance (numeric SCM state code, e.g. started/stopped/starting). Non-started states on any instance indicate an availability problem. (KPI group: Role Health recommendation: Critical) |
| Unexpected Exits Rate | `SPARK3_LIVY_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Rate of unexpected/crash process exits of the Livy Server for Spark 3 instance. Any non-zero value means the role process died unexpectedly. (KPI group: Role Health recommendation: Critical) |
| OOM Exits Rate | `SPARK3_LIVY_SERVER_OOM_EXITS_RATE` | exits/sec | Rate of the Livy Server for Spark 3s process being killed by the OOM killer (out-of-memory exits) on this host. (KPI group: Role Health recommendation: Critical) |
| Health Bad Rate | `SPARK3_LIVY_SERVER_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the Livy Server for Spark 3 instance spent in BAD health per Cloudera Manager health tests. (KPI group: Service Health recommendation: Critical) |
| Health Concerning Rate | `SPARK3_LIVY_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the Livy Server for Spark 3 instance spent in CONCERNING health per Cloudera Manager health tests. (KPI group: Service Health recommendation: Recommended) |
| Uptime | `SPARK3_LIVY_SERVER_UPTIME` | seconds | Seconds since the Livy Server for Spark 3 instance last started. A drop vs. previous value indicates an unplanned restart. (KPI group: Availability recommendation: Recommended) |
| Service Health Bad Rate | `SPARK3_LIVY_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the Livy for Spark 3 service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SPARK3_LIVY_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the Livy for Spark 3 service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## LIVY\_FOR\_SPARK3 - Log Directory Storage {#livy-for-spark3-log-directory-storage}

Category identifier: `LIVY_FOR_SPARK3_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SPARK3_LIVY_SERVER_LOG_DIR_CAPACITY` | Bytes | Total size of the disk holding the Livy Server for Spark 3s log directory (/var/log/livy3 or /var/log/spark3). (KPI group: Log Directory recommendation: Recommended) |
| Log Directory Used | `SPARK3_LIVY_SERVER_LOG_DIR_CAPACITY_USED` | Bytes | Used space on the disk holding the Livy Server for Spark 3s log directory. A full log disk breaks the role and event/audit logging. (KPI group: Log Directory recommendation: Critical) |
| Log Directory Free | `SPARK3_LIVY_SERVER_LOG_DIR_CAPACITY_FREE` | Bytes | Free space on the disk holding the Livy Server for Spark 3s log directory. (KPI group: Log Directory recommendation: Optional) |

## LIVY\_FOR\_SPARK3 - Memory {#livy-for-spark3-memory}

Category identifier: `LIVY_FOR_SPARK3_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SPARK3_LIVY_SERVER_MEM_RSS` | Bytes | Resident set size (physical memory in use) of the Livy Server for Spark 3s process on this host. (KPI group: Memory Resources recommendation: Recommended) |
| Memory Virtual | `SPARK3_LIVY_SERVER_MEM_VIRTUAL` | Bytes | Total virtual memory reserved by the Livy Server for Spark 3s process on this host. (KPI group: Memory Resources recommendation: Optional) |
| Memory Swap | `SPARK3_LIVY_SERVER_MEM_SWAP` | Bytes | Swap memory currently used by the Livy Server for Spark 3s process on this host. Non-zero swap on a service role indicates memory pressure. (KPI group: Memory Resources recommendation: Recommended) |

## Spark Application {#spark-application}

Category identifier: `CC_Spark_Application`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM GC Time | `SPARK_SPARK3HS_JVM_GC_TIME_MS` | Milliseconds | Cumulative time spent in JVM garbage collection |

## SPARK3\_ON\_YARN - CPU {#spark3-on-yarn-cpu}

Category identifier: `SPARK3_ON_YARN_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SPARK3_HISTORY_SERVER_CPU_USER_RATE` | CPU seconds/sec | Rate of CPU time spent in user space by the Spark 3 YARN History Servers process on this host. (KPI group: Node Resource recommendation: Recommended) |
| CPU System Rate | `SPARK3_HISTORY_SERVER_CPU_SYSTEM_RATE` | CPU seconds/sec | Rate of CPU time spent in system/kernel space by the Spark 3 YARN History Servers process on this host. (KPI group: Node Resource recommendation: Recommended) |

## SPARK3\_ON\_YARN - Disk I/O {#spark3-on-yarn-disk-i-o}

Category identifier: `SPARK3_ON_YARN_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SPARK3_HISTORY_SERVER_READ_BYTES_RATE` | bytes/sec | Rate of disk bytes read by the Spark 3 YARN History Servers process on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SPARK3_HISTORY_SERVER_WRITE_BYTES_RATE` | bytes/sec | Rate of disk bytes written by the Spark 3 YARN History Servers process on this host. (KPI group: Disk I/O recommendation: Optional) |

## SPARK3\_ON\_YARN - File Descriptors {#spark3-on-yarn-file-descriptors}

Category identifier: `SPARK3_ON_YARN_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SPARK3_HISTORY_SERVER_FD_OPEN` | fds | Number of file descriptors currently open by the Spark 3 YARN History Servers process. Compare against Max File Descriptors. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SPARK3_HISTORY_SERVER_FD_MAX` | fds | Maximum file descriptor limit configured for the Spark 3 YARN History Servers process. fd\_open approaching fd\_max causes too many open files failures. (KPI group: File Descriptors recommendation: Recommended) |

## SPARK3\_ON\_YARN - Health &amp; Availability {#spark3-on-yarn-health-availability}

Category identifier: `SPARK3_ON_YARN_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SPARK3_HISTORY_SERVER_ROLE_STATE` | state | Current Cloudera Manager state of the Spark 3 YARN History Server instance (numeric SCM state code, e.g. started/stopped/starting). Non-started states on any instance indicate an availability problem. (KPI group: Role Health recommendation: Critical) |
| Unexpected Exits Rate | `SPARK3_HISTORY_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Rate of unexpected/crash process exits of the Spark 3 YARN History Server instance. Any non-zero value means the role process died unexpectedly. (KPI group: Role Health recommendation: Critical) |
| OOM Exits Rate | `SPARK3_HISTORY_SERVER_OOM_EXITS_RATE` | exits/sec | Rate of the Spark 3 YARN History Servers process being killed by the OOM killer (out-of-memory exits) on this host. (KPI group: Role Health recommendation: Critical) |
| Health Bad Rate | `SPARK3_HISTORY_SERVER_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the Spark 3 YARN History Server instance spent in BAD health per Cloudera Manager health tests. (KPI group: Service Health recommendation: Critical) |
| Health Concerning Rate | `SPARK3_HISTORY_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the Spark 3 YARN History Server instance spent in CONCERNING health per Cloudera Manager health tests. (KPI group: Service Health recommendation: Recommended) |
| Uptime | `SPARK3_HISTORY_SERVER_UPTIME` | seconds | Seconds since the Spark 3 YARN History Server instance last started. A drop vs. previous value indicates an unplanned restart. (KPI group: Availability recommendation: Recommended) |
| Service Health Bad Rate | `SPARK3_HISTORY_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the Spark 3 on YARN service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SPARK3_HISTORY_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the Spark 3 on YARN service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## SPARK3\_ON\_YARN - Log Directory Storage {#spark3-on-yarn-log-directory-storage}

Category identifier: `SPARK3_ON_YARN_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SPARK3_HISTORY_SERVER_LOG_DIR_CAPACITY` | Bytes | Total size of the disk holding the Spark 3 YARN History Servers log directory (/var/log/livy3 or /var/log/spark3). (KPI group: Log Directory recommendation: Recommended) |
| Log Directory Used | `SPARK3_HISTORY_SERVER_LOG_DIR_CAPACITY_USED` | Bytes | Used space on the disk holding the Spark 3 YARN History Servers log directory. A full log disk breaks the role and event/audit logging. (KPI group: Log Directory recommendation: Critical) |
| Log Directory Free | `SPARK3_HISTORY_SERVER_LOG_DIR_CAPACITY_FREE` | Bytes | Free space on the disk holding the Spark 3 YARN History Servers log directory. (KPI group: Log Directory recommendation: Optional) |

## SPARK3\_ON\_YARN - Memory {#spark3-on-yarn-memory}

Category identifier: `SPARK3_ON_YARN_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SPARK3_HISTORY_SERVER_MEM_RSS` | Bytes | Resident set size (physical memory in use) of the Spark 3 YARN History Servers process on this host. (KPI group: Memory Resources recommendation: Recommended) |
| Memory Virtual | `SPARK3_HISTORY_SERVER_MEM_VIRTUAL` | Bytes | Total virtual memory reserved by the Spark 3 YARN History Servers process on this host. (KPI group: Memory Resources recommendation: Optional) |
| Memory Swap | `SPARK3_HISTORY_SERVER_MEM_SWAP` | Bytes | Swap memory currently used by the Spark 3 YARN History Servers process on this host. Non-zero swap on a service role indicates memory pressure. (KPI group: Memory Resources recommendation: Recommended) |
