---
title: "Oracle Database"
description: "Monitor Oracle Database 10.x and above with SQL queries from the Component Agent."
reading_time: 13
updated: "Dec 17, 2026"
updated_iso: "2026-12-17T07:44:17.016Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cd6e9d8c-d3de-440d-b264-d548aa0fedb7"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Oracle | 10.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of these DB servers is using database specific SQL queries triggered from HEAL’s Component Agent. The component agent can reside on the same host, or it can trigger these queries remotely.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Oracle | Bytes Received SQLNet | bytes received via SQL\*Net from client | Total number of bytes received from the client over Oracle Net Services. | Bytes |
| Oracle | Bytes Sent SQLNet | bytes sent via SQL\*Net to client | Total number of bytes sent to the client from the foreground processes. | Bytes |
| Oracle | Current Open Cursors | opened cursors current | The number of cursors that are currently open in the database. | Count |
| Oracle | Cache Hit Ratio | CACHEHITRATIO | Ratio of the number of times an open cursor was found and the number of times a cursor was sought. | Percentage |
| Oracle | Physical Reads | physical reads | Blocks read from disk, including reads into the SGA buffer cache and direct reads into the PGA. This is not the number of I/O requests. | Count |
| Oracle | Physical Writes | physical writes | The number of database blocks written from the System Global Area - SGA buffer cache to disk by Database Writer - DBWR and from the PGA by processes performing direct writes. | Count |
| Oracle | Logical Reads | session logical reads | The number of logical read requests that can be satisfied in the buffer cache or by a physical read. | Count |
| Oracle | User Commits | user commits | Number of user commits. | Count |
| Oracle | User Calls | user calls | Number of user calls, such as login, parse, fetch or execute. | Count |
| Oracle | User Rollbacks | user rollbacks | Number of times users issue the ROLLBACK statement, or an error occurs during a user's transaction. | Count |
| Oracle | Execute Count | execute count | The total number of SQL statement executions (including recursive SQL). | Count |
| Oracle | Number of Sessions | logons cumulative | Total number of logons since the instance started. | Count |
| Oracle | CPU Usage | CPU used when call started | CPU time used by a session from the time a user call starts until it ends. | Milliseconds |
| Oracle | Hard Parse Count | parse count (hard) | Parse calls that missed the shared pool (hard parses). | Count |
| Oracle | Sorts Disk | sorts (disk) | Sort operations that were larger than SORT\_AREA\_SIZE and had to use space on disk. | Count |
| Oracle | Sorts Rows | sorts (rows) | Total number of rows sorted by the system. | Count |
| Oracle | Table Scans Long | table scans (long tables) | Full table scans of long tables, that is tables above the short-table threshold. | Count |
| Oracle | Table Scans Short | table scans (short tables) | Full table scans of short tables, that is tables below the short-table threshold. | Count |
| Oracle | Lock Waits Per Minute | LOCKWAITS | Lock waits per minute. | Count |
| Oracle | Query Key Value | QUERY\_KEY\_VALUE | Result of the configured query, as key-value pairs. | Text |
| Oracle | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| Oracle | Modified Status | MODIFIED\_STATUS | Whether the configured file was modified in the last interval. | Count |
| Oracle | Exists | EXISTS | Whether the configured file or folder exists. | Count |
| Oracle | Pattern Found | PATTERN\_FOUND | Whether the configured pattern appears in the configured file. | Count |
| Oracle | Process Running | PROCESS\_RUNNING | Number of running instances of the configured process. 0 means the process is down. | Count |
| Oracle | Cluster Status | CLUSTER\_STATUS | Current state of the cluster, for example up, down or syncing. | Count |
| Oracle | Config Change Count | CONFIG\_CHG\_COUNT | The total number of configuration changes made. | Count |
| Oracle | Last Tables Analyzed | LAST\_TABLE\_ANALYZED | The time stamp of the most recent table analysis. | Count |
| Oracle | Last Index Rebuild | LAST\_INDEX\_REBUILD | The time stamp of the most recent index rebuild. | Count |
| Oracle | Table Level Locks | TABLE\_LEVEL\_LOCKS | The number of locks being used at the table level. | Count |
| Oracle | Archive Files Count | NO\_ARCHIVE\_FILES | Number of archive files. | Count |
| Oracle | Archive Files Size | ARCHIVEFILE\_SIZE | Total size of the archive files. | Megabytes |
| Oracle | Invalid Objects | INVALID\_OBJECTS | The number of database objects that are invalid and need recompilation or recreation. | Count |
| Oracle | LGI Record Count | LGI\_RECORD\_COUNT | The count of LGI (Local Global Identifier) records processed. | Count |
| Oracle | Long Running Count | LRCOUNT | The count of threads that are currently running for an extended period. | Count |
| Oracle | Holder Wait Sessions Count | HOLDERWAITSESSIONSCOUNT | The number of database sessions waiting for a resource held by another session. | Count |
| Oracle | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file. | Text |
| Oracle | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Oracle | Established | ESTABLISHED | Number of established connections for a given port. | Count |
| Oracle | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port. | Count |
| Oracle | Sync Sent | SYN\_SENT | Number of SYN\_SENT connections for the configured port. | Count |
| Oracle | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port. | Count |
| Oracle | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port. | Count |
| Oracle | Sync Receive | SYN\_RCVD | Number of SYN\_RCVD connections for the configured port. | Count |
| Oracle | Ping Status | PING\_STATUS | IP availability based on ping. | Count |
| Oracle | Established Status | ESTABLISHED\_STATUS | Current status of the established connections. | Count |
| Oracle | Listen Status | LISTEN\_STATUS | Whether the configured port is in the LISTEN state. | Count |
| Oracle | Pattern Based Oracle Errors | ORA\_ERROR | Errors that match the configured pattern or patterns in the previous interval. | Count |
| Oracle | DB Sequence | DB\_SEQUENCE | The value of the sequence number of the database. | Count |
| Oracle | Tablespace Full | TABLESPACE\_FULL | The percentage of the tablespace that is currently full. | Count |
| Oracle | DB Sequence Cyclic | DB\_SEQUENCE\_CYCLIC | The value of the sequence number of the database in a cyclic sequence. | Count |
| Oracle | SQL Text | PHYSICALREADS\_SQL\_TEXT | First thousand characters of the SQL text for the current cursor. | Characters |
| Oracle | Sorts | PHYSICALREADS\_SORTS | Sum of the number of sorts that were done for all the child cursors. | Count |
| Oracle | Fetches | PHYSICALREADS\_FETCHES | Number of fetches associated with the SQL statement. | Count |
| Oracle | Executions | PHYSICALREADS\_EXECUTIONS | Number of executions that took place on this object since it was brought into the library cache. | Count |
| Oracle | User Executing | PHYSICALREADS\_USERS\_EXECUTING | Number of users executing the statement. | Count |
| Oracle | Parse Calls | PHYSICALREADS\_PARSE\_CALLS | Number of parse calls for all cursors with this SQL text and plan. | Count |
| Oracle | Disk Reads | PHYSICALREADS\_DISK\_READS | Number of disk reads for all cursors with this SQL text and plan. | Count |
| Oracle | Disk Writes | PHYSICALREADS\_DIRECT\_WRITES | Number of direct writes for all cursors with this SQL text and plan. | Count |
| Oracle | Buffer Gets | PHYSICALREADS\_BUFFER\_GETS | Number of buffer gets for all cursors with this SQL text and plan. | Count |
| Oracle | Application Wait Time | PHYSICALREADS\_APP\_WAIT\_TIME | Application wait time of the statement. | Count |
| Oracle | Rows Processed | PHYSICALREADS\_ROWS\_PROCESSED | Total number of rows the parsed SQL statement returns. | Count |
| Oracle | Command Type | PHYSICALREADS\_COMMAND\_TYPE | Oracle command type of the statement. | Count |
| Oracle | Optimizer Mode | PHYSICALREADS\_OPTIMIZER\_MODE | Optimizer mode used for the statement. | Characters |
| Oracle | Avg CPU Time | PHYSICALREADS\_AVG\_CPU\_TIME | Average CPU time used by the cursor for parsing, executing and fetching. | Microseconds |
| Oracle | Avg Elapsed Time | PHYSICALREADS\_AVG\_ELAPSED\_TIME | Average elapsed time used by the cursor for parsing, executing and fetching. | Microseconds |
| Oracle | Hash Value | PHYSICALREADS\_HASH\_VALUE | Hash value of the parent statement in the library cache. | Characters |
| Oracle | Last Active Time | PHYSICALREADS\_LASTACTIVETIME | Time at which the query plan was last active. | Characters |
| Oracle | Disk Reads Per Exec | PHYSICALREADS\_DISK\_READS\_EXEC | Sum of the number of disk reads over all child cursors per Execution. | Count |
| Oracle | Buffer Gets Per Exec | PHYSICALREADS\_BUFFER\_GETS\_EXEC | Sum of buffer gets over all child cursors per Execution. | Count |
| Oracle | First Load Time | PHYSICALREADS\_FIRST\_LOAD\_TIME | Timestamp of the parent creation time. | Characters |
| Oracle | Runtime Memory | PHYSICALREADS\_RUNTIME\_MEM | Fixed amount of memory required during execution of a cursor. If multiple child cursors exist, the fixed sum of all memory required during execution of all the child cursors. | Count |
| Oracle | Sharable Memory | PHYSICALREADS\_SHARABLE\_MEM | Shared memory used by the cursor, summed over all child cursors. | Count |
| Oracle | Persistent Memory | PHYSICALREADS\_PERSISTENT\_MEM | Fixed amount of memory used for the lifetime of an open cursor. | Count |
| Oracle | Address | PHYSICALREADS\_ADDRESS | Address of the handle to the parent cursor. | Count |
| Oracle | SQL ID | PHYSICALREADS\_SQL\_ID | SQL identifier of the parent cursor in the library cache. | Characters |
| Oracle | Active Sessions | oracle\_active\_sessions | The number of active user sessions in the system at a given time. | Count |
| Oracle | Inactive Sessions | oracle\_inactive\_sessions | Number of inactive database sessions that are currently open. | Count |
| Oracle | Max Processes | oracle\_max\_processes | The maximum number of processes used by the software. | Count |
| Oracle | Max Sessions | oracle\_max\_sessions | The maximum number of sessions used by the software. | Count |
| Oracle | ASM Used % | asm\_grp\_used\_percentage | Percentage of the ASM disk space in use. | Percentage |
| Oracle | ASM Total In MB | asm\_grp\_total | Total size of the ASM disk space. | Megabytes |
| Oracle | Tablespace Total In MB | tblspc\_grp\_total | The total size of the tablespace in megabytes. | Megabytes |
| Oracle | Tablespace Used % | tblspc\_grp\_used\_percentage | The percentage of the tablespace that is currently in use. | Percentage |
| Oracle | Total ORA Errors | ORA\_ERROR\_NG | Total number of ORA- errors in the previous interval. | Count |
| Oracle | Oracle Process | ORA\_PROCESS | Whether the configured Oracle process is running. | Count |
| Oracle | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| Oracle | Not Initiated | NOT\_INITIATED\_COUNT | Application services not yet initiated. | Count |
| Oracle | Progress | INPROGRESS\_COUNT | Application services in progress. | Count |
| Oracle | Completed | COMPLETED\_COUNT | Application services completed. | Count |
| Oracle | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state. | Count |
| Oracle | USER ID | PHYSICALREADS\_USER\_ID | Oracle user ID. | Characters |
| Oracle | Ora Active Session | ORA\_ACTIVE\_SESSIONS | The number of active user sessions in the system at a given time. | Count |
| Oracle | Ora Inactive Session | ORA\_INACTIVE\_SESSIONS | Number of inactive database sessions that are currently open. | Count |
| Oracle | DB Wait Events | DB\_WAIT\_EVENTS | Database wait events. | Count |
| Oracle | Archieve LogFile GAP | ARCHIEVE\_LOGFILE\_GAP | Gap in the archive log files. | Count |
| Oracle | Undo Log | ORACLE\_UNDO\_LOG\_COUNT | Number of undo records created in the last 1 minute, based on the v$undostat view. | Count |
| Oracle | Redo Log | ORACLE\_REDO\_LOG\_COUNT | Count of redo log entries generated in the last 1 minute, using the v$log\_history view. | Count |
| Oracle | Sys Time Model | ORACLE\_SYS\_TIME\_MODEL | Time model statistics of the instance. | Seconds |
| Oracle | Sys Stats | ORACLE\_SYS\_STATS | System statistics of the instance. | Megabytes |
| Oracle | Pga Stats | ORACLE\_PGA\_STATS | PGA memory statistics. | Megabytes |
| Oracle | Sga Stats | ORACLE\_SGA\_STATS | SGA memory statistics. | Megabytes |
| Oracle | Get | ORACLE\_GET | Latch gets. | Count |
| Oracle | Misses | ORACLE\_MISES | Latch misses. | Count |
| Oracle | Sleeps | ORACLE\_SLEEPS | Latch sleeps. | Count |
| Oracle | Miss Pct | ORACLE\_MISS\_PCT | Latch misses as a percentage of latch gets. | Percentage |
| Oracle | SQL ID | PHYSICALWRITES\_SQL\_ID | SQL identifier of the parent cursor in the library cache. | Characters |
| Oracle | SQL Text | PHYSICALWRITES\_SQL\_TEXT | First thousand characters of the SQL text for the current cursor. | Characters |
| Oracle | Sorts | PHYSICALWRITES\_SORTS | Sum of the number of sorts that were done for all the child cursors. | Count |
| Oracle | Fetches | PHYSICALWRITES\_FETCHES | Number of fetches associated with the SQL statement. | Count |
| Oracle | Executions | PHYSICALWRITES\_EXECUTIONS | Number of executions that took place on this object since it was brought into the library cache. | Count |
| Oracle | User Executing | PHYSICALWRITES\_USERS\_EXECUTING | Number of users executing the statement. | Count |
| Oracle | Parse Calls | PHYSICALWRITES\_PARSE\_CALLS | Number of parse calls for all cursors with this SQL text and plan. | Count |
| Oracle | Disk Reads | PHYSICALWRITES\_DISK\_READS | Number of disk reads for all cursors with this SQL text and plan. | Count |
| Oracle | Disk Writes | PHYSICALWRITES\_DIRECT\_WRITES | Number of direct writes for all cursors with this SQL text and plan. | Count |
| Oracle | Buffer Gets | PHYSICALWRITES\_BUFFER\_GETS | Number of buffer gets for all cursors with this SQL text and plan. | Count |
| Oracle | Application Wait Time | PHYSICALWRITES\_APP\_WAIT\_TIME | Application wait time of the statement. | Count |
| Oracle | Rows Processed | PHYSICALWRITES\_ROWS\_PROCESSED | Total number of rows the parsed SQL statement returns. | Count |
| Oracle | Command Type | PHYSICALWRITES\_COMMAND\_TYPE | Oracle command type of the statement. | Count |
| Oracle | Optimizer Mode | PHYSICALWRITES\_OPTIMIZER\_MODE | Optimizer mode used for the statement. | Characters |
| Oracle | Avg CPU Time | PHYSICALWRITES\_AVG\_CPU\_TIME | Average CPU time used by the cursor for parsing, executing and fetching. | Microseconds |
| Oracle | Avg Elapsed Time | PHYSICALWRITES\_AVG\_ELAPSED\_TIME | Average elapsed time used by the cursor for parsing, executing and fetching. | Microseconds |
| Oracle | Hash Value | PHYSICALWRITES\_HASH\_VALUE | Hash value of the parent statement in the library cache. | Characters |
| Oracle | Last Active Time | PHYSICALWRITES\_LASTACTIVETIME | Time at which the query plan was last active. | Characters |
| Oracle | Disk Reads Per Exec | PHYSICALWRITES\_DISK\_READS\_EXEC | Sum of the number of disk reads over all child cursors per Execution. | Count |
| Oracle | Buffer Gets Per Exec | PHYSICALWRITES\_BUFFER\_GETS\_EXEC | Sum of buffer gets over all child cursors per Execution. | Count |
| Oracle | First Load Time | PHYSICALWRITES\_FIRST\_LOAD\_TIME | Timestamp of the parent creation time. | Characters |
| Oracle | Runtime Memory | PHYSICALWRITES\_RUNTIME\_MEM | Fixed amount of memory required during execution of a cursor. If multiple child cursors exist the fixed sum of all memory required during execution of all the child cursors. | Count |
| Oracle | Sharable Memory | PHYSICALWRITES\_SHARABLE\_MEM | Shared memory used by the cursor, summed over all child cursors. | Count |
| Oracle | Persistent Memory | PHYSICALWRITES\_PERSISTENT\_MEM | Fixed amount of memory used for the lifetime of an open cursor. | Count |
| Oracle | Address | PHYSICALWRITES\_ADDRESS | Address of the handle to the parent cursor. | Characters |
| Oracle | USER ID | PHYSICALWRITES\_USER\_ID | Oracle user ID. | Characters |
| Oracle | DISK Writes Exec | PHYSICALWRITES\_DISK\_WRITES\_EXEC | Disk writes per execution. | Characters |
| Oracle | Cpu Time | process.cpu.time | Total CPU time consumed by the process since it started including user and system CPU time. | Seconds |
| Oracle | Cpu utilization | process.cpu.utilization | CPU usage of the process at the time of measurement. A value of 1 typically represents full utilization of a single CPU core. | Percentage |
| Oracle | Disk | process.disk.io | Disk input/output activity generated by the process, indicating how actively it reads from or writes to disk. | Bytes |
| Oracle | Memory Usage | process.memory.usage | Amount of physical memory (RAM) currently used by the process. | Bytes |
| Oracle | Memory Utilization | process.memory.utilization | Percentage of total system memory consumed by the process. | Percentage |
| Oracle | Virtual Memory | process.memory.virtual | Total virtual memory allocated to the process including mapped files and shared libraries. | Bytes |
| Oracle | Threads | process.threads | Number of active threads currently running within the process. | Count |
| Oracle | Instance Availability | ORACLE\_INSTANCE\_AVAILABILITY | Indicates whether the database instance is open and active. | Count |
| Oracle | Listener Health | ORACLE\_LISTENER\_HEALTH | Indicates whether listener network information is available. | Count |
| Oracle | RAC Node Health | ORACLE\_RAC\_NODE\_HEALTH | Indicates whether a RAC database instance is open and active on a node. | Count |
| Oracle | Active Service Count | ORACLE\_ACTIVE\_SERVICE\_COUNT | Number of active services per instance. | Count |
| Oracle | ASM Instance Status | ORACLE\_ASM\_INSTANCE\_STATUS | Indicates whether the ASM instance is started. | Count |
| Oracle | Host CPU Utilization | ORACLE\_HOST\_CPU\_UTILIZATION\_PERCENT | Host CPU utilization as measured by Oracle. | Percentage |
| Oracle | Active Sessions | ORACLE\_ACTIVE\_SESSIONS\_DATA | Number of active user sessions. | Count |
| Oracle | System Time Model | ORACLE\_SYS\_TIME\_MODEL\_DATA | Oracle system time-model statistics by statistic name. | Seconds |
| Oracle | SQL Average Response Time | ORACLE\_sql\_avg\_response\_time\_ms | Average SQL elapsed time per execution. | Milliseconds |
| Oracle | Wait Event Total Waits | ORACLE\_WAIT\_EVENT\_TOTAL\_WAITS | Total waits for non-idle wait events. | Count |
| Oracle | Wait Event Total Seconds | ORACLE\_WAIT\_EVENT\_TOTAL\_SECONDS | Accumulated wait time for non-idle events. | Seconds |
| Oracle | Wait Event Average Time | ORACLE\_WAIT\_EVENT\_AVG\_MS | Average wait time per non-idle event. | Milliseconds |
| Oracle | Blocking Session | ORACLE\_BLOCKING\_SESSION | Waiting duration and details of sessions blocked by another session. | Seconds |
| Oracle | Deadlock Count | ORACLE\_DEADLOCK\_COUNT | Cumulative number of database deadlocks. | Count |
| Oracle | Current User Sessions | ORACLE\_CURRENT\_USER\_SESSIONS | Number of current user sessions per instance. | Count |
| Oracle | Redo Bytes Generated | ORACLE\_REDO\_BYTES\_GENERATED | Cumulative redo bytes generated by the instance. | Bytes |
| Oracle | Log File Sync Total Waits | ORACLE\_LOG\_FILE\_SYNC\_TOTAL\_WAITS | Total number of log file sync waits. | Count |
| Oracle | Log File Sync Total Seconds | ORACLE\_LOG\_FILE\_SYNC\_TOTAL\_SECONDS | Accumulated log file sync wait time. | Seconds |
| Oracle | Log File Sync Average Wait | ORACLE\_LOG\_FILE\_SYNC\_AVG\_MS | Average log file sync wait time. | Milliseconds |
| Oracle | Physical Reads | ORACLE\_PHYSICAL\_READS | Cumulative physical read operations. | Count |
| Oracle | Physical Writes | ORACLE\_PHYSICAL\_WRITES | Cumulative physical write operations. | Count |
| Oracle | Physical Read Bytes | ORACLE\_PHYSICAL\_READ\_BYTES | Cumulative bytes read from physical storage. | Bytes |
| Oracle | Physical Write Bytes | ORACLE\_PHYSICAL\_WRITE\_BYTES | Cumulative bytes written to physical storage. | Bytes |
| Oracle | Long Running Session Duration | ORACLE\_LONG\_RUNNING\_SESSION\_SECONDS | Elapsed execution time of long-running active user sessions. | Seconds |
| Oracle | Buffer Cache Hit Ratio | ORACLE\_BUFFER\_CACHE\_HIT\_RATIO\_PERCENT | Database buffer cache hit ratio. | Percentage |
| Oracle | Library Cache Get Hit Ratio | ORACLE\_LIBRARY\_CACHE\_GET\_HIT\_RATIO\_PERCENT | Library cache get hit ratio by namespace. | Percentage |
| Oracle | Library Cache Pin Hit Ratio | ORACLE\_LIBRARY\_CACHE\_PIN\_HIT\_RATIO\_PERCENT | Library cache pin hit ratio by namespace. | Percentage |
| Oracle | PGA Memory Bytes | ORACLE\_PGA\_MEMORY\_BYTES | PGA memory statistics in bytes. | Bytes |
| Oracle | PGA Memory MB | ORACLE\_PGA\_MEMORY\_MB | PGA memory statistics in megabytes. | MB |
| Oracle | SGA Allocated Bytes | ORACLE\_SGA\_ALLOCATED\_BYTES | SGA allocated memory in bytes. | Bytes |
| Oracle | SGA Allocated MB | ORACLE\_SGA\_ALLOCATED\_MB | SGA allocated memory in megabytes. | MB |
| Oracle | RAC Global Cache Total Waits | ORACLE\_RAC\_GLOBAL\_CACHE\_TOTAL\_WAITS | Total RAC global cache and GES waits. | Count |
| Oracle | RAC Global Cache Total Wait Seconds | ORACLE\_RAC\_GLOBAL\_CACHE\_TOTAL\_WAIT\_SECONDS | Accumulated RAC global cache wait time. | Seconds |
| Oracle | RAC Global Cache Average Wait | ORACLE\_RAC\_GLOBAL\_CACHE\_AVG\_WAIT\_MS | Average RAC global cache wait time. | Milliseconds |
| Oracle | Cache Fusion Total Waits | ORACLE\_CACHE\_FUSION\_TOTAL\_WAITS | Total cache fusion waits for global cache events. | Count |
| Oracle | Cache Fusion Total Wait Seconds | ORACLE\_CACHE\_FUSION\_TOTAL\_WAIT\_SECONDS | Accumulated cache fusion wait time. | Seconds |
| Oracle | Cache Fusion Average Wait | ORACLE\_CACHE\_FUSION\_AVG\_WAIT\_MS | Average cache fusion wait time. | Milliseconds |
| Oracle | RAC Active User Sessions | ORACLE\_RAC\_ACTIVE\_USER\_SESSIONS | Active user sessions per RAC instance. | Count |
| Oracle | RAC Active Waiting Sessions | ORACLE\_RAC\_ACTIVE\_WAITING\_SESSIONS | Active sessions waiting on non-idle events per RAC instance. | Count |
| Oracle | ASM Average Read Latency | ORACLE\_ASM\_AVG\_READ\_LATENCY\_MS | Average ASM disk read latency. | Milliseconds |
| Oracle | ASM Average Write Latency | ORACLE\_ASM\_AVG\_WRITE\_LATENCY\_MS | Average ASM disk write latency. | Milliseconds |
| Oracle | ASM Disk Reads | ORACLE\_ASM\_DISK\_READS | Cumulative ASM disk read operations. | Count |
| Oracle | ASM Disk Writes | ORACLE\_ASM\_DISK\_WRITES | Cumulative ASM disk write operations. | Count |
| Oracle | ASM Disk Bytes Read | ORACLE\_ASM\_DISK\_BYTES\_READ | Cumulative bytes read by ASM disks. | Bytes |
| Oracle | ASM Disk Bytes Written | ORACLE\_ASM\_DISK\_BYTES\_WRITTEN | Cumulative bytes written by ASM disks. | Bytes |
| Oracle | DB Small Read Requests | ORACLE\_DB\_IO\_SMALL\_READ\_REQUESTS | Number of small database read requests. | Count |
| Oracle | DB Small Write Requests | ORACLE\_DB\_IO\_SMALL\_WRITE\_REQUESTS | Number of small database write requests. | Count |
| Oracle | DB Large Read Requests | ORACLE\_DB\_IO\_LARGE\_READ\_REQUESTS | Number of large database read requests. | Count |
| Oracle | DB Large Write Requests | ORACLE\_DB\_IO\_LARGE\_WRITE\_REQUESTS | Number of large database write requests. | Count |
| Oracle | DB Small Read MB | ORACLE\_DB\_IO\_SMALL\_READ\_MB | Volume of small database reads. | MB |
| Oracle | DB Small Write MB | ORACLE\_DB\_IO\_SMALL\_WRITE\_MB | Volume of small database writes. | MB |
| Oracle | DB Large Read MB | ORACLE\_DB\_IO\_LARGE\_READ\_MB | Volume of large database reads. | MB |
| Oracle | DB Large Write MB | ORACLE\_DB\_IO\_LARGE\_WRITE\_MB | Volume of large database writes. | MB |
| Oracle | Commit Total Waits | ORACLE\_COMMIT\_TOTAL\_WAITS | Total log file sync waits associated with commits. | Count |
| Oracle | Commit Total Wait Seconds | ORACLE\_COMMIT\_TOTAL\_WAIT\_SECONDS | Accumulated log file sync wait time associated with commits. | Seconds |
| Oracle | Commit Average Wait | ORACLE\_COMMIT\_AVG\_WAIT\_MS | Average log file sync wait time associated with commits. | Milliseconds |
| Oracle | SQL Executions | ORACLE\_sql\_executions | Number of executions for each SQL statement. | Count |
| Oracle | SQL Elapsed Time | ORACLE\_sql\_elapsed\_seconds | Cumulative elapsed execution time for each SQL statement. | Seconds |
| Oracle | SQL CPU Time | ORACLE\_sql\_cpu\_seconds | Cumulative CPU execution time for each SQL statement. | Seconds |
| Oracle | SQL Disk Reads | ORACLE\_sql\_disk\_reads | Disk reads performed by each SQL statement. | Count |
| Oracle | SQL Buffer Gets | ORACLE\_sql\_buffer\_gets | Buffer gets performed by each SQL statement. | Count |
| Oracle | SQL Rows Processed | ORACLE\_sql\_rows\_processed | Rows processed by each SQL statement. | Count |
| Oracle | Tablespace Used Space | ORACLE\_TBLSPC\_GRP\_USED\_BYTES | Used tablespace space based on the supplied usage metric. | Bytes |
| Oracle | Archive Log Count | ORACLE\_ARCHIVE\_LOG\_COUNT | Number of completed archive logs by thread and destination. | Count |
| Oracle | Archive Log Size | ORACLE\_ARCHIVE\_LOG\_SIZE\_MB | Total size of completed archive logs. | MB |
| Oracle | FRA Space Limit | ORACLE\_FRA\_SPACE\_LIMIT\_MB | Configured recovery file destination space limit. | MB |
| Oracle | FRA Space Used | ORACLE\_FRA\_SPACE\_USED\_MB | Space used in the fast recovery area. | MB |
| Oracle | FRA Reclaimable Space | ORACLE\_FRA\_RECLAIMABLE\_MB | Reclaimable space in the fast recovery area. | MB |
| Oracle | FRA Space Used Percentage | ORACLE\_FRA\_SPACE\_USED\_PERCENT | Percentage of recovery area space used. | Percentage |
| Oracle | FRA Number of Files | ORACLE\_FRA\_NUMBER\_OF\_FILES | Number of files in the fast recovery area. | Count |
| Oracle | ASM Disk Group Availability | ORACLE\_ASM\_DISKGROUP\_AVAILABILITY | Indicates whether the ASM disk group is mounted. | Count |
| Oracle | ASM Space Utilization | ORACLE\_ASM\_SPACE\_UTILIZATION\_PERCENT | Percentage of total ASM disk group space used. | Percentage |
| Oracle | ASM Free Space Percentage | ORACLE\_ASM\_FREE\_SPACE\_PERCENT | Percentage of free ASM disk group space. | Percentage |
| Oracle | Total User Sessions | ORACLE\_TOTAL\_USER\_SESSIONS | Total number of user sessions per instance. | Count |
| Oracle | Inactive Sessions | ORACLE\_INACTIVE\_SESSIONS\_DATA | Number of inactive user sessions per instance. | Count |
| Oracle | Long Query Elapsed Time | ORACLE\_LONG\_QUERY\_ELAPSED\_SECONDS | Elapsed execution time for active queries exceeding the configured duration. | Seconds |
| Oracle | Failed Login Count | ORACLE\_FAILED\_LOGIN\_COUNT | Failed database login attempts during the previous hour. | Count |
| Oracle | Database Primary Role | ORACLE\_DB\_ROLE\_PRIMARY | Indicates whether the database is operating in the primary role. | Count |
| Oracle | Database Physical Standby Role | ORACLE\_DB\_ROLE\_PHYSICAL\_STANDBY | Indicates whether the database is operating as a physical standby. | Count |
| Oracle | Database Open Read Write | ORACLE\_DB\_OPEN\_READ\_WRITE | Indicates whether the database is open in read-write mode. | Count |
| Oracle | Data Guard Recovery Process Running | ORACLE\_DG\_RECOVERY\_PROCESS\_RUNNING | Indicates whether the managed recovery process is running in an expected status. | Count |
| Oracle | Data Guard Archive Process Count | ORACLE\_DG\_ARCHIVE\_PROCESS\_COUNT | Number of Data Guard archive processes. | Count |
| Oracle | Data Guard Transport Lag | ORACLE\_DG\_TRANSPORT\_LAG\_SECONDS | Time delay in transporting redo to the standby database. | Seconds |
| Oracle | Data Guard Apply Lag | ORACLE\_DG\_APPLY\_LAG\_SECONDS | Time delay in applying redo on the standby database. | Seconds |
| Oracle | FRA Total Space | ORACLE\_FRA\_TOTAL\_MB | Total configured fast recovery area space. | MB |
| Oracle | FRA Used Space | ORACLE\_FRA\_USED\_MB | Used fast recovery area space. | MB |
| Oracle | FRA Remaining Space | ORACLE\_FRA\_REMAINING\_MB | Remaining fast recovery area space. | MB |
| Oracle | FRA Used Percentage | ORACLE\_FRA\_USED\_PERCENT | Percentage of fast recovery area space used. | Percentage |
| Oracle | ASM Total Space | ORACLE\_ASM\_TOTAL\_MB | Total ASM disk group capacity. | MB |
| Oracle | ASM Free Space | ORACLE\_ASM\_FREE\_MB | Available free space in ASM disk groups. | MB |
| Oracle | ASM Usable File Space | ORACLE\_ASM\_USABLE\_FILE\_MB | Usable file space available in ASM disk groups. | MB |
| Oracle | ASM Rebalance Active Count | ORACLE\_ASM\_REBALANCE\_ACTIVE\_COUNT | Number of active ASM rebalance operations. | Count |
| Oracle | ASM Rebalance Progress | ORACLE\_ASM\_REBALANCE\_PROGRESS\_PERCENT | Percentage completion of ASM rebalance operations. | Percentage |
| Oracle | ASM Rebalance Estimated Time | ORACLE\_ASM\_REBALANCE\_ESTIMATED\_MINUTES | Estimated remaining time for ASM rebalance operations. | Minutes |
| Oracle | Blocking Session Relationship | ORACLE\_BLOCKING\_SESSION\_RELATIONSHIP | Identifies relationships between blocked sessions and their blocking sessions. | Count |
| Oracle | ASM Disk Group Mounted | ORACLE\_ASM\_DISKGROUP\_MOUNTED | Indicates whether an ASM disk group is mounted. | Count |
| Oracle | ASM Disk Online Normal | ORACLE\_ASM\_DISK\_ONLINE\_NORMAL | Indicates whether an ASM disk is online and in normal state. | Count |
| Oracle | Archive Destination Valid | ORACLE\_ARCHIVE\_DEST\_VALID | Indicates whether the archive destination status is valid. | Count |
| Oracle | Archive Destination Valid Now | ORACLE\_ARCHIVE\_DEST\_VALID\_NOW | Indicates whether the archive destination is currently valid. | Count |
| Oracle | Archive Destination Error Free | ORACLE\_ARCHIVE\_DEST\_ERROR\_FREE | Indicates whether the archive destination has no reported error. | Count |
| Oracle | Data Guard MRP Process Present | ORACLE\_DG\_MRP\_PROCESS\_PRESENT | Indicates whether the managed recovery process is present. | Count |
| Oracle | Data Guard MRP Applying Log | ORACLE\_DG\_MRP\_APPLYING\_LOG | Indicates whether the managed recovery process is applying a log. | Count |
| Oracle | Data Guard MRP Waiting for Log | ORACLE\_DG\_MRP\_WAITING\_FOR\_LOG | Indicates whether the managed recovery process is waiting for a log. | Count |
| Oracle | Alert Log Message Count | ORACLE\_ALERT\_LOG\_MESSAGE\_COUNT | Count of selected alert log message types during the previous hour. | Count |
| Oracle | Instance Role Status | ORACLE\_INSTANCE\_ROLE\_STATUS | Indicates whether the instance role is primary or secondary. | Count |
| Oracle | Parallel Status | ORACLE\_PARALLEL\_STATUS | Indicates whether parallel execution is enabled. | Count |
| Oracle | Thread Number | ORACLE\_THREAD\_NUMBER | Redo thread number assigned to the instance. | Count |
| Oracle | Instance Uptime Hours | ORACLE\_INSTANCE\_UPTIME\_HOURS | Elapsed hours since the instance startup. | Hours |
| Oracle | DB CPU Time Microseconds | ORACLE\_DB\_CPU\_TIME\_MICROSECONDS | Cumulative DB CPU and DB time values from the Oracle time model. | Microseconds |
| Oracle | Library Cache Reloads | ORACLE\_LIBRARY\_CACHE\_RELOADS | Library cache reload counts by namespace. | Count |
| Oracle | Library Cache Invalidations | ORACLE\_LIBRARY\_CACHE\_INVALIDATIONS | Library cache invalidation counts by namespace. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-oracle.md)
-   [Supported technology](supported-technologies-oracle-database.md)
-   [Oracle Database Process Monitoring](oracle-database-process-monitoring.md)
