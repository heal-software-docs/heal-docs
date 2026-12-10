---
title: "Cloudera KUDU KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera KUDU in the HEAL component inventory."
reading_time: 18
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.153Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fa2e0d17-8453-4c04-b5f3-fc68d4c78b95"
---

Component key: `Cloudera KUDU`. Inventory type: Services.

## KUDU - CPU {#kudu-cpu}

Category identifier: `KUDU_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `KUDU_MASTER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Kudu master role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `KUDU_MASTER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Kudu master role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `KUDU_TSERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Kudu tserver role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `KUDU_TSERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Kudu tserver role instance on this host. (KPI group: CPU recommendation: Recommended) |

## KUDU - Disk I/O {#kudu-disk-i-o}

Category identifier: `KUDU_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `KUDU_MASTER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Kudu master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `KUDU_MASTER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Kudu master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Kudu block manager blocks open reading | `KUDU_MASTER_KUDU_BLOCK_MANAGER_BLOCKS_OPEN_READING` | blocks | Kudu block manager blocks open reading of the Kudu master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Kudu generic current allocated bytes | `KUDU_MASTER_KUDU_GENERIC_CURRENT_ALLOCATED_BYTES` | Bytes | Kudu generic current allocated bytes of the Kudu master role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `KUDU_TSERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Kudu tserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `KUDU_TSERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Kudu tserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Kudu block manager blocks open reading | `KUDU_TSERVER_KUDU_BLOCK_MANAGER_BLOCKS_OPEN_READING` | blocks | Kudu block manager blocks open reading of the Kudu tserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Kudu generic current allocated bytes | `KUDU_TSERVER_KUDU_GENERIC_CURRENT_ALLOCATED_BYTES` | Bytes | Kudu generic current allocated bytes of the Kudu tserver role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## KUDU - File Descriptors {#kudu-file-descriptors}

Category identifier: `KUDU_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `KUDU_MASTER_FD_OPEN` | fds | Open File Descriptors of the Kudu master role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `KUDU_MASTER_FD_MAX` | fds | Max File Descriptors of the Kudu master role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `KUDU_TSERVER_FD_OPEN` | fds | Open File Descriptors of the Kudu tserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `KUDU_TSERVER_FD_MAX` | fds | Max File Descriptors of the Kudu tserver role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## KUDU - Health &amp; Availability {#kudu-health-availability}

Category identifier: `KUDU_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `KUDU_MASTER_ROLE_STATE` | State/Status | Role State of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `KUDU_MASTER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `KUDU_MASTER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `KUDU_MASTER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `KUDU_MASTER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `KUDU_MASTER_UPTIME` | seconds | Uptime of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Kudu data dirs failed | `KUDU_MASTER_KUDU_DATA_DIRS_FAILED` | data directories | Kudu data dirs failed of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Kudu glog error messages rate | `KUDU_MASTER_KUDU_GLOG_ERROR_MESSAGES_RATE` | messages/sec | Kudu glog error messages rate of the Kudu master role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Role State | `KUDU_TSERVER_ROLE_STATE` | State/Status | Role State of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `KUDU_TSERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `KUDU_TSERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `KUDU_TSERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `KUDU_TSERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `KUDU_TSERVER_UPTIME` | seconds | Uptime of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Kudu data dirs failed | `KUDU_TSERVER_KUDU_DATA_DIRS_FAILED` | data directories | Kudu data dirs failed of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Kudu glog error messages rate | `KUDU_TSERVER_KUDU_GLOG_ERROR_MESSAGES_RATE` | messages/sec | Kudu glog error messages rate of the Kudu tserver role instance on this host. (KPI group: Health &amp; Availability recommendation: Optional) |
| Service Health Bad Rate | `KUDU_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the KUDU service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `KUDU_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the KUDU service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## KUDU - Log Directory Storage {#kudu-log-directory-storage}

Category identifier: `KUDU_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `KUDU_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `KUDU_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `KUDU_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## KUDU - Memory {#kudu-memory}

