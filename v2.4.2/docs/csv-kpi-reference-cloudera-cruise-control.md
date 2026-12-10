---
title: "Cloudera CRUISE CONTROL KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera CRUISE_CONTROL in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.960Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f37cb4c9-abd4-490e-8a23-1c0d4244fe1f"
---

Component key: `Cloudera CRUISE_CONTROL`. Inventory type: Services.

## CRUISE\_CONTROL - CPU {#cruise-control-cpu}

Category identifier: `CRUISE_CONTROL_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `CC_CRUISE_CONTROL_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Cruise control server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `CC_CRUISE_CONTROL_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Cruise control server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## CRUISE\_CONTROL - Disk I/O {#cruise-control-disk-i-o}

Category identifier: `CRUISE_CONTROL_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `CC_CRUISE_CONTROL_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Cruise control server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `CC_CRUISE_CONTROL_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Cruise control server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## CRUISE\_CONTROL - File Descriptors {#cruise-control-file-descriptors}

Category identifier: `CRUISE_CONTROL_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `CC_CRUISE_CONTROL_SERVER_FD_OPEN` | fds | Open File Descriptors of the Cruise control server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `CC_CRUISE_CONTROL_SERVER_FD_MAX` | fds | Max File Descriptors of the Cruise control server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## CRUISE\_CONTROL - Health &amp; Availability {#cruise-control-health-availability}

Category identifier: `CRUISE_CONTROL_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `CC_CRUISE_CONTROL_SERVER_ROLE_STATE` | State/Status | Role State of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `CC_CRUISE_CONTROL_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `CC_CRUISE_CONTROL_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `CC_CRUISE_CONTROL_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `CC_CRUISE_CONTROL_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `CC_CRUISE_CONTROL_SERVER_UPTIME` | seconds | Uptime of the Cruise control server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `CC_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the CRUISE CONTROL service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `CC_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the CRUISE CONTROL service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## CRUISE\_CONTROL - Log Directory Storage {#cruise-control-log-directory-storage}

Category identifier: `CRUISE_CONTROL_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `CC_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `CC_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `CC_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## CRUISE\_CONTROL - Memory {#cruise-control-memory}

Category identifier: `CRUISE_CONTROL_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `CC_CRUISE_CONTROL_SERVER_MEM_RSS` | Bytes | Memory RSS of the Cruise control server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `CC_CRUISE_CONTROL_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Cruise control server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `CC_CRUISE_CONTROL_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Cruise control server role instance on this host. (KPI group: Memory recommendation: Recommended) |
