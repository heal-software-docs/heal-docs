---
title: "Cloudera NIFI KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera NIFI in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.039Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0c4b1a1e-9e35-42df-ba6a-f827e7f0d6d1"
---

Component key: `Cloudera NIFI`. Inventory type: Services.

## NIFI - CPU {#nifi-cpu}

Category identifier: `NIFI_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `NIFI_NODE_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Nifi node role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `NIFI_NODE_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Nifi node role instance on this host. (KPI group: CPU recommendation: Recommended) |

## NIFI - Disk I/O {#nifi-disk-i-o}

Category identifier: `NIFI_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `NIFI_NODE_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `NIFI_NODE_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi amount threads active | `NIFI_NODE_NIFI_AMOUNT_THREADS_ACTIVE` | threads | Nifi amount threads active of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi content repo free space bytes | `NIFI_NODE_NIFI_CONTENT_REPO_FREE_SPACE_BYTES` | Bytes | Nifi content repo free space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi content repo total space bytes | `NIFI_NODE_NIFI_CONTENT_REPO_TOTAL_SPACE_BYTES` | Bytes | Nifi content repo total space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi content repo used space bytes | `NIFI_NODE_NIFI_CONTENT_REPO_USED_SPACE_BYTES` | Bytes | Nifi content repo used space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi flow file repo free space bytes | `NIFI_NODE_NIFI_FLOW_FILE_REPO_FREE_SPACE_BYTES` | Bytes | Nifi flow file repo free space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi flow file repo total space bytes | `NIFI_NODE_NIFI_FLOW_FILE_REPO_TOTAL_SPACE_BYTES` | Bytes | Nifi flow file repo total space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi flow file repo used space bytes | `NIFI_NODE_NIFI_FLOW_FILE_REPO_USED_SPACE_BYTES` | Bytes | Nifi flow file repo used space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi jvm daemon thread count | `NIFI_NODE_NIFI_JVM_DAEMON_THREAD_COUNT` | threads | Nifi jvm daemon thread count of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi jvm thread count | `NIFI_NODE_NIFI_JVM_THREAD_COUNT` | threads | Nifi jvm thread count of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi percent used bytes | `NIFI_NODE_NIFI_PERCENT_USED_BYTES` | percentage | Nifi percent used bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi provenance repo free space bytes | `NIFI_NODE_NIFI_PROVENANCE_REPO_FREE_SPACE_BYTES` | Bytes | Nifi provenance repo free space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi provenance repo total space bytes | `NIFI_NODE_NIFI_PROVENANCE_REPO_TOTAL_SPACE_BYTES` | Bytes | Nifi provenance repo total space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi provenance repo used space bytes | `NIFI_NODE_NIFI_PROVENANCE_REPO_USED_SPACE_BYTES` | Bytes | Nifi provenance repo used space bytes of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi time to bytes backpressure prediction | `NIFI_NODE_NIFI_TIME_TO_BYTES_BACKPRESSURE_PREDICTION` | ms | Nifi time to bytes backpressure prediction of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi total bytes read | `NIFI_NODE_NIFI_TOTAL_BYTES_READ` | Bytes | Nifi total bytes read of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi total bytes received | `NIFI_NODE_NIFI_TOTAL_BYTES_RECEIVED` | Bytes | Nifi total bytes received of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi total bytes sent | `NIFI_NODE_NIFI_TOTAL_BYTES_SENT` | Bytes | Nifi total bytes sent of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Nifi total bytes written | `NIFI_NODE_NIFI_TOTAL_BYTES_WRITTEN` | Bytes | Nifi total bytes written of the Nifi node role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## NIFI - File Descriptors {#nifi-file-descriptors}

Category identifier: `NIFI_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `NIFI_NODE_FD_OPEN` | fds | Open File Descriptors of the Nifi node role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `NIFI_NODE_FD_MAX` | fds | Max File Descriptors of the Nifi node role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## NIFI - Health &amp; Availability {#nifi-health-availability}

Category identifier: `NIFI_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `NIFI_NODE_ROLE_STATE` | State/Status | Role State of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `NIFI_NODE_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `NIFI_NODE_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `NIFI_NODE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `NIFI_NODE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `NIFI_NODE_UPTIME` | seconds | Uptime of the Nifi node role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `NIFI_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the NIFI service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `NIFI_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the NIFI service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## NIFI - Log Directory Storage {#nifi-log-directory-storage}

Category identifier: `NIFI_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `NIFI_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `NIFI_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `NIFI_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## NIFI - Memory {#nifi-memory}

Category identifier: `NIFI_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `NIFI_NODE_MEM_RSS` | Bytes | Memory RSS of the Nifi node role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `NIFI_NODE_MEM_VIRTUAL` | Bytes | Memory Virtual of the Nifi node role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `NIFI_NODE_MEM_SWAP` | Bytes | Memory Swap of the Nifi node role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Nifi jvm heap usage | `NIFI_NODE_NIFI_JVM_HEAP_USAGE` | percentage | Nifi jvm heap usage of the Nifi node role instance on this host. (KPI group: Memory recommendation: Optional) |
| Nifi jvm heap used | `NIFI_NODE_NIFI_JVM_HEAP_USED` | Bytes | Nifi jvm heap used of the Nifi node role instance on this host. (KPI group: Memory recommendation: Optional) |

## NIFI - Service Specific {#nifi-service-specific}

Category identifier: `NIFI_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Nifi amount items queued | `NIFI_NODE_NIFI_AMOUNT_ITEMS_QUEUED` | FlowFiles | Nifi amount items queued of the Nifi node role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Nifi jvm file descriptor usage | `NIFI_NODE_NIFI_JVM_FILE_DESCRIPTOR_USAGE` | percentage | Nifi jvm file descriptor usage of the Nifi node role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Nifi size content queued total | `NIFI_NODE_NIFI_SIZE_CONTENT_QUEUED_TOTAL` | Bytes | Nifi size content queued total of the Nifi node role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## NIFI - Storage &amp; Data {#nifi-storage-data}

Category identifier: `NIFI_STORAGE_DATA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Nifi amount flowfiles receive | `NIFI_NODE_NIFI_AMOUNT_FLOWFILES_RECEIVE` | FlowFiles | Nifi amount flowfiles receive of the Nifi node role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Nifi amount flowfiles sent | `NIFI_NODE_NIFI_AMOUNT_FLOWFILES_SENT` | FlowFiles | Nifi amount flowfiles sent of the Nifi node role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |

## NIFI - Workload &amp; Operations {#nifi-workload-operations}

Category identifier: `NIFI_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Nifi percent used count | `NIFI_NODE_NIFI_PERCENT_USED_COUNT` | percentage | Nifi percent used count of the Nifi node role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Nifi time to count backpressure prediction | `NIFI_NODE_NIFI_TIME_TO_COUNT_BACKPRESSURE_PREDICTION` | ms | Nifi time to count backpressure prediction of the Nifi node role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
