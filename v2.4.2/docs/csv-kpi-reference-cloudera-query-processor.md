---
title: "Cloudera QUERY PROCESSOR KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera QUERY_PROCESSOR in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.765Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d3432bec-22e2-4c84-9cee-0fe45276c939"
---

Component key: `Cloudera QUERY_PROCESSOR`. Inventory type: Services.

## QUERY\_PROCESSOR - CPU {#query-processor-cpu}

Category identifier: `QUERY_PROCESSOR_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `QP_QUERY_PROCESSOR_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Query processor role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `QP_QUERY_PROCESSOR_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Query processor role instance on this host. (KPI group: CPU recommendation: Recommended) |

## QUERY\_PROCESSOR - Disk I/O {#query-processor-disk-i-o}

Category identifier: `QUERY_PROCESSOR_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `QP_QUERY_PROCESSOR_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Query processor role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `QP_QUERY_PROCESSOR_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Query processor role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## QUERY\_PROCESSOR - File Descriptors {#query-processor-file-descriptors}

Category identifier: `QUERY_PROCESSOR_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `QP_QUERY_PROCESSOR_FD_OPEN` | fds | Open File Descriptors of the Query processor role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `QP_QUERY_PROCESSOR_FD_MAX` | fds | Max File Descriptors of the Query processor role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## QUERY\_PROCESSOR - Health &amp; Availability {#query-processor-health-availability}

Category identifier: `QUERY_PROCESSOR_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `QP_QUERY_PROCESSOR_ROLE_STATE` | State/Status | Role State of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `QP_QUERY_PROCESSOR_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `QP_QUERY_PROCESSOR_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `QP_QUERY_PROCESSOR_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `QP_QUERY_PROCESSOR_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `QP_QUERY_PROCESSOR_UPTIME` | seconds | Uptime of the Query processor role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `QP_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the QUERY PROCESSOR service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `QP_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the QUERY PROCESSOR service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## QUERY\_PROCESSOR - Log Directory Storage {#query-processor-log-directory-storage}

Category identifier: `QUERY_PROCESSOR_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `QP_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `QP_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `QP_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## QUERY\_PROCESSOR - Memory {#query-processor-memory}

Category identifier: `QUERY_PROCESSOR_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `QP_QUERY_PROCESSOR_MEM_RSS` | Bytes | Memory RSS of the Query processor role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `QP_QUERY_PROCESSOR_MEM_VIRTUAL` | Bytes | Memory Virtual of the Query processor role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `QP_QUERY_PROCESSOR_MEM_SWAP` | Bytes | Memory Swap of the Query processor role instance on this host. (KPI group: Memory recommendation: Recommended) |
