---
title: "Cloudera OZONE KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera OZONE in the HEAL component inventory."
reading_time: 13
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.951Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f5a58e31-ea6c-46f6-96a5-4accea1ca48c"
---

Component key: `Cloudera OZONE`. Inventory type: Services.

## OZONE - CPU {#ozone-cpu}

Category identifier: `OZONE_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `OZONE_HTTPFS_GATEWAY_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Httpfs gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_HTTPFS_GATEWAY_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Httpfs gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_DATANODE_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ozone datanode role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_DATANODE_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ozone datanode role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_MANAGER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ozone manager role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_MANAGER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ozone manager role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_PROMETHEUS_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ozone prometheus role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_PROMETHEUS_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ozone prometheus role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_RECON_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ozone recon role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_RECON_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ozone recon role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_S3_GATEWAY_CPU_USER_RATE` | seconds/sec | CPU User Rate of the S3 gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_S3_GATEWAY_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the S3 gateway role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `OZONE_STORAGE_CONTAINER_MANAGER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Storage container manager role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `OZONE_STORAGE_CONTAINER_MANAGER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Storage container manager role instance on this host. (KPI group: CPU recommendation: Recommended) |

## OZONE - Disk I/O {#ozone-disk-i-o}

Category identifier: `OZONE_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `OZONE_HTTPFS_GATEWAY_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Httpfs gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_HTTPFS_GATEWAY_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Httpfs gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_DATANODE_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ozone datanode role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_DATANODE_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ozone datanode role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_MANAGER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ozone manager role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_MANAGER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ozone manager role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_PROMETHEUS_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ozone prometheus role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_PROMETHEUS_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ozone prometheus role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_RECON_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ozone recon role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_RECON_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ozone recon role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_S3_GATEWAY_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the S3 gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_S3_GATEWAY_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the S3 gateway role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `OZONE_STORAGE_CONTAINER_MANAGER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Storage container manager role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `OZONE_STORAGE_CONTAINER_MANAGER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Storage container manager role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## OZONE - File Descriptors {#ozone-file-descriptors}

Category identifier: `OZONE_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `OZONE_HTTPFS_GATEWAY_FD_OPEN` | fds | Open File Descriptors of the Httpfs gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_HTTPFS_GATEWAY_FD_MAX` | fds | Max File Descriptors of the Httpfs gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_DATANODE_FD_OPEN` | fds | Open File Descriptors of the Ozone datanode role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_DATANODE_FD_MAX` | fds | Max File Descriptors of the Ozone datanode role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_MANAGER_FD_OPEN` | fds | Open File Descriptors of the Ozone manager role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_MANAGER_FD_MAX` | fds | Max File Descriptors of the Ozone manager role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_PROMETHEUS_FD_OPEN` | fds | Open File Descriptors of the Ozone prometheus role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_PROMETHEUS_FD_MAX` | fds | Max File Descriptors of the Ozone prometheus role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_RECON_FD_OPEN` | fds | Open File Descriptors of the Ozone recon role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_RECON_FD_MAX` | fds | Max File Descriptors of the Ozone recon role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_S3_GATEWAY_FD_OPEN` | fds | Open File Descriptors of the S3 gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_S3_GATEWAY_FD_MAX` | fds | Max File Descriptors of the S3 gateway role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `OZONE_STORAGE_CONTAINER_MANAGER_FD_OPEN` | fds | Open File Descriptors of the Storage container manager role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `OZONE_STORAGE_CONTAINER_MANAGER_FD_MAX` | fds | Max File Descriptors of the Storage container manager role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## OZONE - Health &amp; Availability {#ozone-health-availability}

Category identifier: `OZONE_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `OZONE_HTTPFS_GATEWAY_ROLE_STATE` | State/Status | Role State of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_HTTPFS_GATEWAY_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_HTTPFS_GATEWAY_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_HTTPFS_GATEWAY_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_HTTPFS_GATEWAY_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_HTTPFS_GATEWAY_UPTIME` | seconds | Uptime of the Httpfs gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_DATANODE_ROLE_STATE` | State/Status | Role State of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_DATANODE_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_DATANODE_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_DATANODE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_DATANODE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_DATANODE_UPTIME` | seconds | Uptime of the Ozone datanode role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_MANAGER_ROLE_STATE` | State/Status | Role State of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_MANAGER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_MANAGER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_MANAGER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_MANAGER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_MANAGER_UPTIME` | seconds | Uptime of the Ozone manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_PROMETHEUS_ROLE_STATE` | State/Status | Role State of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_PROMETHEUS_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_PROMETHEUS_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_PROMETHEUS_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_PROMETHEUS_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_PROMETHEUS_UPTIME` | seconds | Uptime of the Ozone prometheus role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_RECON_ROLE_STATE` | State/Status | Role State of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_RECON_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_RECON_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_RECON_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_RECON_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_RECON_UPTIME` | seconds | Uptime of the Ozone recon role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_S3_GATEWAY_ROLE_STATE` | State/Status | Role State of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_S3_GATEWAY_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_S3_GATEWAY_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_S3_GATEWAY_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_S3_GATEWAY_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_S3_GATEWAY_UPTIME` | seconds | Uptime of the S3 gateway role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `OZONE_STORAGE_CONTAINER_MANAGER_ROLE_STATE` | State/Status | Role State of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `OZONE_STORAGE_CONTAINER_MANAGER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `OZONE_STORAGE_CONTAINER_MANAGER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OZONE_STORAGE_CONTAINER_MANAGER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OZONE_STORAGE_CONTAINER_MANAGER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `OZONE_STORAGE_CONTAINER_MANAGER_UPTIME` | seconds | Uptime of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Ozone scm num current healthy pipeline | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_NUM_CURRENT_HEALTHY_PIPELINE` | pipelines | Ozone scm num current healthy pipeline of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ozone scm pipelines creation failed | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_CREATION_FAILED` | pipelines | Ozone scm pipelines creation failed of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ozone scm pipelines destroy failed | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_DESTROY_FAILED` | pipelines | Ozone scm pipelines destroy failed of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Ozone scm pipelines report process failed | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_REPORT_PROCESS_FAI` | pipelines | Ozone scm pipelines report process failed of the Storage container manager role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Service Health Bad Rate | `OZONE_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the OZONE service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `OZONE_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the OZONE service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## OZONE - Log Directory Storage {#ozone-log-directory-storage}

Category identifier: `OZONE_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `OZONE_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `OZONE_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `OZONE_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## OZONE - Memory {#ozone-memory}

Category identifier: `OZONE_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `OZONE_HTTPFS_GATEWAY_MEM_RSS` | Bytes | Memory RSS of the Httpfs gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_HTTPFS_GATEWAY_MEM_VIRTUAL` | Bytes | Memory Virtual of the Httpfs gateway role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_HTTPFS_GATEWAY_MEM_SWAP` | Bytes | Memory Swap of the Httpfs gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_DATANODE_MEM_RSS` | Bytes | Memory RSS of the Ozone datanode role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_DATANODE_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ozone datanode role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_DATANODE_MEM_SWAP` | Bytes | Memory Swap of the Ozone datanode role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_MANAGER_MEM_RSS` | Bytes | Memory RSS of the Ozone manager role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_MANAGER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ozone manager role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_MANAGER_MEM_SWAP` | Bytes | Memory Swap of the Ozone manager role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_PROMETHEUS_MEM_RSS` | Bytes | Memory RSS of the Ozone prometheus role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_PROMETHEUS_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ozone prometheus role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_PROMETHEUS_MEM_SWAP` | Bytes | Memory Swap of the Ozone prometheus role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_RECON_MEM_RSS` | Bytes | Memory RSS of the Ozone recon role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_RECON_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ozone recon role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_RECON_MEM_SWAP` | Bytes | Memory Swap of the Ozone recon role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_S3_GATEWAY_MEM_RSS` | Bytes | Memory RSS of the S3 gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_S3_GATEWAY_MEM_VIRTUAL` | Bytes | Memory Virtual of the S3 gateway role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_S3_GATEWAY_MEM_SWAP` | Bytes | Memory Swap of the S3 gateway role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `OZONE_STORAGE_CONTAINER_MANAGER_MEM_RSS` | Bytes | Memory RSS of the Storage container manager role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `OZONE_STORAGE_CONTAINER_MANAGER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Storage container manager role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `OZONE_STORAGE_CONTAINER_MANAGER_MEM_SWAP` | Bytes | Memory Swap of the Storage container manager role instance on this host. (KPI group: Memory recommendation: Recommended) |

