---
title: "Cloudera RANGER KMS KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera RANGER_KMS in the HEAL component inventory."
reading_time: 9
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.076Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a3331818-d069-4fb1-8a45-0b989b925fec"
---

Component key: `Cloudera RANGER_KMS`. Inventory type: Services.

## RANGER\_KMS - CPU {#ranger-kms-cpu}

Category identifier: `RANGER_KMS_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `RANGERKMS_RANGER_KMS_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Ranger kms server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `RANGERKMS_RANGER_KMS_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Ranger kms server role instance on this host. (KPI group: CPU recommendation: Recommended) |

## RANGER\_KMS - Disk I/O {#ranger-kms-disk-i-o}

Category identifier: `RANGER_KMS_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `RANGERKMS_RANGER_KMS_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `RANGERKMS_RANGER_KMS_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms active worker thread count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_ACTIVE_WORKER_THREAD_COUNT` | Count | Ranger kms active worker thread count of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms jvm threads blocked | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_THREADS_BLOCKED` | Count | Ranger kms jvm threads blocked of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms jvm threads busy | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_THREADS_BUSY` | Count | Ranger kms jvm threads busy of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms jvm threads remaining | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_THREADS_REMAINING` | Count | Ranger kms jvm threads remaining of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms jvm threads waiting | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_THREADS_WAITING` | Count | Ranger kms jvm threads waiting of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms max worker thread count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_MAX_WORKER_THREAD_COUNT` | Count | Ranger kms max worker thread count of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Ranger kms min worker thread count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_MIN_WORKER_THREAD_COUNT` | Count | Ranger kms min worker thread count of the Ranger kms server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## RANGER\_KMS - File Descriptors {#ranger-kms-file-descriptors}

Category identifier: `RANGER_KMS_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `RANGERKMS_RANGER_KMS_SERVER_FD_OPEN` | fds | Open File Descriptors of the Ranger kms server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `RANGERKMS_RANGER_KMS_SERVER_FD_MAX` | fds | Max File Descriptors of the Ranger kms server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## RANGER\_KMS - Health &amp; Availability {#ranger-kms-health-availability}

Category identifier: `RANGER_KMS_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `RANGERKMS_RANGER_KMS_SERVER_ROLE_STATE` | State/Status | Role State of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `RANGERKMS_RANGER_KMS_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `RANGERKMS_RANGER_KMS_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `RANGERKMS_RANGER_KMS_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `RANGERKMS_RANGER_KMS_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `RANGERKMS_RANGER_KMS_SERVER_UPTIME` | seconds | Uptime of the Ranger kms server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `RANGERKMS_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the RANGER KMS service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `RANGERKMS_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the RANGER KMS service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## RANGER\_KMS - Log Directory Storage {#ranger-kms-log-directory-storage}

Category identifier: `RANGER_KMS_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `RANGERKMS_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `RANGERKMS_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `RANGERKMS_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## RANGER\_KMS - Memory {#ranger-kms-memory}

Category identifier: `RANGER_KMS_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `RANGERKMS_RANGER_KMS_SERVER_MEM_RSS` | Bytes | Memory RSS of the Ranger kms server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `RANGERKMS_RANGER_KMS_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Ranger kms server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `RANGERKMS_RANGER_KMS_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Ranger kms server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Ranger kms jvm max memory | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_MAX_MEMORY` | Bytes | Ranger kms jvm max memory of the Ranger kms server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Ranger kms jvm used memory | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_USED_MEMORY` | Bytes | Ranger kms jvm used memory of the Ranger kms server role instance on this host. (KPI group: Memory recommendation: Optional) |

## RANGER\_KMS - Service Specific {#ranger-kms-service-specific}

