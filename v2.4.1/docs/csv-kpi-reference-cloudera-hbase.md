---
title: "Cloudera HBASE KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera HBASE in the HEAL component inventory."
reading_time: 16
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.137Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f6948627-5bcd-40fd-8784-2d2c5eb6983b"
---

Component key: `Cloudera HBASE`. Inventory type: Services.

## HBASE - CPU {#hbase-cpu}

Category identifier: `HBASE_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `HBASE_HBASERESTSERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Hbaserestserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HBASE_HBASERESTSERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Hbaserestserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `HBASE_HBASETHRIFTSERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Hbasethriftserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HBASE_HBASETHRIFTSERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Hbasethriftserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `HBASE_MASTER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Master role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HBASE_MASTER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Master role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `HBASE_REGIONSERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Regionserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HBASE_REGIONSERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Regionserver role instance on this host. (KPI group: CPU recommendation: Recommended) |

## HBASE - Disk I/O {#hbase-disk-i-o}

Category identifier: `HBASE_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `HBASE_HBASERESTSERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Hbaserestserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HBASE_HBASERESTSERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Hbaserestserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `HBASE_HBASETHRIFTSERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Hbasethriftserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HBASE_HBASETHRIFTSERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Hbasethriftserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `HBASE_MASTER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HBASE_MASTER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Audit agent bytes left rate | `HBASE_MASTER_AUDIT_AGENT_BYTES_LEFT_RATE` | bytes/sec | Audit agent bytes left rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Audit agent bytes sent rate | `HBASE_MASTER_AUDIT_AGENT_BYTES_SENT_RATE` | bytes/sec | Audit agent bytes sent rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ipc received bytes rate | `HBASE_MASTER_IPC_RECEIVED_BYTES_RATE` | bytes/sec | Ipc received bytes rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ipc sent bytes rate | `HBASE_MASTER_IPC_SENT_BYTES_RATE` | bytes/sec | Ipc sent bytes rate of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm blocked threads | `HBASE_MASTER_JVM_BLOCKED_THREADS` | threads | Jvm blocked threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm new threads | `HBASE_MASTER_JVM_NEW_THREADS` | threads | Jvm new threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm runnable threads | `HBASE_MASTER_JVM_RUNNABLE_THREADS` | threads | Jvm runnable threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm terminated threads | `HBASE_MASTER_JVM_TERMINATED_THREADS` | threads | Jvm terminated threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm timed waiting threads | `HBASE_MASTER_JVM_TIMED_WAITING_THREADS` | threads | Jvm timed waiting threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm total threads | `HBASE_MASTER_JVM_TOTAL_THREADS` | threads | Jvm total threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm waiting threads | `HBASE_MASTER_JVM_WAITING_THREADS` | threads | Jvm waiting threads of the Master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `HBASE_REGIONSERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HBASE_REGIONSERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Audit agent bytes left rate | `HBASE_REGIONSERVER_AUDIT_AGENT_BYTES_LEFT_RATE` | bytes/sec | Audit agent bytes left rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Audit agent bytes sent rate | `HBASE_REGIONSERVER_AUDIT_AGENT_BYTES_SENT_RATE` | bytes/sec | Audit agent bytes sent rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ipc received bytes rate | `HBASE_REGIONSERVER_IPC_RECEIVED_BYTES_RATE` | bytes/sec | Ipc received bytes rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ipc sent bytes rate | `HBASE_REGIONSERVER_IPC_SENT_BYTES_RATE` | bytes/sec | Ipc sent bytes rate of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm blocked threads | `HBASE_REGIONSERVER_JVM_BLOCKED_THREADS` | threads | Jvm blocked threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm new threads | `HBASE_REGIONSERVER_JVM_NEW_THREADS` | threads | Jvm new threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm runnable threads | `HBASE_REGIONSERVER_JVM_RUNNABLE_THREADS` | threads | Jvm runnable threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm terminated threads | `HBASE_REGIONSERVER_JVM_TERMINATED_THREADS` | threads | Jvm terminated threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm timed waiting threads | `HBASE_REGIONSERVER_JVM_TIMED_WAITING_THREADS` | threads | Jvm timed waiting threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm total threads | `HBASE_REGIONSERVER_JVM_TOTAL_THREADS` | threads | Jvm total threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm waiting threads | `HBASE_REGIONSERVER_JVM_WAITING_THREADS` | threads | Jvm waiting threads of the Regionserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## HBASE - File Descriptors {#hbase-file-descriptors}