## OZONE - Service Specific {#ozone-service-specific}

Category identifier: `OZONE_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ozone om num buckets | `OZONE_MANAGER_OZONE_OM_NUM_BUCKETS` | buckets | Ozone om num buckets of the Ozone manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone om num keys | `OZONE_MANAGER_OZONE_OM_NUM_KEYS` | keys | Ozone om num keys of the Ozone manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone om num list status | `OZONE_MANAGER_OZONE_OM_NUM_LIST_STATUS` | ops | Ozone om num list status of the Ozone manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone om num s3 buckets | `OZONE_MANAGER_OZONE_OM_NUM_S3_BUCKETS` | buckets | Ozone om num s3 buckets of the Ozone manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone datanodes | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_DATANODES` | nodes | Ozone datanodes of the Storage container manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone scm pipelines created | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_CREATED` | pipelines | Ozone scm pipelines created of the Storage container manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone scm pipelines destroyed | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_DESTROYED` | pipelines | Ozone scm pipelines destroyed of the Storage container manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone scm pipelines report processed | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_PIPELINES_REPORT_PROCESSED` | pipelines | Ozone scm pipelines report processed of the Storage container manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ozone total used | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_TOTAL_USED` | Bytes | Ozone total used of the Storage container manager role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## OZONE - Storage &amp; Data {#ozone-storage-data}

