---
title: "Cloudera ATLAS KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera ATLAS in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.891Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "87bb696b-27e4-444d-b25a-9433552d377e"
---

Component key: `Cloudera ATLAS`. Inventory type: Services.

## ATLAS - CPU {#atlas-cpu}

Category identifier: `ATLAS_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `ATLAS_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Atlas server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `ATLAS_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Atlas server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## ATLAS - Disk I/O {#atlas-disk-i-o}

Category identifier: `ATLAS_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `ATLAS_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Atlas server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `ATLAS_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Atlas server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## ATLAS - File Descriptors {#atlas-file-descriptors}

Category identifier: `ATLAS_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `ATLAS_SERVER_FD_OPEN` | fds | Open File Descriptors of the Atlas server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `ATLAS_SERVER_FD_MAX` | fds | Max File Descriptors of the Atlas server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## ATLAS - Health &amp; Availability {#atlas-health-availability}

Category identifier: `ATLAS_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `ATLAS_SERVER_ROLE_STATE` | State/Status | Role State of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `ATLAS_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `ATLAS_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `ATLAS_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `ATLAS_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `ATLAS_SERVER_UPTIME` | seconds | Uptime of the Atlas server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `ATLAS_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the ATLAS service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `ATLAS_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the ATLAS service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## ATLAS - Log Directory Storage {#atlas-log-directory-storage}

Category identifier: `ATLAS_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `ATLAS_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `ATLAS_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `ATLAS_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## ATLAS - Memory {#atlas-memory}

Category identifier: `ATLAS_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `ATLAS_SERVER_MEM_RSS` | Bytes | Memory RSS of the Atlas server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `ATLAS_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `ATLAS_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Atlas server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Atlas server memory heap committed | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_HEAP_COMMITTED` | Bytes | Atlas server memory heap committed of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Atlas server memory heap init | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_HEAP_INIT` | Bytes | Atlas server memory heap init of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Atlas server memory heap used | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_HEAP_USED` | Bytes | Atlas server memory heap used of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Atlas server memory non heap committed | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_NON_HEAP_COMMITTED` | Bytes | Atlas server memory non heap committed of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Atlas server memory non heap init | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_NON_HEAP_INIT` | Bytes | Atlas server memory non heap init of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Atlas server memory non heap used | `ATLAS_SERVER_ATLAS_SERVER_MEMORY_NON_HEAP_USED` | Bytes | Atlas server memory non heap used of the Atlas server role instance on this host. (KPI group: Memory recommendation: Optional) |

## ATLAS - Service Specific {#atlas-service-specific}

Category identifier: `ATLAS_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Atlas server active time stamp | `ATLAS_SERVER_ATLAS_SERVER_ACTIVE_TIME_STAMP` | timestamp | Atlas server active time stamp of the Atlas server role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## ATLAS - Workload &amp; Operations {#atlas-workload-operations}

Category identifier: `ATLAS_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Atlas server current day entity creates rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_DAY_ENTITY_CREATES_RATE` | entity/sec | Atlas server current day entity creates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server current day entity deletes rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_DAY_ENTITY_DELETES_RATE` | entity/sec | Atlas server current day entity deletes rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server current day entity updates rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_DAY_ENTITY_UPDATES_RATE` | entity/sec | Atlas server current day entity updates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server current hour entity creates rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_HOUR_ENTITY_CREATES_RATE` | entity/sec | Atlas server current hour entity creates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server current hour entity deletes rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_HOUR_ENTITY_DELETES_RATE` | entity/sec | Atlas server current hour entity deletes rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server current hour entity updates rate | `ATLAS_SERVER_ATLAS_SERVER_CURRENT_HOUR_ENTITY_UPDATES_RATE` | entity/sec | Atlas server current hour entity updates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous day entity creates rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_DAY_ENTITY_CREATES_RATE` | entity/sec | Atlas server previous day entity creates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous day entity deletes rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_DAY_ENTITY_DELETES_RATE` | entity/sec | Atlas server previous day entity deletes rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous day entity updates rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_DAY_ENTITY_UPDATES_RATE` | entity/sec | Atlas server previous day entity updates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous hour entity creates rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_HOUR_ENTITY_CREATES_RATE` | entity/sec | Atlas server previous hour entity creates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous hour entity deletes rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_HOUR_ENTITY_DELETES_RATE` | entity/sec | Atlas server previous hour entity deletes rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Atlas server previous hour entity updates rate | `ATLAS_SERVER_ATLAS_SERVER_PREVIOUS_HOUR_ENTITY_UPDATES_RATE` | entity/sec | Atlas server previous hour entity updates rate of the Atlas server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
