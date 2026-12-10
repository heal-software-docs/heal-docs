---
title: "Cloudera ICEBERG REPLICATION KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera ICEBERG_REPLICATION in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.936Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "174f6cca-912a-4d53-a5a4-c850721ff14e"
---

Component key: `Cloudera ICEBERG_REPLICATION`. Inventory type: Services.

## ICEBERG\_REPLICATION - CPU {#iceberg-replication-cpu}

Category identifier: `ICEBERG_REPLICATION_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `ICEBERG_REPLICATION_ADMINSERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Iceberg replication adminserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `ICEBERG_REPLICATION_ADMINSERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Iceberg replication adminserver role instance on this host. (KPI group: CPU recommendation: Recommended) |

## ICEBERG\_REPLICATION - Disk I/O {#iceberg-replication-disk-i-o}

Category identifier: `ICEBERG_REPLICATION_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `ICEBERG_REPLICATION_ADMINSERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `ICEBERG_REPLICATION_ADMINSERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## ICEBERG\_REPLICATION - File Descriptors {#iceberg-replication-file-descriptors}

Category identifier: `ICEBERG_REPLICATION_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `ICEBERG_REPLICATION_ADMINSERVER_FD_OPEN` | fds | Open File Descriptors of the Iceberg replication adminserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `ICEBERG_REPLICATION_ADMINSERVER_FD_MAX` | fds | Max File Descriptors of the Iceberg replication adminserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## ICEBERG\_REPLICATION - Health &amp; Availability {#iceberg-replication-health-availability}

Category identifier: `ICEBERG_REPLICATION_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `ICEBERG_REPLICATION_ADMINSERVER_ROLE_STATE` | State/Status | Role State of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `ICEBERG_REPLICATION_ADMINSERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `ICEBERG_REPLICATION_ADMINSERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `ICEBERG_REPLICATION_ADMINSERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `ICEBERG_REPLICATION_ADMINSERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `ICEBERG_REPLICATION_ADMINSERVER_UPTIME` | seconds | Uptime of the Iceberg replication adminserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `ICEBERG_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the ICEBERG REPLICATION service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `ICEBERG_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the ICEBERG REPLICATION service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## ICEBERG\_REPLICATION - Log Directory Storage {#iceberg-replication-log-directory-storage}

Category identifier: `ICEBERG_REPLICATION_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `ICEBERG_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `ICEBERG_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `ICEBERG_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## ICEBERG\_REPLICATION - Memory {#iceberg-replication-memory}

Category identifier: `ICEBERG_REPLICATION_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `ICEBERG_REPLICATION_ADMINSERVER_MEM_RSS` | Bytes | Memory RSS of the Iceberg replication adminserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `ICEBERG_REPLICATION_ADMINSERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Iceberg replication adminserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `ICEBERG_REPLICATION_ADMINSERVER_MEM_SWAP` | Bytes | Memory Swap of the Iceberg replication adminserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
