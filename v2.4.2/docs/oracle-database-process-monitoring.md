---
title: "Oracle Database Process Monitoring"
description: "Monitor Oracle background processes and session limits."
reading_time: 15
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:51.579Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "77bc7dec-6156-42ef-a1cf-2758a2d6ad8a"
---

HEAL monitors Oracle databases at two levels:

-   **Operating system processes.** The Component Agent checks that each configured Oracle process is running, such as the PMON, SMON, LGWR, DBWn and CKPT background processes and the listener, and tracks its CPU, memory, threads and file handles.
-   **Database.** The Oracle component in HEAL has 251 KPIs. Most come from SQL queries over JDBC: process and session limits and use, locks and waits, availability, performance, memory, storage (tablespaces, ASM and the fast recovery area), RAC, Data Guard and SQL statistics. The others come from the database server: process, port, connection, log and file checks.

## Supported versions {#supported-versions}

Oracle Database 10.x and later.

## How HEAL collects the data {#how-heal-collects-the-data}

-   **Process KPIs.** The Component Agent on the database server reads the operating system process table for the configured process names at every collection interval.
-   **Database KPIs.** The Component Agent connects to the database over JDBC with a read-only monitoring user and runs HEAL's SQL queries. The agent can run on the database server or on another server (remote collection).
-   **Server checks.** The Component Agent on the database server checks the configured ports, connections, log files (for example the alert log) and files.

## Prerequisites {#prerequisites}

-   The [Component Agent prerequisites](ca-guide-prerequisites.md), on the database server.
-   The Oracle process names to monitor on each server, for example `ora_pmon_<SID>`, `ora_smon_<SID>`, `ora_lgwr_<SID>`, `ora_dbw0_<SID>`, `ora_ckpt_<SID>` and `tnslsnr`.
-   A monitoring user for JDBC, created as shown below.
-   The database listener port (default 1521) open from the Component Agent host.

### Monitoring user: Oracle 11g and earlier {#monitoring-user-oracle-11g-and-earlier}

```sql
CREATE USER <USERNAME> IDENTIFIED BY <PASSWORD>;
GRANT CONNECT TO <USERNAME>;
GRANT SELECT_CATALOG_ROLE TO <USERNAME>;
```

### Monitoring user: Oracle 12c and later {#monitoring-user-oracle-12c-and-later}

Create a common user with access to all containers (pluggable databases):

```sql
CREATE USER c##<USERNAME> IDENTIFIED BY <PASSWORD> CONTAINER=ALL;
GRANT CONNECT, SELECT ANY DICTIONARY TO c##<USERNAME> CONTAINER=ALL;
```

If you do not want a common user, create a local user in each pluggable database (PDB) that you want to monitor.

If `SELECT ANY DICTIONARY` cannot be granted, grant `SELECT` on these views instead: `V$SESSION`, `V$SESSTAT`, `V$SQL`, `V$SQLAREA`, `V$SQL_PLAN`, `V$SQL_BIND_CAPTURE`, `V$SQL_SHARED_CURSOR`, `V$OPEN_CURSOR`, `V$ACTIVE_SESSION_HISTORY`, `GV$LOCK`, `GV$SESSION_LONGOPS`, `DBA_HIST_SQLBIND`, `DBA_TAB_COLUMNS`, `DBA_IND_COLUMNS`, `DBA_SEQUENCES`, `DBA_USERS`, `DBA_DATA_FILES`, `DBA_FREE_SPACE` and `DBA_OBJECTS`. For the `V$` views, grant on the underlying `SYS.V_$` views, for example `GRANT SELECT ON SYS.V_$SESSION TO <USERNAME>;`.

This list covers the established KPIs. The newer KPIs, for example for RAC, ASM, Data Guard, the fast recovery area and the alert log, read further dictionary views, so `SELECT ANY DICTIONARY` is the simpler choice.

## Setup {#setup}

1.  Create the monitoring user.
2.  In HEAL Control Center, add the database server as a host instance and the database as an Oracle component instance, with its host, port, SID or service name and the monitoring user.
3.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
4.  Install the agent on the database server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Configuration of Component Agent](ca-guide-configuration-of-component-agent.md).
5.  Add the Oracle process names as group values of the database host instance: **Setup &gt; Monitoring &gt; Services**, select the service, then **Configuration &gt; Instances**, select the instance and choose **Actions &gt; Group Values**.
6.  Set thresholds, for example an alert when **Process Running** is 0 for any configured process.
7.  Check that the KPIs appear for the database service in HEAL.

## KPIs collected {#kpis-collected}

