---
title: "Cloudera RANGER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera RANGER in the HEAL component inventory."
reading_time: 16
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.672Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "43d75315-5dca-48a4-843f-028e64ca620d"
---

Component key: `Cloudera RANGER`. Inventory type: Services.

## RANGER - CPU {#ranger-cpu}

Category identifier: `RANGER_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `RANGER_ADMIN_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ranger admin role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `RANGER_ADMIN_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ranger admin role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `RANGER_TAGSYNC_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ranger tagsync role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `RANGER_TAGSYNC_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ranger tagsync role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `RANGER_USERSYNC_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ranger usersync role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `RANGER_USERSYNC_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ranger usersync role instance on this host. (KPI group: CPU recommendation: Recommended) |

## RANGER - Disk I/O {#ranger-disk-i-o}

Category identifier: `RANGER_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `RANGER_ADMIN_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `RANGER_ADMIN_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger admin jvm threads blocked | `RANGER_ADMIN_RANGER_ADMIN_JVM_THREADS_BLOCKED` | Count | Ranger admin jvm threads blocked of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger admin jvm threads busy | `RANGER_ADMIN_RANGER_ADMIN_JVM_THREADS_BUSY` | Count | Ranger admin jvm threads busy of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger admin jvm threads remaining | `RANGER_ADMIN_RANGER_ADMIN_JVM_THREADS_REMAINING` | Count | Ranger admin jvm threads remaining of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger admin jvm threads waiting | `RANGER_ADMIN_RANGER_ADMIN_JVM_THREADS_WAITING` | Count | Ranger admin jvm threads waiting of the Ranger admin role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `RANGER_TAGSYNC_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `RANGER_TAGSYNC_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger tagsync jvm threads blocked | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_THREADS_BLOCKED` | Count | Ranger tagsync jvm threads blocked of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger tagsync jvm threads busy | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_THREADS_BUSY` | Count | Ranger tagsync jvm threads busy of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger tagsync jvm threads remaining | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_THREADS_REMAINING` | Count | Ranger tagsync jvm threads remaining of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger tagsync jvm threads waiting | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_THREADS_WAITING` | Count | Ranger tagsync jvm threads waiting of the Ranger tagsync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `RANGER_USERSYNC_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `RANGER_USERSYNC_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger usersync jvm threads blocked | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_THREADS_BLOCKED` | Count | Ranger usersync jvm threads blocked of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger usersync jvm threads busy | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_THREADS_BUSY` | Count | Ranger usersync jvm threads busy of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger usersync jvm threads remaining | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_THREADS_REMAINING` | Count | Ranger usersync jvm threads remaining of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger usersync jvm threads waiting | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_THREADS_WAITING` | Count | Ranger usersync jvm threads waiting of the Ranger usersync role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## RANGER - File Descriptors {#ranger-file-descriptors}

Category identifier: `RANGER_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `RANGER_ADMIN_FD_OPEN` | fds | Open File Descriptors of the Ranger admin role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `RANGER_ADMIN_FD_MAX` | fds | Max File Descriptors of the Ranger admin role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `RANGER_TAGSYNC_FD_OPEN` | fds | Open File Descriptors of the Ranger tagsync role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `RANGER_TAGSYNC_FD_MAX` | fds | Max File Descriptors of the Ranger tagsync role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `RANGER_USERSYNC_FD_OPEN` | fds | Open File Descriptors of the Ranger usersync role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `RANGER_USERSYNC_FD_MAX` | fds | Max File Descriptors of the Ranger usersync role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## RANGER - Health &amp; Availability {#ranger-health-availability}

Category identifier: `RANGER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `RANGER_ADMIN_ROLE_STATE` | State/Status | Role State of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `RANGER_ADMIN_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `RANGER_ADMIN_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `RANGER_ADMIN_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `RANGER_ADMIN_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `RANGER_ADMIN_UPTIME` | seconds | Uptime of the Ranger admin role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `RANGER_TAGSYNC_ROLE_STATE` | State/Status | Role State of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `RANGER_TAGSYNC_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `RANGER_TAGSYNC_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `RANGER_TAGSYNC_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `RANGER_TAGSYNC_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `RANGER_TAGSYNC_UPTIME` | seconds | Uptime of the Ranger tagsync role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `RANGER_USERSYNC_ROLE_STATE` | State/Status | Role State of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `RANGER_USERSYNC_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `RANGER_USERSYNC_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `RANGER_USERSYNC_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `RANGER_USERSYNC_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `RANGER_USERSYNC_UPTIME` | seconds | Uptime of the Ranger usersync role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `RANGER_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the RANGER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `RANGER_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the RANGER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## RANGER - Log Directory Storage {#ranger-log-directory-storage}