Category identifier: `KUDU_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `KUDU_MASTER_MEM_RSS` | Bytes | Memory RSS of the Kudu master role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `KUDU_MASTER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Kudu master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `KUDU_MASTER_MEM_SWAP` | Bytes | Memory Swap of the Kudu master role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Kudu generic heap size | `KUDU_MASTER_KUDU_GENERIC_HEAP_SIZE` | Bytes | Kudu generic heap size of the Kudu master role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory RSS | `KUDU_TSERVER_MEM_RSS` | Bytes | Memory RSS of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `KUDU_TSERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `KUDU_TSERVER_MEM_SWAP` | Bytes | Memory Swap of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Kudu generic heap size | `KUDU_TSERVER_KUDU_GENERIC_HEAP_SIZE` | Bytes | Kudu generic heap size of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Kudu handler latency kudu server genericservice dumpmemtrackers rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_DUMPMEMTR` | samples/sec | Kudu handler latency kudu server genericservice dumpmemtrackers rate of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Optional) |
| Kudu handler latency kudu server genericservice dumpmemtrackers sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_DUMPM_2` | microseconds/sec | Kudu handler latency kudu server genericservice dumpmemtrackers sum rate of the Kudu tserver role instance on this host. (KPI group: Memory recommendation: Optional) |

## KUDU - Service Specific {#kudu-service-specific}

Category identifier: `KUDU_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Kudu cluster replica skew | `KUDU_MASTER_KUDU_CLUSTER_REPLICA_SKEW` | tablets | Kudu cluster replica skew of the Kudu master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Kudu data dirs full | `KUDU_MASTER_KUDU_DATA_DIRS_FULL` | data directories | Kudu data dirs full of the Kudu master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Kudu file cache usage | `KUDU_MASTER_KUDU_FILE_CACHE_USAGE` | entries | Kudu file cache usage of the Kudu master role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Kudu active scanners | `KUDU_TSERVER_KUDU_ACTIVE_SCANNERS` | scanners | Kudu active scanners of the Kudu tserver role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Kudu data dirs full | `KUDU_TSERVER_KUDU_DATA_DIRS_FULL` | data directories | Kudu data dirs full of the Kudu tserver role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Kudu file cache usage | `KUDU_TSERVER_KUDU_FILE_CACHE_USAGE` | entries | Kudu file cache usage of the Kudu tserver role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## KUDU - Storage &amp; Data {#kudu-storage-data}

