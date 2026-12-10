---
title: "Cloudera STREAMS MESSAGING MANAGER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera STREAMS_MESSAGING_MANAGER in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.052Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6b5ac778-77d3-430c-9c3d-bbb577942817"
---

Component key: `Cloudera STREAMS_MESSAGING_MANAGER`. Inventory type: Services.

## STREAMS\_MESSAGING\_MANAGER - CPU {#streams-messaging-manager-cpu}

Category identifier: `STREAMS_MESSAGING_MANAGER_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Streams messaging manager server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Streams messaging manager server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Streams messaging manager ui role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Streams messaging manager ui role instance on this host. (KPI group: CPU recommendation: Recommended) |

## STREAMS\_MESSAGING\_MANAGER - Disk I/O {#streams-messaging-manager-disk-i-o}

Category identifier: `STREAMS_MESSAGING_MANAGER_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Streams messaging manager server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Streams messaging manager server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Streams messaging manager ui role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Streams messaging manager ui role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## STREAMS\_MESSAGING\_MANAGER - File Descriptors {#streams-messaging-manager-file-descriptors}

Category identifier: `STREAMS_MESSAGING_MANAGER_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_FD_OPEN` | fds | Open File Descriptors of the Streams messaging manager server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_FD_MAX` | fds | Max File Descriptors of the Streams messaging manager server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `SMM_STREAMS_MESSAGING_MANAGER_UI_FD_OPEN` | fds | Open File Descriptors of the Streams messaging manager ui role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SMM_STREAMS_MESSAGING_MANAGER_UI_FD_MAX` | fds | Max File Descriptors of the Streams messaging manager ui role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## STREAMS\_MESSAGING\_MANAGER - Health &amp; Availability {#streams-messaging-manager-health-availability}

Category identifier: `STREAMS_MESSAGING_MANAGER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_ROLE_STATE` | State/Status | Role State of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_UPTIME` | seconds | Uptime of the Streams messaging manager server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `SMM_STREAMS_MESSAGING_MANAGER_UI_ROLE_STATE` | State/Status | Role State of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SMM_STREAMS_MESSAGING_MANAGER_UI_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SMM_STREAMS_MESSAGING_MANAGER_UI_UPTIME` | seconds | Uptime of the Streams messaging manager ui role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `SMM_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the STREAMS MESSAGING MANAGER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SMM_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the STREAMS MESSAGING MANAGER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## STREAMS\_MESSAGING\_MANAGER - Log Directory Storage {#streams-messaging-manager-log-directory-storage}

Category identifier: `STREAMS_MESSAGING_MANAGER_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SMM_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `SMM_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `SMM_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## STREAMS\_MESSAGING\_MANAGER - Memory {#streams-messaging-manager-memory}

Category identifier: `STREAMS_MESSAGING_MANAGER_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_MEM_RSS` | Bytes | Memory RSS of the Streams messaging manager server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Streams messaging manager server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SMM_STREAMS_MESSAGING_MANAGER_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Streams messaging manager server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `SMM_STREAMS_MESSAGING_MANAGER_UI_MEM_RSS` | Bytes | Memory RSS of the Streams messaging manager ui role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SMM_STREAMS_MESSAGING_MANAGER_UI_MEM_VIRTUAL` | Bytes | Memory Virtual of the Streams messaging manager ui role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SMM_STREAMS_MESSAGING_MANAGER_UI_MEM_SWAP` | Bytes | Memory Swap of the Streams messaging manager ui role instance on this host. (KPI group: Memory recommendation: Recommended) |