Category identifier: `RANGER_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `RANGER_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `RANGER_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `RANGER_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## RANGER - Memory {#ranger-memory}

Category identifier: `RANGER_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `RANGER_ADMIN_MEM_RSS` | Bytes | Memory RSS of the Ranger admin role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `RANGER_ADMIN_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ranger admin role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `RANGER_ADMIN_MEM_SWAP` | Bytes | Memory Swap of the Ranger admin role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Ranger admin jvm max memory | `RANGER_ADMIN_RANGER_ADMIN_JVM_MAX_MEMORY` | Bytes | Ranger admin jvm max memory of the Ranger admin role instance on this host. (KPI group: Memory recommendation: Optional) |
| Ranger admin jvm used memory | `RANGER_ADMIN_RANGER_ADMIN_JVM_USED_MEMORY` | Bytes | Ranger admin jvm used memory of the Ranger admin role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory RSS | `RANGER_TAGSYNC_MEM_RSS` | Bytes | Memory RSS of the Ranger tagsync role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `RANGER_TAGSYNC_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ranger tagsync role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `RANGER_TAGSYNC_MEM_SWAP` | Bytes | Memory Swap of the Ranger tagsync role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Ranger tagsync jvm max memory | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_MAX_MEMORY` | Bytes | Ranger tagsync jvm max memory of the Ranger tagsync role instance on this host. (KPI group: Memory recommendation: Optional) |
| Ranger tagsync jvm used memory | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_USED_MEMORY` | Bytes | Ranger tagsync jvm used memory of the Ranger tagsync role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory RSS | `RANGER_USERSYNC_MEM_RSS` | Bytes | Memory RSS of the Ranger usersync role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `RANGER_USERSYNC_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ranger usersync role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `RANGER_USERSYNC_MEM_SWAP` | Bytes | Memory Swap of the Ranger usersync role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Ranger usersync jvm max memory | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_MAX_MEMORY` | Bytes | Ranger usersync jvm max memory of the Ranger usersync role instance on this host. (KPI group: Memory recommendation: Optional) |
| Ranger usersync jvm used memory | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_USED_MEMORY` | Bytes | Ranger usersync jvm used memory of the Ranger usersync role instance on this host. (KPI group: Memory recommendation: Optional) |

## RANGER - Service Specific {#ranger-service-specific}

