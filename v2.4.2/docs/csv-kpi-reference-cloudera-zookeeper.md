---
title: "Cloudera ZOOKEEPER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera ZOOKEEPER in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.965Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "aba0e018-6e81-4866-8600-3ed1fd4c58e6"
---

Component key: `Cloudera ZOOKEEPER`. Inventory type: Services.

## ZOOKEEPER - CPU {#zookeeper-cpu}

Category identifier: `ZOOKEEPER_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `ZOOKEEPER_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `ZOOKEEPER_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## ZOOKEEPER - Disk I/O {#zookeeper-disk-i-o}

Category identifier: `ZOOKEEPER_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `ZOOKEEPER_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `ZOOKEEPER_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Fsync threshold exceed rate | `ZOOKEEPER_SERVER_FSYNC_THRESHOLD_EXCEED_RATE` | counts/sec | Fsync threshold exceed rate of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm blocked threads | `ZOOKEEPER_SERVER_JVM_BLOCKED_THREADS` | threads | Jvm blocked threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm new threads | `ZOOKEEPER_SERVER_JVM_NEW_THREADS` | threads | Jvm new threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm runnable threads | `ZOOKEEPER_SERVER_JVM_RUNNABLE_THREADS` | threads | Jvm runnable threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm terminated threads | `ZOOKEEPER_SERVER_JVM_TERMINATED_THREADS` | threads | Jvm terminated threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm timed waiting threads | `ZOOKEEPER_SERVER_JVM_TIMED_WAITING_THREADS` | threads | Jvm timed waiting threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm total threads | `ZOOKEEPER_SERVER_JVM_TOTAL_THREADS` | threads | Jvm total threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Jvm waiting threads | `ZOOKEEPER_SERVER_JVM_WAITING_THREADS` | threads | Jvm waiting threads of the Server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## ZOOKEEPER - File Descriptors {#zookeeper-file-descriptors}

Category identifier: `ZOOKEEPER_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `ZOOKEEPER_SERVER_FD_OPEN` | fds | Open File Descriptors of the Server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `ZOOKEEPER_SERVER_FD_MAX` | fds | Max File Descriptors of the Server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## ZOOKEEPER - Health &amp; Availability {#zookeeper-health-availability}

Category identifier: `ZOOKEEPER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `ZOOKEEPER_SERVER_ROLE_STATE` | State/Status | Role State of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `ZOOKEEPER_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `ZOOKEEPER_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `ZOOKEEPER_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `ZOOKEEPER_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `ZOOKEEPER_SERVER_UPTIME` | seconds | Uptime of the Server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `ZOOKEEPER_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the ZOOKEEPER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `ZOOKEEPER_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the ZOOKEEPER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## ZOOKEEPER - Log Directory Storage {#zookeeper-log-directory-storage}

Category identifier: `ZOOKEEPER_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `ZOOKEEPER_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `ZOOKEEPER_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `ZOOKEEPER_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## ZOOKEEPER - Memory {#zookeeper-memory}

Category identifier: `ZOOKEEPER_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `ZOOKEEPER_SERVER_MEM_RSS` | Bytes | Memory RSS of the Server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `ZOOKEEPER_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `ZOOKEEPER_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Jvm heap committed mb | `ZOOKEEPER_SERVER_JVM_HEAP_COMMITTED_MB` | megabytes | Jvm heap committed mb of the Server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm heap used mb | `ZOOKEEPER_SERVER_JVM_HEAP_USED_MB` | megabytes | Jvm heap used mb of the Server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm max memory mb | `ZOOKEEPER_SERVER_JVM_MAX_MEMORY_MB` | megabytes | Jvm max memory mb of the Server role instance on this host. (KPI group: Memory recommendation: Optional) |

## ZOOKEEPER - Service Specific {#zookeeper-service-specific}

Category identifier: `ZOOKEEPER_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average request latency | `ZOOKEEPER_SERVER_AVERAGE_REQUEST_LATENCY` | ms | Average request latency of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Data nodes | `ZOOKEEPER_SERVER_DATA_NODES` | znodes | Data nodes of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Data size | `ZOOKEEPER_SERVER_DATA_SIZE` | Bytes | Data size of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Data watches | `ZOOKEEPER_SERVER_DATA_WATCHES` | watches | Data watches of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Last client response size | `ZOOKEEPER_SERVER_LAST_CLIENT_RESPONSE_SIZE` | Bytes | Last client response size of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Last queued epoch | `ZOOKEEPER_SERVER_LAST_QUEUED_EPOCH` | epoch | Last queued epoch of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Last queued xid | `ZOOKEEPER_SERVER_LAST_QUEUED_XID` | xid | Last queued xid of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Max client response size | `ZOOKEEPER_SERVER_MAX_CLIENT_RESPONSE_SIZE` | Bytes | Max client response size of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Max request latency | `ZOOKEEPER_SERVER_MAX_REQUEST_LATENCY` | ms | Max request latency of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Min client response size | `ZOOKEEPER_SERVER_MIN_CLIENT_RESPONSE_SIZE` | Bytes | Min client response size of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Min request latency | `ZOOKEEPER_SERVER_MIN_REQUEST_LATENCY` | ms | Min request latency of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Outstanding requests | `ZOOKEEPER_SERVER_OUTSTANDING_REQUESTS` | requests | Outstanding requests of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Zk server mode | `ZOOKEEPER_SERVER_ZK_SERVER_MODE` | zookeeper server mode | Zk server mode of the Server role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## ZOOKEEPER - Workload &amp; Operations {#zookeeper-workload-operations}

Category identifier: `ZOOKEEPER_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Jvm gc rate | `ZOOKEEPER_SERVER_JVM_GC_RATE` | garbage collections/sec | Jvm gc rate of the Server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc time ms rate | `ZOOKEEPER_SERVER_JVM_GC_TIME_MS_RATE` | ms/sec | Jvm gc time ms rate of the Server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Open connections | `ZOOKEEPER_SERVER_OPEN_CONNECTIONS` | connections | Open connections of the Server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Packets receive rate | `ZOOKEEPER_SERVER_PACKETS_RECEIVE_RATE` | packets/sec | Packets receive rate of the Server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Packets transmit rate | `ZOOKEEPER_SERVER_PACKETS_TRANSMIT_RATE` | packets/sec | Packets transmit rate of the Server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