Category identifier: `HBASE_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `HBASE_HBASERESTSERVER_FD_OPEN` | fds | Open File Descriptors of the Hbaserestserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HBASE_HBASERESTSERVER_FD_MAX` | fds | Max File Descriptors of the Hbaserestserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `HBASE_HBASETHRIFTSERVER_FD_OPEN` | fds | Open File Descriptors of the Hbasethriftserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HBASE_HBASETHRIFTSERVER_FD_MAX` | fds | Max File Descriptors of the Hbasethriftserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `HBASE_MASTER_FD_OPEN` | fds | Open File Descriptors of the Master role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HBASE_MASTER_FD_MAX` | fds | Max File Descriptors of the Master role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `HBASE_REGIONSERVER_FD_OPEN` | fds | Open File Descriptors of the Regionserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HBASE_REGIONSERVER_FD_MAX` | fds | Max File Descriptors of the Regionserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## HBASE - Health &amp; Availability {#hbase-health-availability}

Category identifier: `HBASE_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `HBASE_HBASERESTSERVER_ROLE_STATE` | State/Status | Role State of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HBASE_HBASERESTSERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HBASE_HBASERESTSERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HBASE_HBASERESTSERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HBASE_HBASERESTSERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HBASE_HBASERESTSERVER_UPTIME` | seconds | Uptime of the Hbaserestserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `HBASE_HBASETHRIFTSERVER_ROLE_STATE` | State/Status | Role State of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HBASE_HBASETHRIFTSERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HBASE_HBASETHRIFTSERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HBASE_HBASETHRIFTSERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HBASE_HBASETHRIFTSERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HBASE_HBASETHRIFTSERVER_UPTIME` | seconds | Uptime of the Hbasethriftserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `HBASE_MASTER_ROLE_STATE` | State/Status | Role State of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HBASE_MASTER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HBASE_MASTER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HBASE_MASTER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HBASE_MASTER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HBASE_MASTER_UPTIME` | seconds | Uptime of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Audit agent send failures rate | `HBASE_MASTER_AUDIT_AGENT_SEND_FAILURES_RATE` | errors/sec | Audit agent send failures rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Dead regionservers | `HBASE_MASTER_DEAD_REGIONSERVERS` | regionservers | Dead regionservers of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ipc authentication failures rate | `HBASE_MASTER_IPC_AUTHENTICATION_FAILURES_RATE` | operations/sec | Ipc authentication failures rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ipc authorization failures rate | `HBASE_MASTER_IPC_AUTHORIZATION_FAILURES_RATE` | operations/sec | Ipc authorization failures rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Log error rate | `HBASE_MASTER_LOG_ERROR_RATE` | messages/sec | Log error rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Login failure rate | `HBASE_MASTER_LOGIN_FAILURE_RATE` | operations/sec | Login failure rate of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Metrics dropped pub all | `HBASE_MASTER_METRICS_DROPPED_PUB_ALL` | updates | Metrics dropped pub all of the Master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Role State | `HBASE_REGIONSERVER_ROLE_STATE` | State/Status | Role State of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HBASE_REGIONSERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HBASE_REGIONSERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HBASE_REGIONSERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HBASE_REGIONSERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HBASE_REGIONSERVER_UPTIME` | seconds | Uptime of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Audit agent send failures rate | `HBASE_REGIONSERVER_AUDIT_AGENT_SEND_FAILURES_RATE` | errors/sec | Audit agent send failures rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Check mutate failed rate | `HBASE_REGIONSERVER_CHECK_MUTATE_FAILED_RATE` | operations/sec | Check mutate failed rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ipc authentication failures rate | `HBASE_REGIONSERVER_IPC_AUTHENTICATION_FAILURES_RATE` | operations/sec | Ipc authentication failures rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ipc authorization failures rate | `HBASE_REGIONSERVER_IPC_AUTHORIZATION_FAILURES_RATE` | operations/sec | Ipc authorization failures rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Log error rate | `HBASE_REGIONSERVER_LOG_ERROR_RATE` | messages/sec | Log error rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Login failure rate | `HBASE_REGIONSERVER_LOGIN_FAILURE_RATE` | operations/sec | Login failure rate of the Regionserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Service Health Bad Rate | `HBASE_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the HBASE service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `HBASE_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the HBASE service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## HBASE - Log Directory Storage {#hbase-log-directory-storage}

Category identifier: `HBASE_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `HBASE_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `HBASE_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `HBASE_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## HBASE - Memory {#hbase-memory}