### Process KPIs per configured Oracle process (8) {#process-kpis-per-configured-oracle-process-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process Running | `PROCESS_RUNNING` | Count | Number of running instances of the configured process. 0 means the process is down. |
| Process CPU Util | `PROC_CPU_UTIL` | Percentage | CPU used by the process, as a percentage. |
| Process Memory Util | `PROC_MEM_UTIL` | Percentage | Memory used by the process, as a percentage of total memory. |
| Process Physical Memory | `PROC_PHYSICAL_MEM` | Megabytes | Physical memory used by the process. |
| Process Thread Count | `PROC_THREAD_COUNT` | Count | Threads used by the process. |
| Process File Handles | `PROC_FILE_HANDLES` | Count | File handles opened by the process. |
| Total Process Count | `TOTAL_PROCESS_COUNT` | Count | Processes running on the server. |
| Total Defunct Processes | `TOTAL_DEFUNCT_PROCESSES` | Count | Defunct (zombie) processes on the server. |

### Key database KPIs for processes and sessions (20) {#key-database-kpis-for-processes-and-sessions-20}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Oracle Process | `ORA_PROCESS` | Count | Whether the configured Oracle process is running. |
| Process Running | `PROCESS_RUNNING` | Count | Number of running instances of the configured process. 0 means the process is down. |
| Max Processes | `oracle_max_processes` | Count | The maximum number of processes used by the software. |
| Max Sessions | `oracle_max_sessions` | Count | The maximum number of sessions used by the software. |
| Active Sessions | `oracle_active_sessions` | Count | The number of active user sessions in the system at a given time. |
| Inactive Sessions | `oracle_inactive_sessions` | Count | Number of inactive database sessions that are currently open. |
| Total User Sessions | `ORACLE_TOTAL_USER_SESSIONS` | Count | Total number of user sessions per instance. |
| Long Running Session Duration | `ORACLE_LONG_RUNNING_SESSION_SECONDS` | Seconds | Elapsed execution time of long-running active user sessions. |
| Holder Wait Sessions Count | `HOLDERWAITSESSIONSCOUNT` | Count | The number of database sessions waiting for a resource held by another session. |
| Blocking Session | `ORACLE_BLOCKING_SESSION` | Seconds | Waiting duration and details of sessions blocked by another session. |
| Lock Waits Per Minute | `LOCKWAITS` | Count | Lock waits per minute. |
| Table Level Locks | `TABLE_LEVEL_LOCKS` | Count | The number of locks being used at the table level. |
| Deadlock Count | `ORACLE_DEADLOCK_COUNT` | Count | Cumulative number of database deadlocks. |
| Instance Availability | `ORACLE_INSTANCE_AVAILABILITY` | Count | Indicates whether the database instance is open and active. |
| Listener Health | `ORACLE_LISTENER_HEALTH` | Count | Indicates whether listener network information is available. |
| Listen Status | `LISTEN_STATUS` | Count | Whether the configured port is in the LISTEN state. |
| Ping Status | `PING_STATUS` | Count | IP availability based on ping. |
| Cluster Status | `CLUSTER_STATUS` | Count | Current state of the cluster, for example up, down or syncing. |
| Data Guard Recovery Process Running | `ORACLE_DG_RECOVERY_PROCESS_RUNNING` | Count | Indicates whether the managed recovery process is running in an expected status. |
| Data Guard Archive Process Count | `ORACLE_DG_ARCHIVE_PROCESS_COUNT` | Count | Number of Data Guard archive processes. |

All 251 KPIs of the Oracle component, by group:

### Availability (15) {#availability-15}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Communication Status | `COMM_STATUS` | Count | The status of communication between nodes in a cluster. |
| Process Running | `PROCESS_RUNNING` | Count | Number of running instances of the configured process. 0 means the process is down. |
| Cluster Status | `CLUSTER_STATUS` | Count | Current state of the cluster, for example up, down or syncing. |
| Ping Status | `PING_STATUS` | Count | IP availability based on ping. |
| Established Status | `ESTABLISHED_STATUS` | Count | Current status of the established connections. |
| Listen Status | `LISTEN_STATUS` | Count | Whether the configured port is in the LISTEN state. |
| Oracle Process | `ORA_PROCESS` | Count | Whether the configured Oracle process is running. |
| Instance Availability | `ORACLE_INSTANCE_AVAILABILITY` | Count | Indicates whether the database instance is open and active. |
| Listener Health | `ORACLE_LISTENER_HEALTH` | Count | Indicates whether listener network information is available. |
| RAC Node Health | `ORACLE_RAC_NODE_HEALTH` | Count | Indicates whether a RAC database instance is open and active on a node. |
| Active Service Count | `ORACLE_ACTIVE_SERVICE_COUNT` | Count | Number of active services per instance. |
| ASM Instance Status | `ORACLE_ASM_INSTANCE_STATUS` | Count | Indicates whether the ASM instance is started. |
| Database Open Read Write | `ORACLE_DB_OPEN_READ_WRITE` | Count | Indicates whether the database is open in read-write mode. |
| Instance Role Status | `ORACLE_INSTANCE_ROLE_STATUS` | Count | Indicates whether the instance role is primary or secondary. |
| Instance Uptime Hours | `ORACLE_INSTANCE_UPTIME_HOURS` | Hours | Elapsed hours since the instance startup. |

