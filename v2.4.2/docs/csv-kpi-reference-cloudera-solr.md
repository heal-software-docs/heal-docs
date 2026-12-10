---
title: "Cloudera SOLR KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera SOLR in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.940Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bffa1f4e-03cf-48a3-9845-50d68a8ccc2c"
---

Component key: `Cloudera SOLR`. Inventory type: Services.

## SOLR - CPU {#solr-cpu}

Category identifier: `SOLR_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `SOLR_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Solr server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `SOLR_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Solr server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## SOLR - Disk I/O {#solr-disk-i-o}

Category identifier: `SOLR_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `SOLR_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Solr server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `SOLR_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Solr server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## SOLR - File Descriptors {#solr-file-descriptors}

Category identifier: `SOLR_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `SOLR_SERVER_FD_OPEN` | fds | Open File Descriptors of the Solr server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `SOLR_SERVER_FD_MAX` | fds | Max File Descriptors of the Solr server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## SOLR - Health &amp; Availability {#solr-health-availability}

Category identifier: `SOLR_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SOLR_SERVER_ROLE_STATE` | State/Status | Role State of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `SOLR_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `SOLR_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SOLR_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SOLR_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `SOLR_SERVER_UPTIME` | seconds | Uptime of the Solr server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `SOLR_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the SOLR service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SOLR_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the SOLR service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## SOLR - Log Directory Storage {#solr-log-directory-storage}

Category identifier: `SOLR_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `SOLR_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `SOLR_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `SOLR_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## SOLR - Memory {#solr-memory}

Category identifier: `SOLR_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `SOLR_SERVER_MEM_RSS` | Bytes | Memory RSS of the Solr server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `SOLR_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `SOLR_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Solr server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Jvm direct memory buffers | `SOLR_SERVER_JVM_DIRECT_MEMORY_BUFFERS` | buffers | Jvm direct memory buffers of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm direct memory capacity | `SOLR_SERVER_JVM_DIRECT_MEMORY_CAPACITY` | Bytes | Jvm direct memory capacity of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm direct memory used | `SOLR_SERVER_JVM_DIRECT_MEMORY_USED` | Bytes | Jvm direct memory used of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm heap committed mb | `SOLR_SERVER_JVM_HEAP_COMMITTED_MB` | megabytes | Jvm heap committed mb of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm heap used mb | `SOLR_SERVER_JVM_HEAP_USED_MB` | megabytes | Jvm heap used mb of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm max memory mb | `SOLR_SERVER_JVM_MAX_MEMORY_MB` | megabytes | Jvm max memory mb of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap committed mb | `SOLR_SERVER_JVM_NON_HEAP_COMMITTED_MB` | megabytes | Jvm non heap committed mb of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Jvm non heap used mb | `SOLR_SERVER_JVM_NON_HEAP_USED_MB` | megabytes | Jvm non heap used mb of the Solr server role instance on this host. (KPI group: Memory recommendation: Optional) |

## SOLR - Service Specific {#solr-service-specific}

Category identifier: `SOLR_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Solr active cores | `SOLR_SERVER_SOLR_ACTIVE_CORES` | cores | Solr active cores of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Solr all cores | `SOLR_SERVER_SOLR_ALL_CORES` | cores | Solr all cores of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Solr core status collection duration | `SOLR_SERVER_SOLR_CORE_STATUS_COLLECTION_DURATION` | ms | Solr core status collection duration of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Solr core status collection status | `SOLR_SERVER_SOLR_CORE_STATUS_COLLECTION_STATUS` | solr core status collection status | Solr core status collection status of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Solr recovering cores | `SOLR_SERVER_SOLR_RECOVERING_CORES` | cores | Solr recovering cores of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Web metrics collection duration | `SOLR_SERVER_WEB_METRICS_COLLECTION_DURATION` | ms | Web metrics collection duration of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Web metrics collection status | `SOLR_SERVER_WEB_METRICS_COLLECTION_STATUS` | web metric collection status | Web metrics collection status of the Solr server role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## SOLR - Workload &amp; Operations {#solr-workload-operations}

Category identifier: `SOLR_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Jvm gc rate | `SOLR_SERVER_JVM_GC_RATE` | garbage collections/sec | Jvm gc rate of the Solr server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Jvm gc time ms rate | `SOLR_SERVER_JVM_GC_TIME_MS_RATE` | ms/sec | Jvm gc time ms rate of the Solr server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