Category identifier: `HBASE_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `HBASE_HBASERESTSERVER_MEM_RSS` | Bytes | Memory RSS of the Hbaserestserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HBASE_HBASERESTSERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Hbaserestserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HBASE_HBASERESTSERVER_MEM_SWAP` | Bytes | Memory Swap of the Hbaserestserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `HBASE_HBASETHRIFTSERVER_MEM_RSS` | Bytes | Memory RSS of the Hbasethriftserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HBASE_HBASETHRIFTSERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Hbasethriftserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HBASE_HBASETHRIFTSERVER_MEM_SWAP` | Bytes | Memory Swap of the Hbasethriftserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `HBASE_MASTER_MEM_RSS` | Bytes | Memory RSS of the Master role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HBASE_MASTER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HBASE_MASTER_MEM_SWAP` | Bytes | Memory Swap of the Master role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Jvm heap committed mb | `HBASE_MASTER_JVM_HEAP_COMMITTED_MB` | megabytes | Jvm heap committed mb of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm heap used mb | `HBASE_MASTER_JVM_HEAP_USED_MB` | megabytes | Jvm heap used mb of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm max memory mb | `HBASE_MASTER_JVM_MAX_MEMORY_MB` | megabytes | Jvm max memory mb of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap committed mb | `HBASE_MASTER_JVM_NON_HEAP_COMMITTED_MB` | megabytes | Jvm non heap committed mb of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap used mb | `HBASE_MASTER_JVM_NON_HEAP_USED_MB` | megabytes | Jvm non heap used mb of the Master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory RSS | `HBASE_REGIONSERVER_MEM_RSS` | Bytes | Memory RSS of the Regionserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HBASE_REGIONSERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HBASE_REGIONSERVER_MEM_SWAP` | Bytes | Memory Swap of the Regionserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Jvm heap committed mb | `HBASE_REGIONSERVER_JVM_HEAP_COMMITTED_MB` | megabytes | Jvm heap committed mb of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm heap used mb | `HBASE_REGIONSERVER_JVM_HEAP_USED_MB` | megabytes | Jvm heap used mb of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm max memory mb | `HBASE_REGIONSERVER_JVM_MAX_MEMORY_MB` | megabytes | Jvm max memory mb of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap committed mb | `HBASE_REGIONSERVER_JVM_NON_HEAP_COMMITTED_MB` | megabytes | Jvm non heap committed mb of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap used mb | `HBASE_REGIONSERVER_JVM_NON_HEAP_USED_MB` | megabytes | Jvm non heap used mb of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memstore size | `HBASE_REGIONSERVER_MEMSTORE_SIZE` | Bytes | Memstore size of the Regionserver role instance on this host. (KPI group: Memory recommendation: Optional) |

## HBASE - Service Specific {#hbase-service-specific}

Category identifier: `HBASE_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Empty region info regions | `HBASE_MASTER_EMPTY_REGION_INFO_REGIONS` | regions | Empty region info regions of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hbase oldwal dir size | `HBASE_MASTER_HBASE_OLDWAL_DIR_SIZE` | Bytes | Hbase oldwal dir size of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Inconsistent regions | `HBASE_MASTER_INCONSISTENT_REGIONS` | regions | Inconsistent regions of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Master active time | `HBASE_MASTER_MASTER_ACTIVE_TIME` | timestamp | Master active time of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Master start time | `HBASE_MASTER_MASTER_START_TIME` | timestamp | Master start time of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Metrics num active sinks | `HBASE_MASTER_METRICS_NUM_ACTIVE_SINKS` | sinks | Metrics num active sinks of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Metrics num active sources | `HBASE_MASTER_METRICS_NUM_ACTIVE_SOURCES` | sources | Metrics num active sources of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Metrics num all sinks | `HBASE_MASTER_METRICS_NUM_ALL_SINKS` | sinks | Metrics num all sinks of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Metrics num all sources | `HBASE_MASTER_METRICS_NUM_ALL_SOURCES` | sources | Metrics num all sources of the Master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Compaction queue size | `HBASE_REGIONSERVER_COMPACTION_QUEUE_SIZE` | items | Compaction queue size of the Regionserver role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Flush queue size | `HBASE_REGIONSERVER_FLUSH_QUEUE_SIZE` | items | Flush queue size of the Regionserver role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## HBASE - Storage &amp; Data {#hbase-storage-data}