### Processes (7) {#processes-7}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cpu Time | `process.cpu.time` | Seconds | Total CPU time consumed by the process since it started including user and system CPU time. |
| Cpu utilization | `process.cpu.utilization` | Percentage | CPU usage of the process at the time of measurement. A value of 1 typically represents full utilization of a single CPU core. |
| Disk | `process.disk.io` | Bytes | Disk input/output activity generated by the process, indicating how actively it reads from or writes to disk. |
| Memory Usage | `process.memory.usage` | Bytes | Amount of physical memory (RAM) currently used by the process. |
| Memory Utilization | `process.memory.utilization` | Percentage | Percentage of total system memory consumed by the process. |
| Virtual Memory | `process.memory.virtual` | Bytes | Total virtual memory allocated to the process including mapped files and shared libraries. |
| Threads | `process.threads` | Count | Number of active threads currently running within the process. |

### Sessions and locks (13) {#sessions-and-locks-13}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number of Sessions | `logons cumulative` | Count | Total number of logons since the instance started. |
| Lock Waits Per Minute | `LOCKWAITS` | Count | Lock waits per minute. |
| Long Running Count | `LRCOUNT` | Count | The count of threads that are currently running for an extended period. |
| Holder Wait Sessions Count | `HOLDERWAITSESSIONSCOUNT` | Count | The number of database sessions waiting for a resource held by another session. |
| Active Sessions | `oracle_active_sessions` | Count | The number of active user sessions in the system at a given time. |
| Inactive Sessions | `oracle_inactive_sessions` | Count | Number of inactive database sessions that are currently open. |
| Max Processes | `oracle_max_processes` | Count | The maximum number of processes used by the software. |
| Max Sessions | `oracle_max_sessions` | Count | The maximum number of sessions used by the software. |
| Ora Active Session | `ORA_ACTIVE_SESSIONS` | Count | The number of active user sessions in the system at a given time. |
| Ora Inactive Session | `ORA_INACTIVE_SESSIONS` | Count | Number of inactive database sessions that are currently open. |
| Total User Sessions | `ORACLE_TOTAL_USER_SESSIONS` | Count | Total number of user sessions per instance. |
| Inactive Sessions | `ORACLE_INACTIVE_SESSIONS_DATA` | Count | Number of inactive user sessions per instance. |
| Blocking Session Relationship | `ORACLE_BLOCKING_SESSION_RELATIONSHIP` | Count | Identifies relationships between blocked sessions and their blocking sessions. |

### Database activity (25) {#database-activity-25}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Bytes Received SQLNet | `bytes received via SQL*Net from client` | Bytes | Total number of bytes received from the client over Oracle Net Services. |
| Bytes Sent SQLNet | `bytes sent via SQL*Net to client` | Bytes | Total number of bytes sent to the client from the foreground processes. |
| Current Open Cursors | `opened cursors current` | Count | The number of cursors that are currently open in the database. |
| Cache Hit Ratio | `CACHEHITRATIO` | Percentage | Ratio of the number of times an open cursor was found and the number of times a cursor was sought. |
| Physical Reads | `physical reads` | Count | Blocks read from disk, including reads into the SGA buffer cache and direct reads into the PGA. This is not the number of I/O requests. |
| Physical Writes | `physical writes` | Count | The number of database blocks written from the System Global Area - SGA buffer cache to disk by Database Writer - DBWR and from the PGA by processes performing direct writes. |
| Logical Reads | `session logical reads` | Count | The number of logical read requests that can be satisfied in the buffer cache or by a physical read. |
| User Commits | `user commits` | Count | Number of user commits. |
| User Calls | `user calls` | Count | Number of user calls, such as login, parse, fetch or execute. |
| Execute Count | `execute count` | Count | The total number of SQL statement executions (including recursive SQL). |
| CPU Usage | `CPU used when call started` | Milliseconds | CPU time used by a session from the time a user call starts until it ends. |
| Hard Parse Count | `parse count (hard)` | Count | Parse calls that missed the shared pool (hard parses). |
| Sorts Disk | `sorts (disk)` | Count | Sort operations that were larger than SORT\_AREA\_SIZE and had to use space on disk. |
| Sorts Rows | `sorts (rows)` | Count | Total number of rows sorted by the system. |
| Table Scans Long | `table scans (long tables)` | Count | Full table scans of long tables, that is tables above the short-table threshold. |
| Table Scans Short | `table scans (short tables)` | Count | Full table scans of short tables, that is tables below the short-table threshold. |
| DB Wait Events | `DB_WAIT_EVENTS` | Count | Database wait events. |
| Undo Log | `ORACLE_UNDO_LOG_COUNT` | Count | Number of undo records created in the last 1 minute, based on the v$undostat view. |
| Redo Log | `ORACLE_REDO_LOG_COUNT` | Count | Count of redo log entries generated in the last 1 minute, using the v$log\_history view. |
| Sys Time Model | `ORACLE_SYS_TIME_MODEL` | Seconds | Time model statistics of the instance. |
| Sys Stats | `ORACLE_SYS_STATS` | Megabytes | System statistics of the instance. |
| Get | `ORACLE_GET` | Count | Latch gets. |
| Misses | `ORACLE_MISES` | Count | Latch misses. |
| Sleeps | `ORACLE_SLEEPS` | Count | Latch sleeps. |
| Miss Pct | `ORACLE_MISS_PCT` | Percentage | Latch misses as a percentage of latch gets. |