Category identifier: `RANGER_KMS_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger kms current key time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_CURRENT_KEY_TIME` | Milliseconds | Ranger kms current key time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms delete key time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_DELETE_KEY_TIME` | Milliseconds | Ranger kms delete key time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms eek decrypt time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_DECRYPT_TIME` | Milliseconds | Ranger kms eek decrypt time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms eek generate time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_GENERATE_TIME` | Milliseconds | Ranger kms eek generate time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms eek reencrypt batch time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_REENCRYPT_BATCH_TIME` | Milliseconds | Ranger kms eek reencrypt batch time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms eek reencrypt time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_REENCRYPT_TIME` | Milliseconds | Ranger kms eek reencrypt time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms garbage collection max time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_GARBAGE_COLLECTION_MAX_TIME` | Milliseconds | Ranger kms garbage collection max time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms garbage collection total time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_GARBAGE_COLLECTION_TOTAL_TIME` | Milliseconds | Ranger kms garbage collection total time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms invalidate cache time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_INVALIDATE_CACHE_TIME` | Milliseconds | Ranger kms invalidate cache time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms jvm host processors available cores | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_JVM_HOST_PROCESSORS_AVAILABLE_C` | Count | Ranger kms jvm host processors available cores of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms key create time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_CREATE_TIME` | Milliseconds | Ranger kms key create time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms key version time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_VERSION_TIME` | Milliseconds | Ranger kms key version time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms key versions time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_VERSIONS_TIME` | Milliseconds | Ranger kms key versions time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms keys elapsed time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEYS_ELAPSED_TIME` | Milliseconds | Ranger kms keys elapsed time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms keys metadata time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEYS_METADATA_TIME` | Milliseconds | Ranger kms keys metadata time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms metadata elapsed time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_METADATA_ELAPSED_TIME` | Milliseconds | Ranger kms metadata elapsed time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms roll new version time | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_ROLL_NEW_VERSION_TIME` | Milliseconds | Ranger kms roll new version time of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Ranger kms system load | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_SYSTEM_LOAD` | float | Ranger kms system load of the Ranger kms server role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## RANGER\_KMS - Workload &amp; Operations {#ranger-kms-workload-operations}

Category identifier: `RANGER_KMS_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ranger kms accept connections | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_ACCEPT_CONNECTIONS` | Count | Ranger kms accept connections of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms active connections | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_ACTIVE_CONNECTIONS` | Count | Ranger kms active connections of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms connection keepalive timeout | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_CONNECTION_KEEPALIVE_TIMEOUT` | Milliseconds | Ranger kms connection keepalive timeout of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms connection timeout | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_CONNECTION_TIMEOUT` | Milliseconds | Ranger kms connection timeout of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms current key count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_CURRENT_KEY_COUNT` | Count | Ranger kms current key count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms delete key count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_DELETE_KEY_COUNT` | Count | Ranger kms delete key count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms eek batch keys count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_BATCH_KEYS_COUNT` | Count | Ranger kms eek batch keys count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms eek decrypt count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_DECRYPT_COUNT` | Count | Ranger kms eek decrypt count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms eek generate count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_GENERATE_COUNT` | Count | Ranger kms eek generate count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms eek reencrypt batch count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_REENCRYPT_BATCH_COUNT` | Count | Ranger kms eek reencrypt batch count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms eek reencrypt count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_EEK_REENCRYPT_COUNT` | Count | Ranger kms eek reencrypt count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms garbage collector run count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_GARBAGE_COLLECTOR_RUN_COUNT` | Count | Ranger kms garbage collector run count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms invalidate cache count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_INVALIDATE_CACHE_COUNT` | Count | Ranger kms invalidate cache count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms key count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_COUNT` | Count | Ranger kms key count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms key create count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_CREATE_COUNT` | Count | Ranger kms key create count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms key version count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_VERSION_COUNT` | Count | Ranger kms key version count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms key versions count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEY_VERSIONS_COUNT` | Count | Ranger kms key versions count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms keys metadata count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEYS_METADATA_COUNT` | Count | Ranger kms keys metadata count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms keys metadata keyname count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_KEYS_METADATA_KEYNAME_COUNT` | Count | Ranger kms keys metadata keyname count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms max connections | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_MAX_CONNECTIONS` | Count | Ranger kms max connections of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms metadata count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_METADATA_COUNT` | Count | Ranger kms metadata count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms roll new version count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_ROLL_NEW_VERSION_COUNT` | Count | Ranger kms roll new version count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Ranger kms total call count | `RANGERKMS_RANGER_KMS_SERVER_RANGER_KMS_TOTAL_CALL_COUNT` | Count | Ranger kms total call count of the Ranger kms server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
