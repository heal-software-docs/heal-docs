---
title: "Cloudera KNOX KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera KNOX in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.609Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0bcea5f5-9921-41f1-83a9-5c86b48c4921"
---

Component key: `Cloudera KNOX`. Inventory type: Services.

## KNOX - CPU {#knox-cpu}

Category identifier: `KNOX_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `KNOX_GATEWAY_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Knox gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `KNOX_GATEWAY_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Knox gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |

## KNOX - Disk I/O {#knox-disk-i-o}

Category identifier: `KNOX_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `KNOX_GATEWAY_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Knox gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `KNOX_GATEWAY_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Knox gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## KNOX - File Descriptors {#knox-file-descriptors}

Category identifier: `KNOX_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `KNOX_GATEWAY_FD_OPEN` | fds | Open File Descriptors of the Knox gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `KNOX_GATEWAY_FD_MAX` | fds | Max File Descriptors of the Knox gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## KNOX - Health &amp; Availability {#knox-health-availability}

Category identifier: `KNOX_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `KNOX_GATEWAY_ROLE_STATE` | State/Status | Role State of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `KNOX_GATEWAY_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `KNOX_GATEWAY_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `KNOX_GATEWAY_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `KNOX_GATEWAY_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `KNOX_GATEWAY_UPTIME` | seconds | Uptime of the Knox gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `KNOX_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the KNOX service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `KNOX_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the KNOX service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## KNOX - Log Directory Storage {#knox-log-directory-storage}

Category identifier: `KNOX_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `KNOX_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `KNOX_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `KNOX_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## KNOX - Memory {#knox-memory}

Category identifier: `KNOX_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `KNOX_GATEWAY_MEM_RSS` | Bytes | Memory RSS of the Knox gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `KNOX_GATEWAY_MEM_VIRTUAL` | Bytes | Memory Virtual of the Knox gateway role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `KNOX_GATEWAY_MEM_SWAP` | Bytes | Memory Swap of the Knox gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