### Performance (28) {#performance-28}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Host CPU Utilization | `ORACLE_HOST_CPU_UTILIZATION_PERCENT` | Percentage | Host CPU utilization as measured by Oracle. |
| Active Sessions | `ORACLE_ACTIVE_SESSIONS_DATA` | Count | Number of active user sessions. |
| System Time Model | `ORACLE_SYS_TIME_MODEL_DATA` | Seconds | Oracle system time-model statistics by statistic name. |
| SQL Average Response Time | `ORACLE_sql_avg_response_time_ms` | Milliseconds | Average SQL elapsed time per execution. |
| Wait Event Total Waits | `ORACLE_WAIT_EVENT_TOTAL_WAITS` | Count | Total waits for non-idle wait events. |
| Wait Event Total Seconds | `ORACLE_WAIT_EVENT_TOTAL_SECONDS` | Seconds | Accumulated wait time for non-idle events. |
| Wait Event Average Time | `ORACLE_WAIT_EVENT_AVG_MS` | Milliseconds | Average wait time per non-idle event. |
| Blocking Session | `ORACLE_BLOCKING_SESSION` | Seconds | Waiting duration and details of sessions blocked by another session. |
| Deadlock Count | `ORACLE_DEADLOCK_COUNT` | Count | Cumulative number of database deadlocks. |
| Current User Sessions | `ORACLE_CURRENT_USER_SESSIONS` | Count | Number of current user sessions per instance. |
| Redo Bytes Generated | `ORACLE_REDO_BYTES_GENERATED` | Bytes | Cumulative redo bytes generated by the instance. |
| Log File Sync Total Waits | `ORACLE_LOG_FILE_SYNC_TOTAL_WAITS` | Count | Total number of log file sync waits. |
| Log File Sync Total Seconds | `ORACLE_LOG_FILE_SYNC_TOTAL_SECONDS` | Seconds | Accumulated log file sync wait time. |
| Log File Sync Average Wait | `ORACLE_LOG_FILE_SYNC_AVG_MS` | Milliseconds | Average log file sync wait time. |
| Physical Reads | `ORACLE_PHYSICAL_READS` | Count | Cumulative physical read operations. |
| Physical Writes | `ORACLE_PHYSICAL_WRITES` | Count | Cumulative physical write operations. |
| Physical Read Bytes | `ORACLE_PHYSICAL_READ_BYTES` | Bytes | Cumulative bytes read from physical storage. |
| Physical Write Bytes | `ORACLE_PHYSICAL_WRITE_BYTES` | Bytes | Cumulative bytes written to physical storage. |
| Long Running Session Duration | `ORACLE_LONG_RUNNING_SESSION_SECONDS` | Seconds | Elapsed execution time of long-running active user sessions. |
| Buffer Cache Hit Ratio | `ORACLE_BUFFER_CACHE_HIT_RATIO_PERCENT` | Percentage | Database buffer cache hit ratio. |
| Library Cache Get Hit Ratio | `ORACLE_LIBRARY_CACHE_GET_HIT_RATIO_PERCENT` | Percentage | Library cache get hit ratio by namespace. |
| Library Cache Pin Hit Ratio | `ORACLE_LIBRARY_CACHE_PIN_HIT_RATIO_PERCENT` | Percentage | Library cache pin hit ratio by namespace. |
| Commit Total Waits | `ORACLE_COMMIT_TOTAL_WAITS` | Count | Total log file sync waits associated with commits. |
| Commit Total Wait Seconds | `ORACLE_COMMIT_TOTAL_WAIT_SECONDS` | Seconds | Accumulated log file sync wait time associated with commits. |
| Commit Average Wait | `ORACLE_COMMIT_AVG_WAIT_MS` | Milliseconds | Average log file sync wait time associated with commits. |
| DB CPU Time Microseconds | `ORACLE_DB_CPU_TIME_MICROSECONDS` | Microseconds | Cumulative DB CPU and DB time values from the Oracle time model. |
| Library Cache Reloads | `ORACLE_LIBRARY_CACHE_RELOADS` | Count | Library cache reload counts by namespace. |
| Library Cache Invalidations | `ORACLE_LIBRARY_CACHE_INVALIDATIONS` | Count | Library cache invalidation counts by namespace. |