Category identifier: `RANGER_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger admin garbage collection max time | `RANGER_ADMIN_RANGER_ADMIN_GARBAGE_COLLECTION_MAX_TIME` | Milliseconds | Ranger admin garbage collection max time of the Ranger admin role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger admin garbage collection total time | `RANGER_ADMIN_RANGER_ADMIN_GARBAGE_COLLECTION_TOTAL_TIME` | Milliseconds | Ranger admin garbage collection total time of the Ranger admin role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger admin jvm host processors available cores | `RANGER_ADMIN_RANGER_ADMIN_JVM_HOST_PROCESSORS_AVAILABLE_CORES` | Count | Ranger admin jvm host processors available cores of the Ranger admin role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger admin system load | `RANGER_ADMIN_RANGER_ADMIN_SYSTEM_LOAD` | float | Ranger admin system load of the Ranger admin role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync active role | `RANGER_TAGSYNC_RANGER_TAGSYNC_ACTIVE_ROLE` | Bytes | Ranger tagsync active role of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync garbage collection max time | `RANGER_TAGSYNC_RANGER_TAGSYNC_GARBAGE_COLLECTION_MAX_TIME` | Milliseconds | Ranger tagsync garbage collection max time of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync garbage collection total time | `RANGER_TAGSYNC_RANGER_TAGSYNC_GARBAGE_COLLECTION_TOTAL_TIME` | Milliseconds | Ranger tagsync garbage collection total time of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync jvm host processors available cores | `RANGER_TAGSYNC_RANGER_TAGSYNC_JVM_HOST_PROCESSORS_AVAILABLE_CORES` | Count | Ranger tagsync jvm host processors available cores of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync kafka event total time | `RANGER_TAGSYNC_RANGER_TAGSYNC_KAFKA_EVENT_TOTAL_TIME` | Milliseconds | Ranger tagsync kafka event total time of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync processed tags time | `RANGER_TAGSYNC_RANGER_TAGSYNC_PROCESSED_TAGS_TIME` | Milliseconds | Ranger tagsync processed tags time of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger tagsync system load | `RANGER_TAGSYNC_RANGER_TAGSYNC_SYSTEM_LOAD` | float | Ranger tagsync system load of the Ranger tagsync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger usersync active role | `RANGER_USERSYNC_RANGER_USERSYNC_ACTIVE_ROLE` | Bytes | Ranger usersync active role of the Ranger usersync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger usersync garbage collection max time | `RANGER_USERSYNC_RANGER_USERSYNC_GARBAGE_COLLECTION_MAX_TIME` | Milliseconds | Ranger usersync garbage collection max time of the Ranger usersync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger usersync garbage collection total time | `RANGER_USERSYNC_RANGER_USERSYNC_GARBAGE_COLLECTION_TOTAL_TIME` | Milliseconds | Ranger usersync garbage collection total time of the Ranger usersync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger usersync jvm host processors available cores | `RANGER_USERSYNC_RANGER_USERSYNC_JVM_HOST_PROCESSORS_AVAILABLE_CORES` | Count | Ranger usersync jvm host processors available cores of the Ranger usersync role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger usersync system load | `RANGER_USERSYNC_RANGER_USERSYNC_SYSTEM_LOAD` | float | Ranger usersync system load of the Ranger usersync role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## RANGER - Workload &amp; Operations {#ranger-workload-operations}

Category identifier: `RANGER_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger admin context enricher count | `RANGER_ADMIN_RANGER_ADMIN_CONTEXT_ENRICHER_COUNT` | Count | Ranger admin context enricher count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin context enricher tag count | `RANGER_ADMIN_RANGER_ADMIN_CONTEXT_ENRICHER_TAG_COUNT` | Count | Ranger admin context enricher tag count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin deny tag count | `RANGER_ADMIN_RANGER_ADMIN_DENY_TAG_COUNT` | Count | Ranger admin deny tag count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin deny total count | `RANGER_ADMIN_RANGER_ADMIN_DENY_TOTAL_COUNT` | Count | Ranger admin deny total count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin garbage collector run count | `RANGER_ADMIN_RANGER_ADMIN_GARBAGE_COLLECTOR_RUN_COUNT` | Count | Ranger admin garbage collector run count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin groups count | `RANGER_ADMIN_RANGER_ADMIN_GROUPS_COUNT` | Count | Ranger admin groups count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin keyadmin users count | `RANGER_ADMIN_RANGER_ADMIN_KEYADMIN_USERS_COUNT` | Count | Ranger admin keyadmin users count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin masking count | `RANGER_ADMIN_RANGER_ADMIN_MASKING_COUNT` | Count | Ranger admin masking count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT` | Count | Ranger admin resource access count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count atlas | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_ATLAS` | Count | Ranger admin resource access count atlas of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count hbase | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_HBASE` | Count | Ranger admin resource access count hbase of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count hdfs | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_HDFS` | Count | Ranger admin resource access count hdfs of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count hive | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_HIVE` | Count | Ranger admin resource access count hive of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count kafka | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_KAFKA` | Count | Ranger admin resource access count kafka of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count kafka connect | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_KAFKA_CONNECT` | Count | Ranger admin resource access count kafka connect of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count kms | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_KMS` | Count | Ranger admin resource access count kms of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count knox | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_KNOX` | Count | Ranger admin resource access count knox of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count kudu | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_KUDU` | Count | Ranger admin resource access count kudu of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count ozone | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_OZONE` | Count | Ranger admin resource access count ozone of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count schema registry | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_SCHEMA_REGISTRY` | Count | Ranger admin resource access count schema registry of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count solr | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_SOLR` | Count | Ranger admin resource access count solr of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count tag | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_TAG` | Count | Ranger admin resource access count tag of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin resource access count yarn | `RANGER_ADMIN_RANGER_ADMIN_RESOURCE_ACCESS_COUNT_YARN` | Count | Ranger admin resource access count yarn of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin row filtering count | `RANGER_ADMIN_RANGER_ADMIN_ROW_FILTERING_COUNT` | Count | Ranger admin row filtering count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count atlas | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_ATLAS` | Count | Ranger admin service count atlas of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count hbase | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_HBASE` | Count | Ranger admin service count hbase of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count hdfs | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_HDFS` | Count | Ranger admin service count hdfs of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count hive | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_HIVE` | Count | Ranger admin service count hive of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count kafka | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_KAFKA` | Count | Ranger admin service count kafka of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count kafka connect | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_KAFKA_CONNECT` | Count | Ranger admin service count kafka connect of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count kms | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_KMS` | Count | Ranger admin service count kms of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count knox | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_KNOX` | Count | Ranger admin service count knox of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count kudu | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_KUDU` | Count | Ranger admin service count kudu of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count ozone | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_OZONE` | Count | Ranger admin service count ozone of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count schema registry | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_SCHEMA_REGISTRY` | Count | Ranger admin service count schema registry of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count solr | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_SOLR` | Count | Ranger admin service count solr of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count tag | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_TAG` | Count | Ranger admin service count tag of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count total | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_TOTAL` | Count | Ranger admin service count total of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin service count yarn | `RANGER_ADMIN_RANGER_ADMIN_SERVICE_COUNT_YARN` | Count | Ranger admin service count yarn of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger admin sysadmin users count | `RANGER_ADMIN_RANGER_ADMIN_SYSADMIN_USERS_COUNT` | Count | Ranger admin sysadmin users count of the Ranger admin role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger tagsync garbage collector run count | `RANGER_TAGSYNC_RANGER_TAGSYNC_GARBAGE_COLLECTOR_RUN_COUNT` | Count | Ranger tagsync garbage collector run count of the Ranger tagsync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger tagsync kafka event count | `RANGER_TAGSYNC_RANGER_TAGSYNC_KAFKA_EVENT_COUNT` | Count | Ranger tagsync kafka event count of the Ranger tagsync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger tagsync processed tag count | `RANGER_TAGSYNC_RANGER_TAGSYNC_PROCESSED_TAG_COUNT` | Count | Ranger tagsync processed tag count of the Ranger tagsync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync audit count success count | `RANGER_USERSYNC_RANGER_USERSYNC_AUDIT_COUNT_SUCCESS_COUNT` | Count | Ranger usersync audit count success count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync cache group count | `RANGER_USERSYNC_RANGER_USERSYNC_CACHE_GROUP_COUNT` | Count | Ranger usersync cache group count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync cache group user count | `RANGER_USERSYNC_RANGER_USERSYNC_CACHE_GROUP_USER_COUNT` | Count | Ranger usersync cache group user count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync cache user count | `RANGER_USERSYNC_RANGER_USERSYNC_CACHE_USER_COUNT` | Count | Ranger usersync cache user count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync delete user success count | `RANGER_USERSYNC_RANGER_USERSYNC_DELETE_USER_SUCCESS_COUNT` | Count | Ranger usersync delete user success count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync garbage collector run count | `RANGER_USERSYNC_RANGER_USERSYNC_GARBAGE_COLLECTOR_RUN_COUNT` | Count | Ranger usersync garbage collector run count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync group user count success count | `RANGER_USERSYNC_RANGER_USERSYNC_GROUP_USER_COUNT_SUCCESS_COUNT` | Count | Ranger usersync group user count success count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync sink group count | `RANGER_USERSYNC_RANGER_USERSYNC_SINK_GROUP_COUNT` | Count | Ranger usersync sink group count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync sink group user count | `RANGER_USERSYNC_RANGER_USERSYNC_SINK_GROUP_USER_COUNT` | Count | Ranger usersync sink group user count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger usersync sink user count | `RANGER_USERSYNC_RANGER_USERSYNC_SINK_USER_COUNT` | Count | Ranger usersync sink user count of the Ranger usersync role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
