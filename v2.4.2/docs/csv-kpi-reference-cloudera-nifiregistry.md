---
title: "Cloudera NIFIREGISTRY KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera NIFIREGISTRY in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.714Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fbaaa185-db30-451c-888e-b3345ae774a2"
---

Component key: `Cloudera NIFIREGISTRY`. Inventory type: Services.

## NIFIREGISTRY - CPU {#nifiregistry-cpu}

Category identifier: `NIFIREGISTRY_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `NIFIREG_NIFI_REGISTRY_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Nifi registry server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `NIFIREG_NIFI_REGISTRY_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Nifi registry server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## NIFIREGISTRY - Disk I/O {#nifiregistry-disk-i-o}

Category identifier: `NIFIREGISTRY_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `NIFIREG_NIFI_REGISTRY_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Nifi registry server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `NIFIREG_NIFI_REGISTRY_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Nifi registry server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## NIFIREGISTRY - File Descriptors {#nifiregistry-file-descriptors}

Category identifier: `NIFIREGISTRY_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `NIFIREG_NIFI_REGISTRY_SERVER_FD_OPEN` | fds | Open File Descriptors of the Nifi registry server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `NIFIREG_NIFI_REGISTRY_SERVER_FD_MAX` | fds | Max File Descriptors of the Nifi registry server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## NIFIREGISTRY - Health &amp; Availability {#nifiregistry-health-availability}

Category identifier: `NIFIREGISTRY_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `NIFIREG_NIFI_REGISTRY_SERVER_ROLE_STATE` | State/Status | Role State of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `NIFIREG_NIFI_REGISTRY_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `NIFIREG_NIFI_REGISTRY_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `NIFIREG_NIFI_REGISTRY_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `NIFIREG_NIFI_REGISTRY_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `NIFIREG_NIFI_REGISTRY_SERVER_UPTIME` | seconds | Uptime of the Nifi registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `NIFIREG_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the NIFIREGISTRY service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `NIFIREG_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the NIFIREGISTRY service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## NIFIREGISTRY - Log Directory Storage {#nifiregistry-log-directory-storage}

Category identifier: `NIFIREGISTRY_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `NIFIREG_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `NIFIREG_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `NIFIREG_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## NIFIREGISTRY - Memory {#nifiregistry-memory}

Category identifier: `NIFIREGISTRY_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `NIFIREG_NIFI_REGISTRY_SERVER_MEM_RSS` | Bytes | Memory RSS of the Nifi registry server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `NIFIREG_NIFI_REGISTRY_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Nifi registry server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `NIFIREG_NIFI_REGISTRY_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Nifi registry server role instance on this host. (KPI group: Memory recommendation: Recommended) |