### Memory (6) {#memory-6}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Pga Stats | `ORACLE_PGA_STATS` | Megabytes | PGA memory statistics. |
| Sga Stats | `ORACLE_SGA_STATS` | Megabytes | SGA memory statistics. |
| PGA Memory Bytes | `ORACLE_PGA_MEMORY_BYTES` | Bytes | PGA memory statistics in bytes. |
| PGA Memory MB | `ORACLE_PGA_MEMORY_MB` | MB | PGA memory statistics in megabytes. |
| SGA Allocated Bytes | `ORACLE_SGA_ALLOCATED_BYTES` | Bytes | SGA allocated memory in bytes. |
| SGA Allocated MB | `ORACLE_SGA_ALLOCATED_MB` | MB | SGA allocated memory in megabytes. |

### Storage (44) {#storage-44}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Archive Files Count | `NO_ARCHIVE_FILES` | Count | Number of archive files. |
| Archive Files Size | `ARCHIVEFILE_SIZE` | Megabytes | Total size of the archive files. |
| Tablespace Full | `TABLESPACE_FULL` | Count | The percentage of the tablespace that is currently full. |
| ASM Used % | `asm_grp_used_percentage` | Percentage | Percentage of the ASM disk space in use. |
| ASM Total In MB | `asm_grp_total` | Megabytes | Total size of the ASM disk space. |
| Tablespace Total In MB | `tblspc_grp_total` | Megabytes | The total size of the tablespace in megabytes. |
| Tablespace Used % | `tblspc_grp_used_percentage` | Percentage | The percentage of the tablespace that is currently in use. |
| ASM Average Read Latency | `ORACLE_ASM_AVG_READ_LATENCY_MS` | Milliseconds | Average ASM disk read latency. |
| ASM Average Write Latency | `ORACLE_ASM_AVG_WRITE_LATENCY_MS` | Milliseconds | Average ASM disk write latency. |
| ASM Disk Reads | `ORACLE_ASM_DISK_READS` | Count | Cumulative ASM disk read operations. |
| ASM Disk Writes | `ORACLE_ASM_DISK_WRITES` | Count | Cumulative ASM disk write operations. |
| ASM Disk Bytes Read | `ORACLE_ASM_DISK_BYTES_READ` | Bytes | Cumulative bytes read by ASM disks. |
| ASM Disk Bytes Written | `ORACLE_ASM_DISK_BYTES_WRITTEN` | Bytes | Cumulative bytes written by ASM disks. |
| DB Small Read Requests | `ORACLE_DB_IO_SMALL_READ_REQUESTS` | Count | Number of small database read requests. |
| DB Small Write Requests | `ORACLE_DB_IO_SMALL_WRITE_REQUESTS` | Count | Number of small database write requests. |
| DB Large Read Requests | `ORACLE_DB_IO_LARGE_READ_REQUESTS` | Count | Number of large database read requests. |
| DB Large Write Requests | `ORACLE_DB_IO_LARGE_WRITE_REQUESTS` | Count | Number of large database write requests. |
| DB Small Read MB | `ORACLE_DB_IO_SMALL_READ_MB` | MB | Volume of small database reads. |
| DB Small Write MB | `ORACLE_DB_IO_SMALL_WRITE_MB` | MB | Volume of small database writes. |
| DB Large Read MB | `ORACLE_DB_IO_LARGE_READ_MB` | MB | Volume of large database reads. |
| DB Large Write MB | `ORACLE_DB_IO_LARGE_WRITE_MB` | MB | Volume of large database writes. |
| Tablespace Used Space | `ORACLE_TBLSPC_GRP_USED_BYTES` | Bytes | Used tablespace space based on the supplied usage metric. |
| Archive Log Count | `ORACLE_ARCHIVE_LOG_COUNT` | Count | Number of completed archive logs by thread and destination. |
| Archive Log Size | `ORACLE_ARCHIVE_LOG_SIZE_MB` | MB | Total size of completed archive logs. |
| FRA Space Limit | `ORACLE_FRA_SPACE_LIMIT_MB` | MB | Configured recovery file destination space limit. |
| FRA Space Used | `ORACLE_FRA_SPACE_USED_MB` | MB | Space used in the fast recovery area. |
| FRA Reclaimable Space | `ORACLE_FRA_RECLAIMABLE_MB` | MB | Reclaimable space in the fast recovery area. |
| FRA Space Used Percentage | `ORACLE_FRA_SPACE_USED_PERCENT` | Percentage | Percentage of recovery area space used. |
| FRA Number of Files | `ORACLE_FRA_NUMBER_OF_FILES` | Count | Number of files in the fast recovery area. |
| ASM Disk Group Availability | `ORACLE_ASM_DISKGROUP_AVAILABILITY` | Count | Indicates whether the ASM disk group is mounted. |
| ASM Space Utilization | `ORACLE_ASM_SPACE_UTILIZATION_PERCENT` | Percentage | Percentage of total ASM disk group space used. |
| ASM Free Space Percentage | `ORACLE_ASM_FREE_SPACE_PERCENT` | Percentage | Percentage of free ASM disk group space. |
| FRA Total Space | `ORACLE_FRA_TOTAL_MB` | MB | Total configured fast recovery area space. |
| FRA Used Space | `ORACLE_FRA_USED_MB` | MB | Used fast recovery area space. |
| FRA Remaining Space | `ORACLE_FRA_REMAINING_MB` | MB | Remaining fast recovery area space. |
| FRA Used Percentage | `ORACLE_FRA_USED_PERCENT` | Percentage | Percentage of fast recovery area space used. |
| ASM Total Space | `ORACLE_ASM_TOTAL_MB` | MB | Total ASM disk group capacity. |
| ASM Free Space | `ORACLE_ASM_FREE_MB` | MB | Available free space in ASM disk groups. |
| ASM Usable File Space | `ORACLE_ASM_USABLE_FILE_MB` | MB | Usable file space available in ASM disk groups. |
| ASM Rebalance Active Count | `ORACLE_ASM_REBALANCE_ACTIVE_COUNT` | Count | Number of active ASM rebalance operations. |
| ASM Rebalance Progress | `ORACLE_ASM_REBALANCE_PROGRESS_PERCENT` | Percentage | Percentage completion of ASM rebalance operations. |
| ASM Rebalance Estimated Time | `ORACLE_ASM_REBALANCE_ESTIMATED_MINUTES` | Minutes | Estimated remaining time for ASM rebalance operations. |
| ASM Disk Group Mounted | `ORACLE_ASM_DISKGROUP_MOUNTED` | Count | Indicates whether an ASM disk group is mounted. |
| ASM Disk Online Normal | `ORACLE_ASM_DISK_ONLINE_NORMAL` | Count | Indicates whether an ASM disk is online and in normal state. |