Category identifier: `KUDU_STORAGE_DATA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Kudu block cache usage | `KUDU_MASTER_KUDU_BLOCK_CACHE_USAGE` | Bytes | Kudu block cache usage of the Kudu master role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Kudu block manager blocks open writing | `KUDU_MASTER_KUDU_BLOCK_MANAGER_BLOCKS_OPEN_WRITING` | blocks | Kudu block manager blocks open writing of the Kudu master role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Kudu block cache usage | `KUDU_TSERVER_KUDU_BLOCK_CACHE_USAGE` | Bytes | Kudu block cache usage of the Kudu tserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |
| Kudu block manager blocks open writing | `KUDU_TSERVER_KUDU_BLOCK_MANAGER_BLOCKS_OPEN_WRITING` | blocks | Kudu block manager blocks open writing of the Kudu tserver role instance on this host. (KPI group: Storage &amp; Data recommendation: Optional) |

## KUDU - Workload &amp; Operations {#kudu-workload-operations}

Category identifier: `KUDU_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Kudu cpu stime rate | `KUDU_MASTER_KUDU_CPU_STIME_RATE` | milliseconds/sec | Kudu cpu stime rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu cpu utime rate | `KUDU_MASTER_KUDU_CPU_UTIME_RATE` | milliseconds/sec | Kudu cpu utime rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu glog warning messages rate | `KUDU_MASTER_KUDU_GLOG_WARNING_MESSAGES_RATE` | messages/sec | Kudu glog warning messages rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice bulkchangeconfig rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_BULKC` | samples/sec | Kudu handler latency kudu consensus consensusservice bulkchangeconfig rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice bulkchangeconfig sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_B_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice bulkchangeconfig sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice changeconfig rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_CHANG` | samples/sec | Kudu handler latency kudu consensus consensusservice changeconfig rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice changeconfig sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_C_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice changeconfig sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getconsensusstate rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETCO` | samples/sec | Kudu handler latency kudu consensus consensusservice getconsensusstate rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getconsensusstate sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_G_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getconsensusstate sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getlastopid rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETLA` | samples/sec | Kudu handler latency kudu consensus consensusservice getlastopid rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getlastopid sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_G_3` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getlastopid sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getnodeinstance rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETNO` | samples/sec | Kudu handler latency kudu consensus consensusservice getnodeinstance rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getnodeinstance sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_G_4` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getnodeinstance sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice leaderstepdown rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_LEADE` | samples/sec | Kudu handler latency kudu consensus consensusservice leaderstepdown rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice leaderstepdown sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_L_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice leaderstepdown sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice requestconsensusvote rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_REQUE` | samples/sec | Kudu handler latency kudu consensus consensusservice requestconsensusvote rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice requestconsensusvote sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_R_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice requestconsensusvote sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice runleaderelection rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_RUNLE` | samples/sec | Kudu handler latency kudu consensus consensusservice runleaderelection rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice runleaderelection sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_R_3` | microseconds/sec | Kudu handler latency kudu consensus consensusservice runleaderelection sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice starttabletcopy rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_START` | samples/sec | Kudu handler latency kudu consensus consensusservice starttabletcopy rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice starttabletcopy sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_S_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice starttabletcopy sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice unsafechangeconfig rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_UNSAF` | samples/sec | Kudu handler latency kudu consensus consensusservice unsafechangeconfig rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice unsafechangeconfig sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_U_2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice unsafechangeconfig sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice updateconsensus rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_UPDAT` | samples/sec | Kudu handler latency kudu consensus consensusservice updateconsensus rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice updateconsensus sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_U_3` | microseconds/sec | Kudu handler latency kudu consensus consensusservice updateconsensus sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice addmaster rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_ADDMASTER_R` | samples/sec | Kudu handler latency kudu master masterservice addmaster rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice addmaster sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_ADDMASTER_S` | microseconds/sec | Kudu handler latency kudu master masterservice addmaster sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice altertable rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_ALTERTABLE_` | samples/sec | Kudu handler latency kudu master masterservice altertable rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice altertable sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_ALTERTA_2` | microseconds/sec | Kudu handler latency kudu master masterservice altertable sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice changetserverstate rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CHANGETSERV` | samples/sec | Kudu handler latency kudu master masterservice changetserverstate rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice changetserverstate sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CHANGET_2` | microseconds/sec | Kudu handler latency kudu master masterservice changetserverstate sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice connecttomaster rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CONNECTTOMA` | samples/sec | Kudu handler latency kudu master masterservice connecttomaster rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice connecttomaster sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CONNECT_2` | microseconds/sec | Kudu handler latency kudu master masterservice connecttomaster sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice createtable rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CREATETABLE` | samples/sec | Kudu handler latency kudu master masterservice createtable rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice createtable sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_CREATET_2` | microseconds/sec | Kudu handler latency kudu master masterservice createtable sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice deletetable rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_DELETETABLE` | samples/sec | Kudu handler latency kudu master masterservice deletetable rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice deletetable sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_DELETET_2` | microseconds/sec | Kudu handler latency kudu master masterservice deletetable sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice getmasterregistration rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_GETMASTERRE` | samples/sec | Kudu handler latency kudu master masterservice getmasterregistration rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice getmasterregistration sum rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_GETMAST_2` | microseconds/sec | Kudu handler latency kudu master masterservice getmasterregistration sum rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu master masterservice gettablelocations rate | `KUDU_MASTER_KUDU_HANDLER_LATENCY_KUDU_MASTER_MASTERSERVICE_GETTABLELOC` | samples/sec | Kudu handler latency kudu master masterservice gettablelocations rate of the Kudu master role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu cpu stime rate | `KUDU_TSERVER_KUDU_CPU_STIME_RATE` | milliseconds/sec | Kudu cpu stime rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu cpu utime rate | `KUDU_TSERVER_KUDU_CPU_UTIME_RATE` | milliseconds/sec | Kudu cpu utime rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu glog warning messages rate | `KUDU_TSERVER_KUDU_GLOG_WARNING_MESSAGES_RATE` | messages/sec | Kudu glog warning messages rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice bulkchangeconfig rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_BULK` | samples/sec | Kudu handler latency kudu consensus consensusservice bulkchangeconfig rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice bulkchangeconfig sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__2` | microseconds/sec | Kudu handler latency kudu consensus consensusservice bulkchangeconfig sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice changeconfig rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_CHAN` | samples/sec | Kudu handler latency kudu consensus consensusservice changeconfig rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice changeconfig sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__3` | microseconds/sec | Kudu handler latency kudu consensus consensusservice changeconfig sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getconsensusstate rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETC` | samples/sec | Kudu handler latency kudu consensus consensusservice getconsensusstate rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getconsensusstate sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__4` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getconsensusstate sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getlastopid rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETL` | samples/sec | Kudu handler latency kudu consensus consensusservice getlastopid rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getlastopid sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__5` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getlastopid sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getnodeinstance rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_GETN` | samples/sec | Kudu handler latency kudu consensus consensusservice getnodeinstance rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice getnodeinstance sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__6` | microseconds/sec | Kudu handler latency kudu consensus consensusservice getnodeinstance sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice leaderstepdown rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_LEAD` | samples/sec | Kudu handler latency kudu consensus consensusservice leaderstepdown rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice leaderstepdown sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__7` | microseconds/sec | Kudu handler latency kudu consensus consensusservice leaderstepdown sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice requestconsensusvote rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_REQU` | samples/sec | Kudu handler latency kudu consensus consensusservice requestconsensusvote rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice requestconsensusvote sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__8` | microseconds/sec | Kudu handler latency kudu consensus consensusservice requestconsensusvote sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice runleaderelection rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_RUNL` | samples/sec | Kudu handler latency kudu consensus consensusservice runleaderelection rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice runleaderelection sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__9` | microseconds/sec | Kudu handler latency kudu consensus consensusservice runleaderelection sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice starttabletcopy rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_STAR` | samples/sec | Kudu handler latency kudu consensus consensusservice starttabletcopy rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice starttabletcopy sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__10` | microseconds/sec | Kudu handler latency kudu consensus consensusservice starttabletcopy sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice unsafechangeconfig rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_UNSA` | samples/sec | Kudu handler latency kudu consensus consensusservice unsafechangeconfig rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice unsafechangeconfig sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__11` | microseconds/sec | Kudu handler latency kudu consensus consensusservice unsafechangeconfig sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice updateconsensus rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE_UPDA` | samples/sec | Kudu handler latency kudu consensus consensusservice updateconsensus rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu consensus consensusservice updateconsensus sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_CONSENSUS_CONSENSUSSERVICE__12` | microseconds/sec | Kudu handler latency kudu consensus consensusservice updateconsensus sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice checkleaks rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_CHECKLEAK` | samples/sec | Kudu handler latency kudu server genericservice checkleaks rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice checkleaks sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_CHECK_2` | microseconds/sec | Kudu handler latency kudu server genericservice checkleaks sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice flushcoverage rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_FLUSHCOVE` | samples/sec | Kudu handler latency kudu server genericservice flushcoverage rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice flushcoverage sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_FLUSH_2` | microseconds/sec | Kudu handler latency kudu server genericservice flushcoverage sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice getflags rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_GETFLAGS_` | samples/sec | Kudu handler latency kudu server genericservice getflags rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice getflags sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_GETFL_2` | microseconds/sec | Kudu handler latency kudu server genericservice getflags sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice getstatus rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_GETSTATUS` | samples/sec | Kudu handler latency kudu server genericservice getstatus rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice getstatus sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_GETST_2` | microseconds/sec | Kudu handler latency kudu server genericservice getstatus sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice serverclock rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_SERVERCLO` | samples/sec | Kudu handler latency kudu server genericservice serverclock rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice serverclock sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_SERVE_2` | microseconds/sec | Kudu handler latency kudu server genericservice serverclock sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice setflag rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_SETFLAG_R` | samples/sec | Kudu handler latency kudu server genericservice setflag rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice setflag sum rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_SETFLAG_S` | microseconds/sec | Kudu handler latency kudu server genericservice setflag sum rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Kudu handler latency kudu server genericservice setserverwallclockfortests rate | `KUDU_TSERVER_KUDU_HANDLER_LATENCY_KUDU_SERVER_GENERICSERVICE_SETSERVER` | samples/sec | Kudu handler latency kudu server genericservice setserverwallclockfortests rate of the Kudu tserver role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