Category identifier: `HBASE_STORAGE_DATA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Block cache blocks cached | `HBASE_REGIONSERVER_BLOCK_CACHE_BLOCKS_CACHED` | blocks | Block cache blocks cached of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache evicted rate | `HBASE_REGIONSERVER_BLOCK_CACHE_EVICTED_RATE` | blocks/sec | Block cache evicted rate of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache express hit ratio | `HBASE_REGIONSERVER_BLOCK_CACHE_EXPRESS_HIT_RATIO` | percent | Block cache express hit ratio of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache free size | `HBASE_REGIONSERVER_BLOCK_CACHE_FREE_SIZE` | Bytes | Block cache free size of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache hit rate | `HBASE_REGIONSERVER_BLOCK_CACHE_HIT_RATE` | hits/sec | Block cache hit rate of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache hit ratio | `HBASE_REGIONSERVER_BLOCK_CACHE_HIT_RATIO` | percent | Block cache hit ratio of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache miss rate | `HBASE_REGIONSERVER_BLOCK_CACHE_MISS_RATE` | misses/sec | Block cache miss rate of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Block cache size | `HBASE_REGIONSERVER_BLOCK_CACHE_SIZE` | Bytes | Block cache size of the Regionserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |

## HBASE - Workload &amp; Operations {#hbase-workload-operations}

Category identifier: `HBASE_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Audit agent events sent rate | `HBASE_MASTER_AUDIT_AGENT_EVENTS_SENT_RATE` | events/sec | Audit agent events sent rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Balance cluster rate | `HBASE_MASTER_BALANCE_CLUSTER_RATE` | operations/sec | Balance cluster rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Balancer misc invocations rate | `HBASE_MASTER_BALANCER_MISC_INVOCATIONS_RATE` | operations/sec | Balancer misc invocations rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Cluster requests rate | `HBASE_MASTER_CLUSTER_REQUESTS_RATE` | requests/sec | Cluster requests rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Get hadoop groups rate | `HBASE_MASTER_GET_HADOOP_GROUPS_RATE` | operations/sec | Get hadoop groups rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hlog split rate | `HBASE_MASTER_HLOG_SPLIT_RATE` | operations/sec | Hlog split rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc authentication successes rate | `HBASE_MASTER_IPC_AUTHENTICATION_SUCCESSES_RATE` | operations/sec | Ipc authentication successes rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc authorization successes rate | `HBASE_MASTER_IPC_AUTHORIZATION_SUCCESSES_RATE` | operations/sec | Ipc authorization successes rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc process rate | `HBASE_MASTER_IPC_PROCESS_RATE` | operations/sec | Ipc process rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc queue rate | `HBASE_MASTER_IPC_QUEUE_RATE` | operations/sec | Ipc queue rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc rate | `HBASE_MASTER_JVM_GC_RATE` | garbage collections/sec | Jvm gc rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc time ms rate | `HBASE_MASTER_JVM_GC_TIME_MS_RATE` | ms/sec | Jvm gc time ms rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log fatal rate | `HBASE_MASTER_LOG_FATAL_RATE` | messages/sec | Log fatal rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log info rate | `HBASE_MASTER_LOG_INFO_RATE` | messages/sec | Log info rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log warn rate | `HBASE_MASTER_LOG_WARN_RATE` | messages/sec | Log warn rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Login success rate | `HBASE_MASTER_LOGIN_SUCCESS_RATE` | operations/sec | Login success rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Meta hlog split rate | `HBASE_MASTER_META_HLOG_SPLIT_RATE` | operations/sec | Meta hlog split rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Metrics publish rate | `HBASE_MASTER_METRICS_PUBLISH_RATE` | operations/sec | Metrics publish rate of the Master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Append rate | `HBASE_REGIONSERVER_APPEND_RATE` | operations/sec | Append rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Audit agent events sent rate | `HBASE_REGIONSERVER_AUDIT_AGENT_EVENTS_SENT_RATE` | events/sec | Audit agent events sent rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Check mutate passed rate | `HBASE_REGIONSERVER_CHECK_MUTATE_PASSED_RATE` | operations/sec | Check mutate passed rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Delete rate | `HBASE_REGIONSERVER_DELETE_RATE` | operations/sec | Delete rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Get hadoop groups rate | `HBASE_REGIONSERVER_GET_HADOOP_GROUPS_RATE` | operations/sec | Get hadoop groups rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Get rate | `HBASE_REGIONSERVER_GET_RATE` | operations/sec | Get rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Increment rate | `HBASE_REGIONSERVER_INCREMENT_RATE` | operations/sec | Increment rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc authentication successes rate | `HBASE_REGIONSERVER_IPC_AUTHENTICATION_SUCCESSES_RATE` | operations/sec | Ipc authentication successes rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc authorization successes rate | `HBASE_REGIONSERVER_IPC_AUTHORIZATION_SUCCESSES_RATE` | operations/sec | Ipc authorization successes rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc process rate | `HBASE_REGIONSERVER_IPC_PROCESS_RATE` | operations/sec | Ipc process rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ipc queue rate | `HBASE_REGIONSERVER_IPC_QUEUE_RATE` | operations/sec | Ipc queue rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc rate | `HBASE_REGIONSERVER_JVM_GC_RATE` | garbage collections/sec | Jvm gc rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc time ms rate | `HBASE_REGIONSERVER_JVM_GC_TIME_MS_RATE` | ms/sec | Jvm gc time ms rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log fatal rate | `HBASE_REGIONSERVER_LOG_FATAL_RATE` | messages/sec | Log fatal rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log info rate | `HBASE_REGIONSERVER_LOG_INFO_RATE` | messages/sec | Log info rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Log warn rate | `HBASE_REGIONSERVER_LOG_WARN_RATE` | messages/sec | Log warn rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Login success rate | `HBASE_REGIONSERVER_LOGIN_SUCCESS_RATE` | operations/sec | Login success rate of the Regionserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