### RAC (8) {#rac-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RAC Global Cache Total Waits | `ORACLE_RAC_GLOBAL_CACHE_TOTAL_WAITS` | Count | Total RAC global cache and GES waits. |
| RAC Global Cache Total Wait Seconds | `ORACLE_RAC_GLOBAL_CACHE_TOTAL_WAIT_SECONDS` | Seconds | Accumulated RAC global cache wait time. |
| RAC Global Cache Average Wait | `ORACLE_RAC_GLOBAL_CACHE_AVG_WAIT_MS` | Milliseconds | Average RAC global cache wait time. |
| Cache Fusion Total Waits | `ORACLE_CACHE_FUSION_TOTAL_WAITS` | Count | Total cache fusion waits for global cache events. |
| Cache Fusion Total Wait Seconds | `ORACLE_CACHE_FUSION_TOTAL_WAIT_SECONDS` | Seconds | Accumulated cache fusion wait time. |
| Cache Fusion Average Wait | `ORACLE_CACHE_FUSION_AVG_WAIT_MS` | Milliseconds | Average cache fusion wait time. |
| RAC Active User Sessions | `ORACLE_RAC_ACTIVE_USER_SESSIONS` | Count | Active user sessions per RAC instance. |
| RAC Active Waiting Sessions | `ORACLE_RAC_ACTIVE_WAITING_SESSIONS` | Count | Active sessions waiting on non-idle events per RAC instance. |

### Replication and Data Guard (13) {#replication-and-data-guard-13}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Archieve LogFile GAP | `ARCHIEVE_LOGFILE_GAP` | Count | Gap in the archive log files. |
| Database Primary Role | `ORACLE_DB_ROLE_PRIMARY` | Count | Indicates whether the database is operating in the primary role. |
| Database Physical Standby Role | `ORACLE_DB_ROLE_PHYSICAL_STANDBY` | Count | Indicates whether the database is operating as a physical standby. |
| Data Guard Recovery Process Running | `ORACLE_DG_RECOVERY_PROCESS_RUNNING` | Count | Indicates whether the managed recovery process is running in an expected status. |
| Data Guard Archive Process Count | `ORACLE_DG_ARCHIVE_PROCESS_COUNT` | Count | Number of Data Guard archive processes. |
| Data Guard Transport Lag | `ORACLE_DG_TRANSPORT_LAG_SECONDS` | Seconds | Time delay in transporting redo to the standby database. |
| Data Guard Apply Lag | `ORACLE_DG_APPLY_LAG_SECONDS` | Seconds | Time delay in applying redo on the standby database. |
| Archive Destination Valid | `ORACLE_ARCHIVE_DEST_VALID` | Count | Indicates whether the archive destination status is valid. |
| Archive Destination Valid Now | `ORACLE_ARCHIVE_DEST_VALID_NOW` | Count | Indicates whether the archive destination is currently valid. |
| Archive Destination Error Free | `ORACLE_ARCHIVE_DEST_ERROR_FREE` | Count | Indicates whether the archive destination has no reported error. |
| Data Guard MRP Process Present | `ORACLE_DG_MRP_PROCESS_PRESENT` | Count | Indicates whether the managed recovery process is present. |
| Data Guard MRP Applying Log | `ORACLE_DG_MRP_APPLYING_LOG` | Count | Indicates whether the managed recovery process is applying a log. |
| Data Guard MRP Waiting for Log | `ORACLE_DG_MRP_WAITING_FOR_LOG` | Count | Indicates whether the managed recovery process is waiting for a log. |

