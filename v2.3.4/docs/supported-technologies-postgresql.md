---
title: "PostgreSQL"
description: "Monitor PostgreSQL 10.x and above with SQL queries from the Component Agent."
reading_time: 5
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.447Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c62e6d83-4fe6-420b-9030-dcce3c8e2696"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | PostgreSQL | 10.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of these DB servers is using database specific SQL queries triggered from HEAL’s Component Agent. The component agent can reside on the same host, or it can trigger these queries remotely.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| PostgreSQL | Idx Scan | pg\_idx\_scan | Number of index scans executed by the database. | Count |
| PostgreSQL | Seq Scan | pg\_seq\_scan | Number of sequential scans on a table | Count |
| PostgreSQL | N Tup Ins | pg\_n\_tup\_ins | Indicates the number of rows inserted into a table. | Count |
| PostgreSQL | N Tup Upd | pg\_n\_tup\_upd | Indicates the number of rows updated in a table. | Count |
| PostgreSQL | N Tup Del | pg\_n\_tup\_del | Indicates the number of rows deleted from a table. | Count |
| PostgreSQL | N Tup Hot Upd | pg\_n\_tup\_hot\_upd | Indicates the number of rows that were updated using a hot update technique. | Count |
| PostgreSQL | N Dead Tup | pg\_n\_dead\_tup | Indicates the number of dead tuples in a table. | Count |
| PostgreSQL | Tup Fetched | pg\_tup\_fetched | Rows fetched by queries to the database | Count |
| PostgreSQL | Tup Returned | pg\_tup\_returned | Rows returned by queries to the database | Count |
| PostgreSQL | Temp Bytes | pg\_temp\_bytes | Amount of data written temporarily to disk to execute queries (available in v. 9.2+) | Count |
| PostgreSQL | Tup Inserted | pg\_tup\_inserted | Rows inserted by queries (per database) | Count |
| PostgreSQL | Tup Updated | pg\_tup\_updated | Rows updated by queries (per database) | Count |
| PostgreSQL | Tup Deleted | pg\_tup\_deleted | Rows deleted by queries (per database) | Count |
| PostgreSQL | Tot Txns Executed | pg\_tot\_txns\_executed | Total number of transactions executed (commits + rollbacks) | Count |
| PostgreSQL | Deadlocks | pg\_deadlocks | Number of deadlocks detected in the database (v. 9.2+) | Count |
| PostgreSQL | Num Back Ends | pg\_numbackends | Indicates the number of backends that are currently connected to the database. | Count |
| PostgreSQL | Blks Hit | pg\_blks\_hit | Number of times a requested block was found already in memory cache | Count |
| PostgreSQL | Blks Read | pg\_blks\_read | Number of disk blocks read from disk storage | Count |
| PostgreSQL | Locks Held | pg\_locks\_held | Locks currently held by transactions | Count |
| PostgreSQL | Locks Awaited | pg\_locks\_awaited | Locks awaited by transactions to acquire | Count |
| PostgreSQL | Checkpoints Req | pg\_checkpoints\_req | the number of requested checkpoints. | Count |
| PostgreSQL | Checkpoints Timed | pg\_checkpoints\_timed | the time spent for performing requested checkpoints. | Count |
| PostgreSQL | Buffers Checkpoints | pg\_buffers\_checkpoint | Number of buffers written during a checkpoint. | Count |
| PostgreSQL | Buffers Clean | pg\_buffers\_clean | Number of clean buffers in the buffer pool. | Count |
| PostgreSQL | Buffers Backend | pg\_buffers\_backend | Number of buffers used for backend I/O. | Count |
| PostgreSQL | Backend Connections Percent | pg\_max\_conn\_use\_percent | Indicates the number of active connections to the database. | Percentage |
| PostgreSQL | Heap Blks Hit | pg\_heap\_blks\_hit | Blocks in the table that were shared buffer hits | Count |
| PostgreSQL | Heap Blks Read | pg\_heap\_blks\_read | Blocks in the table that were read from disk | Count |
| PostgreSQL | Idx Blks Hit | pg\_idx\_blks\_hit | Blocks from indexes in the table that were shared buffer hits | Count |
| PostgreSQL | Idx Blks Read | pg\_idx\_blks\_read | Blocks from indexes in the table that were read from disk | Count |
| PostgreSQL | Table Size | pg\_table\_size | Disk space used by the table (excluding indexes) | Bytes |
| PostgreSQL | Indexes Size | pg\_indexes\_size | Disk space used by indexes in the table | Bytes |
| PostgreSQL | Idx Scan On Index | pg\_idx\_scan\_on\_index | Number of index scans initiated on the index | Count |
| PostgreSQL | Cl Waiting | cl\_waiting | Client connections waiting on a server connection (PgBouncer) | Count |
| PostgreSQL | Max Wait | maxwait | Max time a client connection has been waiting to be served (PgBouncer) | Seconds |
| PostgreSQL | Query id | pg\_queryid | Internal hash code computed from the statements parse tree | Text |
| PostgreSQL | Query | pg\_query | Text of a representative statement | Text |
| PostgreSQL | Avg Time | pg\_avg\_time | The average time taken to complete an operation. | Milliseconds |
| PostgreSQL | Calls | pg\_calls | The number of times a particular function or method is called. | Count |
| PostgreSQL | Total Time | pg\_total\_time | Total time spent in the statement | Milliseconds |
| PostgreSQL | Min Time | pg\_min\_time | Minimum time spent in the statement | Milliseconds |
| PostgreSQL | Max Time | pg\_max\_time | Maximum time spent in the statement | Milliseconds |
| PostgreSQL | Stddev Time | pg\_stddev\_time | Population standard deviation of time spent in the statement | Milliseconds |
| PostgreSQL | Rows | pg\_rows | Total number of rows retrieved or affected by the statement | Count |
| PostgreSQL | Shared Blks Hit | pg\_shared\_blks\_hit | Total number of shared block cache hits by the statement | Count |
| PostgreSQL | Shared Blks Read | pg\_shared\_blks\_read | Total number of shared blocks read by the statement | Count |
| PostgreSQL | Shared Blks Dirtied | pg\_shared\_blks\_dirtied | Total number of shared blocks dirtied by the statement | Count |
| PostgreSQL | Shared Blks Written | pg\_shared\_blks\_written | Total number of shared blocks written by the statement | Count |
| PostgreSQL | Local Blks Hit | pg\_local\_blks\_hit | Total number of local block cache hits by the statement | Count |
| PostgreSQL | Local Blks Read | pg\_local\_blks\_read | Total number of local blocks read by the statement | Count |
| PostgreSQL | Local Blks Dirtied | pg\_local\_blks\_dirtied | Total number of local blocks dirtied by the statement | Count |
| PostgreSQL | Local Blks Written | pg\_local\_blks\_written | Total number of local blocks written by the statement | Count |
| PostgreSQL | Temp Blks Read | pg\_temp\_blks\_read | Total number of temp blocks read by the statement | Count |
| PostgreSQL | PostgreSQL Temp Blks Written | pg\_temp\_blks\_written | Total number of temp blocks written by the statement | Count |
| PostgreSQL | Blk Read Time | pg\_blk\_read\_time | Time spent reading from disk storage | Milliseconds |
| PostgreSQL | Blk Write Time | pg\_blk\_write\_time | Time spent writing to disk storage | Milliseconds |
| PostgreSQL | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| PostgreSQL | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| PostgreSQL | Session Time | session\_time | Time spent by database sessions in this database in milliseconds (note that statistics are only updated when the state of a session changes so if sessions have been idle for a long time, this idle time wont be included) | Seconds |
| PostgreSQL | Active Time | active\_time | Time spent executing SQL statements in this database, in milliseconds (this corresponds to the states active ) | Count |
| PostgreSQL | Idle In Transaction\_time | idle\_in\_transaction\_time | Time spent idling while in a transaction in this database, in milliseconds (this corresponds to the states idle in transaction) | Count |
| PostgreSQL | Sessions | sessions | Total number of sessions established to this database. | Count |
| PostgreSQL | Sessions Abandoned | sessions\_abandoned | Number of database sessions to this database that were terminated because connection to the client was lost. | Count |
| PostgreSQL | Sessions Fatal | sessions\_fatal | Number of database sessions to this database that were terminated by fatal errors. | Count |
| PostgreSQL | Temp Files | temp\_files | Number of temporary files created by queries in this database. All temporary files are counted, regardless of why the temporary file was created | Count |
| PostgreSQL | Heap Bulks Total Cluster | heap\_blks\_total | The total number of disk blocks in the table being clustered. | Count |
| PostgreSQL | Heap Bulks Scanned Cluster | heap\_blks\_scanned | The number of disk blocks already scanned in the table being clustered. | Count |
| PostgreSQL | Heap Bulks Total Vacuum | cluster\_heap\_blks\_total | The total number of disk blocks in the table being vacuumed. | Count |
| PostgreSQL | Heap Bulks Scanned Vacuum | cluster\_heap\_blks\_scanned | The number of disk blocks already scanned in the table being vacuumed. | Count |
| PostgreSQL | Num Dead Tuples | num\_dead\_tuples | The total number of dead tuples removed during the vacuum operation. | Count |
| PostgreSQL | Active Users | pg\_active\_users | Number of active users logged in database. | Count |
| PostgreSQL | Current Connections | pg\_current\_connections | PostgreSQL Current Connections | Count |
| PostgreSQL | Inactive Connections | pg\_inactive\_connections | PostgreSQL Inactive Connections | Count |
| PostgreSQL | Database Size | pg\_database\_size\_bytes | PostgreSQL database size | Bytes |
| PostgreSQL | Replication | pg\_replication | PostgreSQL replication | Count |
| PostgreSQL | In Bytes Replication Lag | pg\_replication\_lag\_bytes | PostgreSQL replication lag in bytes | Bytes |
| PostgreSQL | In Seconds Replication Lag | pg\_replication\_lag\_seconds | PostgreSQL replication lag in seconds | Seconds |
| PostgreSQL | Cache Size | pg\_effective\_cache\_size | PostgreSQL Cache Size | Bytes |
| PostgreSQL | Work Memory | pg\_work\_mem | PostgreSQL Work Memory | Bytes |
| PostgreSQL | Commit Rollback | pg\_commit\_rollback | PostgreSQL Commit Rollback | Bytes |
| PostgreSQL | Heap Read | pg\_heap\_read | The number of heap blocks read from disk by the PostgreSQL database. This metric indicates the amount of data fetched from disk storage which can highlight disk I/O performance. | Bytes |
| PostgreSQL | Heap Hit | pg\_heap\_hit | The number of heap blocks served from the buffer cache rather than being read from disk. This metric shows how much of the data is being retrieved from memory. | Bytes |
| PostgreSQL | Cache Hit Rate | pg\_cache\_hit\_rate | The percentage of total read requests that are served from the buffer cache. | Percentage |
| PostgreSQL | Global Locks | pg\_global\_locks | PostgreSQL Global Locks | Count |
| PostgreSQL | Blocked Sessions | pg\_blocked\_sessions | PostgreSQL Blocked Sessions | Count |
| PostgreSQL | Global Locks | pg\_pgd\_workers | PostgreSQL Commit Rollback | Count |
| PostgreSQL | Follower | edb\_raft\_follower | PostgreSQL Edb Raft Follower | Count |
| PostgreSQL | Leader | edb\_raft\_leader | PostgreSQL Edb Raft Leader | Count |
| PostgreSQL | Node Availability | EDB\_NODE\_AVAILABILITY | PostgreSQL Node Availability | Count |
| PostgreSQL | Cluster Availability | EDB\_CLUSTER\_AVAILABILITY | PostgreSQL Cluster Availability | Count |
| PostgreSQL | Read Write Ratio | pg\_read\_write\_ratio | PostgreSQL Read Write Ratio | Percentage |
| PostgreSQL | Stat Activity | pg\_stat\_activity | PostgreSQL Database Stat Activity | Count |
| PostgreSQL | Index Usage | pg\_index\_usage\_percent | PostgreSQL Index Usage | Percentage |
| PostgreSQL | Lock Waits | pg\_lock\_waits | PostgreSQL Lock Waits | Count |
| PostgreSQL | Replication Issues | pg\_replication\_issues | PostgreSQL Database replication issues | Count |
| PostgreSQL | Replication Delay | pg\_replication\_delay | PostgreSQL Database replication delay | Count |
| PostgreSQL | PG Versions | pg\_monitor\_group\_versions | PostgreSQL Versions | Count |
| PostgreSQL | PG Node Summary | pg\_node\_summary | PostgreSQL Database Node Summary | Count |
| PostgreSQL | PG Version Mismatch | pg\_group\_version\_mismatch | PostgreSQL Database Version Mismatch | Count |
| PostgreSQL | PG Camo Details | pg\_group\_camo\_details | PostgreSQL Database Node Summary | Count |
| PostgreSQL | PG Node Replication Rates | pg\_node\_replication\_rates | PostgreSQL Database Node Replication Rates | Count |
| PostgreSQL | PG Group Subscription Summary | pg\_group\_subscription\_summary | PostgreSQL Database Group Subscription Summary | Count |
| PostgreSQL | PG Group Replslots Details | pg\_group\_replslots\_details | PostgreSQL Database Replslots Details | Count |
| PostgreSQL | PG Group Raft Details | pg\_group\_raft\_details | PostgreSQL Database Group Raft Details | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-postgres.md)
-   [Control Center configuration](supporting-postgre-sql-component.md)
-   [Supported technology](supported-technologies-postgresql.md)