Category identifier: `OZONE_STORAGE_DATA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ozone om num volumes | `OZONE_MANAGER_OZONE_OM_NUM_VOLUMES` | volumes | Ozone om num volumes of the Ozone manager role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Ozone total capacity | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_TOTAL_CAPACITY` | Bytes | Ozone total capacity of the Storage container manager role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |

## OZONE - Workload &amp; Operations {#ozone-workload-operations}

Category identifier: `OZONE_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ozone om call queue length | `OZONE_MANAGER_OZONE_OM_CALL_QUEUE_LENGTH` | ops | Ozone om call queue length of the Ozone manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone om num open connections | `OZONE_MANAGER_OZONE_OM_NUM_OPEN_CONNECTIONS` | connections | Ozone om num open connections of the Ozone manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone om rpc avg processing time | `OZONE_MANAGER_OZONE_OM_RPC_AVG_PROCESSING_TIME` | ms | Ozone om rpc avg processing time of the Ozone manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone scm call queue length | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_CALL_QUEUE_LENGTH` | ops | Ozone scm call queue length of the Storage container manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone scm current cpntainers with one replica reported count | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_CURRENT_CPNTAINERS_WITH_ONE_` | containers | Ozone scm current cpntainers with one replica reported count of the Storage container manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone scm num open connections | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_NUM_OPEN_CONNECTIONS` | ops | Ozone scm num open connections of the Storage container manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ozone scm rpc avg processing time | `OZONE_STORAGE_CONTAINER_MANAGER_OZONE_SCM_RPC_AVG_PROCESSING_TIME` | ms | Ozone scm rpc avg processing time of the Storage container manager role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