### SQL statistics (7) {#sql-statistics-7}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| SQL Executions | `ORACLE_sql_executions` | Count | Number of executions for each SQL statement. |
| SQL Elapsed Time | `ORACLE_sql_elapsed_seconds` | Seconds | Cumulative elapsed execution time for each SQL statement. |
| SQL CPU Time | `ORACLE_sql_cpu_seconds` | Seconds | Cumulative CPU execution time for each SQL statement. |
| SQL Disk Reads | `ORACLE_sql_disk_reads` | Count | Disk reads performed by each SQL statement. |
| SQL Buffer Gets | `ORACLE_sql_buffer_gets` | Count | Buffer gets performed by each SQL statement. |
| SQL Rows Processed | `ORACLE_sql_rows_processed` | Count | Rows processed by each SQL statement. |
| Long Query Elapsed Time | `ORACLE_LONG_QUERY_ELAPSED_SECONDS` | Seconds | Elapsed execution time for active queries exceeding the configured duration. |

### Top 10 SQL statements by disk reads and by disk writes (53) {#top-10-sql-statements-by-disk-reads-and-by-disk-writes-53}

HEAL collects the same attributes for the 10 SQL statements with the most disk reads and for the 10 with the most disk writes. The identifier is the ending shown below, after `PHYSICALREADS_` for the disk reads list or `PHYSICALWRITES_` for the disk writes list. Only in the disk writes list: `DISK_WRITES_EXEC`.

| KPI | Identifier ending | Unit | Description |
| --- | --- | --- | --- |
| SQL Text | `SQL_TEXT` | Characters | First thousand characters of the SQL text for the current cursor. |
| Sorts | `SORTS` | Count | Sum of the number of sorts that were done for all the child cursors. |
| Fetches | `FETCHES` | Count | Number of fetches associated with the SQL statement. |
| Executions | `EXECUTIONS` | Count | Number of executions that took place on this object since it was brought into the library cache. |
| User Executing | `USERS_EXECUTING` | Count | Number of users executing the statement. |
| Parse Calls | `PARSE_CALLS` | Count | Number of parse calls for all cursors with this SQL text and plan. |
| Disk Reads | `DISK_READS` | Count | Number of disk reads for all cursors with this SQL text and plan. |
| Disk Writes | `DIRECT_WRITES` | Count | Number of direct writes for all cursors with this SQL text and plan. |
| Buffer Gets | `BUFFER_GETS` | Count | Number of buffer gets for all cursors with this SQL text and plan. |
| Application Wait Time | `APP_WAIT_TIME` | Count | Application wait time of the statement. |
| Rows Processed | `ROWS_PROCESSED` | Count | Total number of rows the parsed SQL statement returns. |
| Command Type | `COMMAND_TYPE` | Count | Oracle command type of the statement. |
| Optimizer Mode | `OPTIMIZER_MODE` | Characters | Optimizer mode used for the statement. |
| Avg CPU Time | `AVG_CPU_TIME` | Microseconds | Average CPU time used by the cursor for parsing, executing and fetching. |
| Avg Elapsed Time | `AVG_ELAPSED_TIME` | Microseconds | Average elapsed time used by the cursor for parsing, executing and fetching. |
| Hash Value | `HASH_VALUE` | Characters | Hash value of the parent statement in the library cache. |
| Last Active Time | `LASTACTIVETIME` | Characters | Time at which the query plan was last active. |
| Disk Reads Per Exec | `DISK_READS_EXEC` | Count | Sum of the number of disk reads over all child cursors per Execution. |
| Buffer Gets Per Exec | `BUFFER_GETS_EXEC` | Count | Sum of buffer gets over all child cursors per Execution. |
| First Load Time | `FIRST_LOAD_TIME` | Characters | Timestamp of the parent creation time. |
| Runtime Memory | `RUNTIME_MEM` | Count | Fixed amount of memory required during execution of a cursor. If multiple child cursors exist, the fixed sum of all memory required during execution of all the child cursors. |
| Sharable Memory | `SHARABLE_MEM` | Count | Shared memory used by the cursor, summed over all child cursors. |
| Persistent Memory | `PERSISTENT_MEM` | Count | Fixed amount of memory used for the lifetime of an open cursor. |
| Address | `ADDRESS` | Count (reads), Characters (writes) | Address of the handle to the parent cursor. |
| SQL ID | `SQL_ID` | Characters | SQL identifier of the parent cursor in the library cache. |
| USER ID | `USER_ID` | Characters | Oracle user ID. |
| DISK Writes Exec | `DISK_WRITES_EXEC` | Characters | Disk writes per execution. |

