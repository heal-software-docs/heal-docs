---
title: "Cloudera QUEUEMANAGER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera QUEUEMANAGER in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.769Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "96da7d5f-8674-4afd-98a3-dc36322afb7c"
---

Component key: `Cloudera QUEUEMANAGER`. Inventory type: Services.

## QUEUEMANAGER - CPU {#queuemanager-cpu}

Category identifier: `QUEUEMANAGER_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `QUEUEMANAGER_STORE_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Queuemanager store role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `QUEUEMANAGER_STORE_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Queuemanager store role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `QUEUEMANAGER_WEBAPP_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Queuemanager webapp role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `QUEUEMANAGER_WEBAPP_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Queuemanager webapp role instance on this host. (KPI group: CPU recommendation: Recommended) |

## QUEUEMANAGER - Disk I/O {#queuemanager-disk-i-o}

Category identifier: `QUEUEMANAGER_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `QUEUEMANAGER_STORE_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Queuemanager store role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `QUEUEMANAGER_STORE_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Queuemanager store role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `QUEUEMANAGER_WEBAPP_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Queuemanager webapp role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `QUEUEMANAGER_WEBAPP_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Queuemanager webapp role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## QUEUEMANAGER - File Descriptors {#queuemanager-file-descriptors}

Category identifier: `QUEUEMANAGER_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `QUEUEMANAGER_STORE_FD_OPEN` | fds | Open File Descriptors of the Queuemanager store role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `QUEUEMANAGER_STORE_FD_MAX` | fds | Max File Descriptors of the Queuemanager store role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `QUEUEMANAGER_WEBAPP_FD_OPEN` | fds | Open File Descriptors of the Queuemanager webapp role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `QUEUEMANAGER_WEBAPP_FD_MAX` | fds | Max File Descriptors of the Queuemanager webapp role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## QUEUEMANAGER - Health &amp; Availability {#queuemanager-health-availability}

Category identifier: `QUEUEMANAGER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `QUEUEMANAGER_STORE_ROLE_STATE` | State/Status | Role State of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `QUEUEMANAGER_STORE_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `QUEUEMANAGER_STORE_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `QUEUEMANAGER_STORE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `QUEUEMANAGER_STORE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `QUEUEMANAGER_STORE_UPTIME` | seconds | Uptime of the Queuemanager store role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `QUEUEMANAGER_WEBAPP_ROLE_STATE` | State/Status | Role State of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `QUEUEMANAGER_WEBAPP_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `QUEUEMANAGER_WEBAPP_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `QUEUEMANAGER_WEBAPP_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `QUEUEMANAGER_WEBAPP_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `QUEUEMANAGER_WEBAPP_UPTIME` | seconds | Uptime of the Queuemanager webapp role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `QUEUEMANAGER_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the QUEUEMANAGER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `QUEUEMANAGER_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the QUEUEMANAGER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## QUEUEMANAGER - Log Directory Storage {#queuemanager-log-directory-storage}

Category identifier: `QUEUEMANAGER_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `QUEUEMANAGER_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `QUEUEMANAGER_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `QUEUEMANAGER_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## QUEUEMANAGER - Memory {#queuemanager-memory}

Category identifier: `QUEUEMANAGER_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `QUEUEMANAGER_STORE_MEM_RSS` | Bytes | Memory RSS of the Queuemanager store role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `QUEUEMANAGER_STORE_MEM_VIRTUAL` | Bytes | Memory Virtual of the Queuemanager store role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `QUEUEMANAGER_STORE_MEM_SWAP` | Bytes | Memory Swap of the Queuemanager store role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `QUEUEMANAGER_WEBAPP_MEM_RSS` | Bytes | Memory RSS of the Queuemanager webapp role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `QUEUEMANAGER_WEBAPP_MEM_VIRTUAL` | Bytes | Memory Virtual of the Queuemanager webapp role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `QUEUEMANAGER_WEBAPP_MEM_SWAP` | Bytes | Memory Swap of the Queuemanager webapp role instance on this host. (KPI group: Memory recommendation: Recommended) |
