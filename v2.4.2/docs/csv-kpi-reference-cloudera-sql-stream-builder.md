---
title: "Cloudera SQL STREAM BUILDER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera SQL_STREAM_BUILDER in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.662Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4869cbc0-6c23-40f5-9ca8-41e892c6b796"
---

Component key: `Cloudera SQL_STREAM_BUILDER`. Inventory type: Services.

## SQL\_STREAM\_BUILDER - CPU {#sql-stream-builder-cpu}

Category identifier: `SQL_STREAM_BUILDER_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SSB_MATERIALIZED_VIEW_ENGINE_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Materialized view engine role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SSB_MATERIALIZED_VIEW_ENGINE_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Materialized view engine role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `SSB_STREAMING_SQL_ENGINE_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Streaming sql engine role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SSB_STREAMING_SQL_ENGINE_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Streaming sql engine role instance on this host. (KPI group: CPU recommendation: Recommended) |

## SQL\_STREAM\_BUILDER - Disk I/O {#sql-stream-builder-disk-i-o}

Category identifier: `SQL_STREAM_BUILDER_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SSB_MATERIALIZED_VIEW_ENGINE_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Materialized view engine role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SSB_MATERIALIZED_VIEW_ENGINE_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Materialized view engine role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `SSB_STREAMING_SQL_ENGINE_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Streaming sql engine role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SSB_STREAMING_SQL_ENGINE_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Streaming sql engine role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## SQL\_STREAM\_BUILDER - File Descriptors {#sql-stream-builder-file-descriptors}

Category identifier: `SQL_STREAM_BUILDER_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SSB_MATERIALIZED_VIEW_ENGINE_FD_OPEN` | fds | Open File Descriptors of the Materialized view engine role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SSB_MATERIALIZED_VIEW_ENGINE_FD_MAX` | fds | Max File Descriptors of the Materialized view engine role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `SSB_STREAMING_SQL_ENGINE_FD_OPEN` | fds | Open File Descriptors of the Streaming sql engine role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SSB_STREAMING_SQL_ENGINE_FD_MAX` | fds | Max File Descriptors of the Streaming sql engine role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## SQL\_STREAM\_BUILDER - Health &amp; Availability {#sql-stream-builder-health-availability}

Category identifier: `SQL_STREAM_BUILDER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SSB_MATERIALIZED_VIEW_ENGINE_ROLE_STATE` | State/Status | Role State of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SSB_MATERIALIZED_VIEW_ENGINE_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SSB_MATERIALIZED_VIEW_ENGINE_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SSB_MATERIALIZED_VIEW_ENGINE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SSB_MATERIALIZED_VIEW_ENGINE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SSB_MATERIALIZED_VIEW_ENGINE_UPTIME` | seconds | Uptime of the Materialized view engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `SSB_STREAMING_SQL_ENGINE_ROLE_STATE` | State/Status | Role State of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SSB_STREAMING_SQL_ENGINE_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SSB_STREAMING_SQL_ENGINE_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SSB_STREAMING_SQL_ENGINE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SSB_STREAMING_SQL_ENGINE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SSB_STREAMING_SQL_ENGINE_UPTIME` | seconds | Uptime of the Streaming sql engine role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `SSB_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the SQL STREAM BUILDER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SSB_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the SQL STREAM BUILDER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## SQL\_STREAM\_BUILDER - Log Directory Storage {#sql-stream-builder-log-directory-storage}

Category identifier: `SQL_STREAM_BUILDER_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SSB_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `SSB_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `SSB_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## SQL\_STREAM\_BUILDER - Memory {#sql-stream-builder-memory}

Category identifier: `SQL_STREAM_BUILDER_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SSB_MATERIALIZED_VIEW_ENGINE_MEM_RSS` | Bytes | Memory RSS of the Materialized view engine role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SSB_MATERIALIZED_VIEW_ENGINE_MEM_VIRTUAL` | Bytes | Memory Virtual of the Materialized view engine role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SSB_MATERIALIZED_VIEW_ENGINE_MEM_SWAP` | Bytes | Memory Swap of the Materialized view engine role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `SSB_STREAMING_SQL_ENGINE_MEM_RSS` | Bytes | Memory RSS of the Streaming sql engine role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SSB_STREAMING_SQL_ENGINE_MEM_VIRTUAL` | Bytes | Memory Virtual of the Streaming sql engine role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SSB_STREAMING_SQL_ENGINE_MEM_SWAP` | Bytes | Memory Swap of the Streaming sql engine role instance on this host. (KPI group: Memory recommendation: Recommended) |