### Network connections (7) {#network-connections-7}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Established | `ESTABLISHED` | Count | Number of established connections for a given port. |
| Close Wait | `CLOSE_WAIT` | Count | Number of close\_wait connections for a given port. |
| Sync Sent | `SYN_SENT` | Count | Number of SYN\_SENT connections for the configured port. |
| Time Wait | `TIME_WAIT` | Count | Number of time\_wait connections for a given port. |
| Fin Wait | `FIN_WAIT` | Count | Number of fin\_wait connections for a given port. |
| Sync Receive | `SYN_RCVD` | Count | Number of SYN\_RCVD connections for the configured port. |
| Last Ack | `LAST_ACK` | Count | Total number of TCP connections in the LAST\_ACK state. |

### Logs, files and configuration (12) {#logs-files-and-configuration-12}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Query Key Value | `QUERY_KEY_VALUE` | Text | Result of the configured query, as key-value pairs. |
| Modified Status | `MODIFIED_STATUS` | Count | Whether the configured file was modified in the last interval. |
| Exists | `EXISTS` | Count | Whether the configured file or folder exists. |
| Pattern Found | `PATTERN_FOUND` | Count | Whether the configured pattern appears in the configured file. |
| Key Value | `KEY_VALUE` | Text | Modification status of the Key Value pairs in the configured file. |
| File Watch | `FILE_WATCH` | Text | Monitors file changes in a directory or a specific file. |
| Pattern Based Oracle Errors | `ORA_ERROR` | Count | Errors that match the configured pattern or patterns in the previous interval. |
| Total ORA Errors | `ORA_ERROR_NG` | Count | Total number of ORA- errors in the previous interval. |
| Component Properties | `Component_Properties` | Text | The properties of a component such as its version and configuration. |
| Alert Log Message Count | `ORACLE_ALERT_LOG_MESSAGE_COUNT` | Count | Count of selected alert log message types during the previous hour. |
| Parallel Status | `ORACLE_PARALLEL_STATUS` | Count | Indicates whether parallel execution is enabled. |
| Thread Number | `ORACLE_THREAD_NUMBER` | Count | Redo thread number assigned to the instance. |

### Other KPIs (13) {#other-kpis-13}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| User Rollbacks | `user rollbacks` | Count | Number of times users issue the ROLLBACK statement, or an error occurs during a user's transaction. |
| Config Change Count | `CONFIG_CHG_COUNT` | Count | The total number of configuration changes made. |
| Last Tables Analyzed | `LAST_TABLE_ANALYZED` | Count | The time stamp of the most recent table analysis. |
| Last Index Rebuild | `LAST_INDEX_REBUILD` | Count | The time stamp of the most recent index rebuild. |
| Table Level Locks | `TABLE_LEVEL_LOCKS` | Count | The number of locks being used at the table level. |
| Invalid Objects | `INVALID_OBJECTS` | Count | The number of database objects that are invalid and need recompilation or recreation. |
| LGI Record Count | `LGI_RECORD_COUNT` | Count | The count of LGI (Local Global Identifier) records processed. |
| DB Sequence | `DB_SEQUENCE` | Count | The value of the sequence number of the database. |
| DB Sequence Cyclic | `DB_SEQUENCE_CYCLIC` | Count | The value of the sequence number of the database in a cyclic sequence. |
| Not Initiated | `NOT_INITIATED_COUNT` | Count | Application services not yet initiated. |
| Progress | `INPROGRESS_COUNT` | Count | Application services in progress. |
| Completed | `COMPLETED_COUNT` | Count | Application services completed. |
| Failed Login Count | `ORACLE_FAILED_LOGIN_COUNT` | Count | Failed database login attempts during the previous hour. |

## Related documentation {#related-documentation}

-   [Oracle Database](supported-technologies-oracle-database.md)
-   [Oracle Database — Prerequisites](prereq-db-oracle.md)
-   [Editing Group Values](editing-group-values.md)
-   [Component Agent — Prerequisites](ca-guide-prerequisites.md)
