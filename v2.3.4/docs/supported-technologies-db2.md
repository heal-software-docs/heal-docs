---
title: "IBM DB2"
description: "Supported DB2 versions and how the Component Agent monitors them with SQL queries."
reading_time: 3
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.185Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a3d2c485-e382-49f6-a882-d77a9ce568c5"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | DB2 | 10.5 and 11.x |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of these DB servers is using database specific SQL queries triggered from HEAL’s Component Agent. The component agent can reside on the same host, or it can trigger these queries remotely.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| DB2 | Application Connected | APPLICATION\_CONNECTED | indicates whether an application is currently connected | Count |
| DB2 | Application Executing | APPLICATION\_EXECUTING | indicates whether an application is currently executing | Count |
| DB2 | Total Connection | TOTAL\_CONNECTION | New Connects Per Minute | Count |
| DB2 | Asynchronous Write | ASYNCHRONOUS\_WRITE | measures the number of asynchronous writes made to the disk per second. | Percentage |
| DB2 | Synchrounous Read | SYNCHROUNOUS\_READ | Number of synchronous read operations. | Percentage |
| DB2 | Logical Physical Read | LOGICAL\_PHYSICAL\_READ | Logical and Physical Read Rate Per Minute | Minutes |
| DB2 | Buffer Hit Ratio | BUFFER\_HIT\_RATIO | The percentage of requests that can be served by accessing data from the buffer rather than disk. | Percentage |
| DB2 | Buffer Data Hit | BUFFER\_DATA\_HIT | Number of times the database accessed the buffer cache to read data. | Percentage |
| DB2 | Buffer Index Hit | BUFFER\_INDEX\_HIT | Number of times the database accessed the buffer cache to read index information. | Percentage |
| DB2 | Threshold Cleaner Ratio | THRESHOLD\_CLEANER\_RATIO | Average number of logical index reads per transaction from the buffer pool. | Percentage |
| DB2 | Victim Clean Ratio | VICTIM\_CLEAN\_RATIO | Average number of logical reads per transaction from the buffer pool. | Percentage |
| DB2 | Buffpool Logical Index Read per Transaction | BUFFPOOL\_LOGICAL\_INDEX\_READ\_PER\_TXN | Average number of logical index reads per transaction from the buffer pool. | Count |
| DB2 | Buffpool Logical Read per Transaction | BUFFPOOL\_LOGICAL\_READ\_PER\_TXN | Average number of logical reads per transaction from the buffer pool. | Count |
| DB2 | Sorts per Transaction | SORTS\_PER\_TXN | Average number of rows sorted per transaction. | Count |
| DB2 | Data Manipulation Statement Per Transaction | DATA\_MANIPULATION\_STMT\_PER\_TXN | Data Manipulation Language Statements per Transaction | Count |
| DB2 | SQL Statements per Transaction | SIUD\_SQL\_STMTS\_TXN | Select/Insert/Update/Delete Statements per Transaction | Count |
| DB2 | Select Statements per Transaction | SELECT\_STMTS\_TXN | the number of select statements executed per transaction. | Count |
| DB2 | Transactions per Minute | TRANSACTIONS | Number of transactions processed by the system per minute. | Count |
| DB2 | Elapsed Execution Time | ELAPSED\_EXEC\_TIME | the elapsed time for the execution of a statement or a transaction. | Minutes |
| DB2 | Locks Held | LOCKS\_HELD | the number of locks currently held by the transactions. | Count |
| DB2 | Lock Waits | LOCK\_WAITS | the number of transactions waiting for a lock. | Count |
| DB2 | Lock Wait Time | LOCK\_WAIT\_TIME | the total amount of time that transactions waited for locks. | Milliseconds |
| DB2 | Lock List In Use | LOCK\_LIST\_IN\_USE | the number of locks that are currently in use by the transactions. | Bytes |
| DB2 | Deadlocks | DEADLOCKS | Number of database transactions that are blocked by one another. | Count |
| DB2 | Query Key Value | QUERY\_KEY\_VALUE | KPI shows query data in key value pair | Text |
| DB2 | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| DB2 | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| DB2 | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| DB2 | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| DB2 | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| DB2 | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| DB2 | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| DB2 | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| DB2 | Established | ESTABLISHED | Number of established connections for a given port | Count |
| DB2 | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| DB2 | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| DB2 | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| DB2 | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| DB2 | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| DB2 | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| DB2 | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| DB2 | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| DB2 | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| DB2 | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| DB2 | Long Running Queries | DB2\_LONG\_RUNNNING\_QUERIES | Queries running for longer than 2 hours | Count |
| DB2 | Table Space Util Not Normal | DB2\_TBSP\_STATE\_NOT\_NORMAL | Number of table spaces which are in not normal state | Count |
| DB2 | Application Name | DB2\_APPLICATION\_NAME | Application Name | Characters |
| DB2 | Application Handle | DB2\_APPLICATION\_HANDLE | Application Handle | Count |
| DB2 | Application ID | DB2\_APPLICATION\_ID | Application ID | Characters |
| DB2 | Session Auth ID | DB2\_SESSION\_AUTH\_ID | Session Authorization ID | Characters |
| DB2 | Statement Text | DB2\_STMT\_TEXT | SQL Statement Text | Characters |
| DB2 | Total CPU Time | DB2\_TOTAL\_CPU\_MS | Total CPU Time | Count |
| DB2 | Elapsed Time | DB2\_ELAPSED\_TIME\_SEC | The time elapsed since this activity began in seconds. The value of this column is null when an activity has entered the system but is in a queue and has not started running | Count |
| DB2 | Activity State | DB2\_ACTIVITY\_STATE | Activity State | Characters |
| DB2 | Activity Type | DB2\_ACTIVITY\_TYPE | Activity Type | Characters |
| DB2 | Connections | DB2\_APP\_CONN\_PER\_USER | Number of connections used by Users per Application | Count |
| DB2 | Agents | DB2\_APP\_AGENTS\_PER\_USER | Number of connections used by Agents per Application | Count |
| DB2 | Rollback Statements | DB2\_ROLLBACK\_SQL\_STMTS | Rollback statements count in last minute | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-db2.md)
-   [Control Center configuration](supporting-db2-component.md)
-   [Supported technology](supported-technologies-db2.md)
