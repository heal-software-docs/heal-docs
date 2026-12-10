---
title: "Cloudera SCHEMAREGISTRY KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera SCHEMAREGISTRY in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.081Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fc694fb1-c06d-43b3-82f6-9a6b0227a50c"
---

Component key: `Cloudera SCHEMAREGISTRY`. Inventory type: Services.

## SCHEMAREGISTRY - CPU {#schemaregistry-cpu}

Category identifier: `SCHEMAREGISTRY_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Schema registry server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Schema registry server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## SCHEMAREGISTRY - Disk I/O {#schemaregistry-disk-i-o}

Category identifier: `SCHEMAREGISTRY_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Schema registry server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Schema registry server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## SCHEMAREGISTRY - File Descriptors {#schemaregistry-file-descriptors}

Category identifier: `SCHEMAREGISTRY_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_FD_OPEN` | fds | Open File Descriptors of the Schema registry server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_FD_MAX` | fds | Max File Descriptors of the Schema registry server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## SCHEMAREGISTRY - Health &amp; Availability {#schemaregistry-health-availability}

Category identifier: `SCHEMAREGISTRY_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_ROLE_STATE` | State/Status | Role State of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_UPTIME` | seconds | Uptime of the Schema registry server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `SCHEMAREGISTRY_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the SCHEMAREGISTRY service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SCHEMAREGISTRY_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the SCHEMAREGISTRY service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## SCHEMAREGISTRY - Log Directory Storage {#schemaregistry-log-directory-storage}

Category identifier: `SCHEMAREGISTRY_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SCHEMAREGISTRY_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `SCHEMAREGISTRY_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `SCHEMAREGISTRY_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## SCHEMAREGISTRY - Memory {#schemaregistry-memory}

Category identifier: `SCHEMAREGISTRY_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_MEM_RSS` | Bytes | Memory RSS of the Schema registry server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Schema registry server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SCHEMAREGISTRY_SCHEMA_REGISTRY_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Schema registry server role instance on this host. (KPI group: Memory recommendation: Recommended) |
