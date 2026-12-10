---
title: "MySQL"
description: "Monitor MySQL 5.1.x and above with SQL queries from the Component Agent."
reading_time: 6
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.354Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dba6bf8f-5b67-4826-8afa-3c08c98fe909"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | MySQL | 5.1.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of these DB servers is using database specific SQL queries triggered from HEAL’s Component Agent. The component agent can reside on the same host, or it can trigger these queries remotely.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| MySQL | Open Tables | Open\_tables | The number of currently open tables. | Count |
| MySQL | Threads Connected | Threads\_connected | The number of currently open connections. | Count |
| MySQL | Threads Running | Threads\_running | The current number of threads that are not sleeping. | Count |
| MySQL | Innodb BufferPool Pages Total | Innodb\_buffer\_pool\_pages\_total | The total size of buffer pool in pages. Added in MySQL 5.0.2 | Count |
| MySQL | Innodb BufferPool Wait Free | Innodb\_buffer\_pool\_wait\_free | Total number of waiting instances before writing to the InnoDB buffer pool. | Count |
| MySQL | Table Locks Waited | Table\_locks\_waited | Number of times the table locks could not be acquired immediately and a wait was needed since the last collection. | Count |
| MySQL | Bytes Received Client | Bytes\_received | Number of bytes received from all clients since the last collection. | Bytes |
| MySQL | Bytes Sent Client | Bytes\_sent | Total number of bytes sent to the client from the foreground processes | Bytes |
| MySQL | Com Statement Execute | Com\_stmt\_execute | Number of Execute queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| MySQL | Com Statement Prepare | Com\_stmt\_prepare | Number of Prepare queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| MySQL | Com Statement Fetch | Com\_stmt\_fetch | Number of Fetch queries issued per interval. This includes both successful and unsuccessful queries. The Com\_stmt\_xxx status variables were added in 5.0.8: | Count |
| MySQL | Connections | Connections | Number of connection attempts (successful or not) to the MySQL server since the last collection. | Count |
| MySQL | Created tmp Files | Created\_tmp\_files | Number of temporary files MySQL has created since the last collection. | Count |
| MySQL | Created tmp Tables | Created\_tmp\_tables | Number of in-memory temporary tables created automatically by the server while executing statements since the last collection. | Count |
| MySQL | Handler Commit | Handler\_commit | Number of internal COMMIT statements since the last collection. | Count |
| MySQL | Handler Rollback | Handler\_rollback | Number of requests for a storage engine to perform a rollback operation since the last collection. | Count |
| MySQL | Innodb Log Writes | Innodb\_log\_writes | Number of physical writes to the log file since last collection. Added in MySQL 5.0.2 | Count |
| MySQL | Innodb Rows Deleted | Innodb\_rows\_deleted | Number of rows deleted from InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| MySQL | Innodb Rows Inserted | Innodb\_rows\_inserted | Number of rows inserted into InnoDB tables since the last collection. Added in MySQL 5.0.2 | Count |
| MySQL | Innodb Rows Read | Innodb\_rows\_read | Number of rows read from InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| MySQL | Innodb Rows Updated | Innodb\_rows\_updated | Number of rows updated in InnoDB tables since the last collection. Added in MySQL 5.0.2. | Count |
| MySQL | Questions | Questions | Number of statements that clients have sent to the server since the last collection. | Count |
| MySQL | Slow Queries | Slow\_queries | Number of queries that have taken more than long query time seconds since the last collection. | Count |
| MySQL | Query Key Value | QUERY\_KEY\_VALUE | KPI shows query data in key value pair | Text |
| MySQL | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| MySQL | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| MySQL | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| MySQL | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| MySQL | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| MySQL | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| MySQL | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| MySQL | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| MySQL | Established | ESTABLISHED | Number of established connections for a given port | Count |
| MySQL | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| MySQL | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| MySQL | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| MySQL | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| MySQL | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| MySQL | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| MySQL | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| MySQL | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| MySQL | Slave IO Running | SLAVE\_SYNC\_STATUS | Whether the I/O thread is started and has connected successfully to the source | Count |
| MySQL | Seconds Behind Master | SECONDS\_BEHIND\_MASTER | The number of seconds that the replication SQL thread is behind processing the sources binary log. A high number (or an increasing one) can indicate that the replica is unable to handle events from the source in a timely fashion | Count |
| MySQL | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| MySQL | Queries | mysql\_query\_count | Number of queries executed. | Count |
| MySQL | Avg Runtime | myql\_average\_runtime | the average time it takes for a backup or recovery operation to complete. | Count |
| MySQL | Mysql Errors | mysql\_errors | Number of errors in schema. | Count |
| MySQL | Digest Text | MYSQL\_DIGEST\_TEXT | The unique identifier for a digest of a resource or object. | Text |
| MySQL | Count Star | MYSQL\_COUNT\_STAR | The total number of rows returned by a query. | Count |
| MySQL | Sum Timer Wait | MYSQL\_SUM\_TIMER\_WAIT | The total wait time of the summarized timed wait events. | Milliseconds |
| MySQL | Min Timer Wait | MYSQL\_MIN\_TIMER\_WAIT | The minimum wait time of the summarized timed wait events. | Milliseconds |
| MySQL | Avg Timer Wait | MYSQL\_AVG\_TIMER\_WAIT | The average time spent waiting for a timer event to be triggered. | Milliseconds |
| MySQL | Max Timer Wait | MYSQL\_MAX\_TIMER\_WAIT | The maximum wait time of the summarized timed wait events. | Milliseconds |
| MySQL | Sum Lock Time | MYSQL\_SUM\_LOCK\_TIME | Sum of the LOCK\_TIME column in the events\_statements\_current table. | Milliseconds |
| MySQL | Sum Errors | MYSQL\_SUM\_ERRORS | Sum of the ERRORS column in the events\_statements\_current table. | Count |
| MySQL | Sum Warnings | MYSQL\_SUM\_WARNINGS | Sum of the WARNINGS column in the events\_statements\_current table. | Count |
| MySQL | Sum Rows Affected | MYSQL\_SUM\_ROWS\_AFFECTED | Sum of the ROWS\_AFFECTED column in the events\_statements\_current table. | Count |
| MySQL | Sum Rows Sent | MYSQL\_SUM\_ROWS\_SENT | Sum of the ROWS\_SENT column in the events\_statements\_current table. | Count |
| MySQL | Sum Rows Examined | MYSQL\_SUM\_ROWS\_EXAMINED | Sum of the ROWS\_EXAMINED column in the events\_statements\_current table. | Count |
| MySQL | Sum Created Temp Disk Tables | MYSQL\_SUM\_CREATED\_TMP\_DISK\_TABLES | Sum of the CREATED\_TMP\_DISK\_TABLES column in the events\_statements\_current table. | Count |
| MySQL | Sum Created Temp Tables | MYSQL\_SUM\_CREATED\_TMP\_TABLES | Sum of the CREATED\_TMP\_TABLES column in the events\_statements\_current table. | Count |
| MySQL | Sum Select Full Join | MYSQL\_SUM\_SELECT\_FULL\_JOIN | Sum of the SELECT\_FULL\_JOIN column in the events\_statements\_current table. | Count |
| MySQL | Sum Select Full Range Join | MYSQL\_SUM\_SELECT\_FULL\_RANGE\_JOIN | Sum of the SELECT\_FULL\_RANGE\_JOIN column in the events\_statements\_current table. | Count |
| MySQL | Sum Select Range | MYSQL\_SUM\_SELECT\_RANGE | Sum of the SELECT\_RANGE column in the events\_statements\_current table. | Count |
| MySQL | Sum Select Range Check | MYSQL\_SUM\_SELECT\_RANGE\_CHECK | Sum of the SELECT\_RANGE\_CHECK column in the events\_statements\_current table. | Count |
| MySQL | Sum select Scan | MYSQL\_SUM\_SELECT\_SCAN | Sum of the SELECT\_SCAN column in the events\_statements\_current table. | Count |
| MySQL | Sum Sort Merge Passes | MYSQL\_SUM\_SORT\_MERGE\_PASSES | Sum of the SORT\_MERGE\_PASSES column in the events\_statements\_current table. | Count |
| MySQL | Sum Sort Range | MYSQL\_SUM\_SORT\_RANGE | Sum of the SORT\_RANGE column in the events\_statements\_current table. | Count |
| MySQL | Sum Sort Rows | MYSQL\_SUM\_SORT\_ROWS | Sum of the SORT\_ROWS column in the events\_statements\_current table. | Count |
| MySQL | Sum Sort Scan | MYSQL\_SUM\_SORT\_SCAN | Sum of the SORT\_SCAN column in the events\_statements\_current table. | Count |
| MySQL | Sum No Index Used | MYSQL\_SUM\_NO\_INDEX\_USED | Sum of the NO\_INDEX\_USED column in the events\_statements\_current table. | Count |
| MySQL | Sum No Good Index Used | MYSQL\_SUM\_NO\_GOOD\_INDEX\_USED | Sum of the NO\_GOOD\_INDEX\_USED column in the events\_statements\_current table. | Count |
| MySQL | First Seen | MYSQL\_FIRST\_SEEN | Tracks the first time an event or data is seen by the system. | timestamp |
| MySQL | Last Seen | MYSQL\_LAST\_SEEN | Time at which the digest was most recently seen. | timestamp |
| MySQL | Quantile 95 | MYSQL\_QUANTILE\_95 | 'The 95th percentile of the statement latency, in picoseconds. This percentile is a high estimate, computed from the histogram data collected. In other words, for a given digest, 95% of the statements measured have a latency lower than QUANTILE\_95.' | Count |
| MySQL | Quantile 99 | MYSQL\_QUANTILE\_99 | 'The 99th percentile of the statement latency, in picoseconds. This percentile is a high estimate, computed from the histogram data collected. In other words, for a given digest, 99% of the statements measured have a latency lower than QUANTILE\_90.' | Count |
| MySQL | Quantile 999 | MYSQL\_QUANTILE\_999 | 'The 99.9th percentile of the statement latency, in picoseconds. This percentile is a high estimate, computed from the histogram data collected. In other words, for a given digest, 99.9% of the statements measured have a latency lower than QUANTILE\_99.9.' | Count |
| MySQL | Query Sample Text | MYSQL\_QUERY\_SAMPLE\_TEXT | 'A sample SQL statement that produces the digest value in the row. This column enables applications to access, for a given digest value, a statement actually seen by the server that produces that digest. One use for this might be to run EXPLAIN on the statement to examine the execution plan for a representative statement associated with a frequently occurring digest.' | Text |
| MySQL | Sample Seen | MYSQL\_QUERY\_SAMPLE\_SEEN | A timestamp indicating when the statement in the QUERY\_SAMPLE\_TEXT column was seen. | timestamp |
| MySQL | Query Sample Timer Wait | MYSQL\_QUERY\_SAMPLE\_TIMER\_WAIT | The wait time for the sample statement in the QUERY\_SAMPLE\_TEXT column. | Count |
| MySQL | Schema Name | MYSQL\_SCHEMA\_NAME | Database name.Records are summarised together with DIGEST. | Text |
| MySQL | DIGEST | MYSQL\_DIGEST | Performance Schema digest. Records are summarised together with SCHEMA NAME. | Text |
| MySQL | DB Availability | MySQL\_Availability | Availability of the MySQL database | Count |
| MySQL | Threads connected | MySQL\_Connections\_Threads\_connected | Number of currently open connections | Count |
| MySQL | Aborted clients | MySQL\_Connections\_Aborted\_clients | Connections aborted due to client error | Count |
| MySQL | Aborted connects | MySQL\_Connections\_Aborted\_connects | Failed connection attempts | Count |
| MySQL | Connections | MySQL\_Connections\_Total | Total number of MySQL connections (includes all states) | Count |
| MySQL | Calls per Minute | MySQL\_Performance\_Calls\_per\_minute | Number of SQL calls per minute | Count |
| MySQL | Time Spent in Executions (s) | MySQL\_Performance\_Execution\_Time | Time spent on SQL executions | Seconds |
| MySQL | Questions | MySQL\_Performance\_Questions | Number of SQL statements executed | Count |
| MySQL | Com select | MySQL\_Query\_Com\_select | SELECT statements executed | Count |
| MySQL | Com insert | MySQL\_Query\_Com\_insert | INSERT statements executed | Count |
| MySQL | Com update | MySQL\_Query\_Com\_update | UPDATE statements executed | Count |
| MySQL | Com delete | MySQL\_Query\_Com\_delete | DELETE statements executed | Count |
| MySQL | Innodb rows inserted | MySQL\_Query\_Innodb\_rows\_inserted | Rows inserted into InnoDB tables | Count |
| MySQL | Innodb buffer pool read requests | MySQL\_Buffer\_Innodb\_buffer\_pool\_read\_requests | Logical read requests from buffer pool | Count |
| MySQL | Innodb buffer pool reads | MySQL\_Buffer\_Innodb\_buffer\_pool\_reads | Physical reads from disk (misses) | Count |
| MySQL | Innodb buffer pool wait free | MySQL\_Buffer\_Innodb\_buffer\_pool\_wait\_free | Waits for free pages in buffer pool | Count |
| MySQL | Innodb row lock waits | MySQL\_Lock\_Innodb\_row\_lock\_waits | Times row locks had to wait | Count |
| MySQL | Innodb row lock time | MySQL\_Lock\_Innodb\_row\_lock\_time | Total time waiting for row locks | Milliseconds |
| MySQL | Innodb row lock current waits | MySQL\_Lock\_Innodb\_row\_lock\_current\_waits | Current row lock waits | Count |
| MySQL | Innodb log writes | MySQL\_IO\_Innodb\_log\_writes | Number of log writes | Count |
| MySQL | Innodb log waits | MySQL\_IO\_Innodb\_log\_waits | Log write waits | Count |
| MySQL | Innodb data writes | MySQL\_IO\_Innodb\_data\_writes | Number of data writes | Count |
| MySQL | Innodb data reads | MySQL\_IO\_Innodb\_data\_reads | Number of data reads | Count |
| MySQL | Innodb log write requests | MySQL\_IO\_Innodb\_log\_write\_requests | Log write requests issued | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-mysql.md)
-   [Supported technology](supported-technologies-mysql-percona.md)
