---
title: "Oracle WebLogic"
description: "Monitor Oracle WebLogic 10.x and above via JMX metric collection."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.231Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2af72586-92c4-4a9a-8673-c4330ccfb437"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | Weblogic | 9.2.x and above (10.3.x, 12.1.x, 12.2.x) |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Metrics’ collection is done using JMX. Once JMX is enabled, HEAL’s Component Agent will source metrics from the JVM via the JMX port and push the metrics to HEAL’s Ingestion API layer.

For transactions, Intrusive Monitoring module will be loaded as a java agent JVM argument on startup. This agent will push Telemetry data (traces) to HEAL’s Ingestion API layer.

Note: The steps for enabling JMX and setting JVM arguments are different for different App Servers. For details, refer to HEAL’s installation guide.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Weblogic | Open Sockets | OpenSocketsCurrentCount | Number of currently opened sockets for selected server. | Count |
| Weblogic | Transaction Total Count | TransactionTotalCount | Total number of transactions processed by the selected server. | Count |
| Weblogic | Transaction Committed Count | TransactionCommittedTotalCount | Number of transactions committed by the selected server. | Count |
| Weblogic | Transaction Rolledback Count | TransactionRolledBackTotalCount | Number of transactions rolled back by the selected server. | Count |
| Weblogic | Transactions ActiveTotal Count | ActiveTransactionsTotalCount | Total number of transactions that are still in queue for processing. | Count |
| Weblogic | ThreadPool Queue Length | QueueLength | Number of pending requests in the priority queue. This is the total of internal system requests and user requests. | Count |
| Weblogic | Pending User Request Count | PendingUserRequestCount | Number of pending user requests in the priority queue. | Count |
| Weblogic | Execute Thread Total Count | ExecuteThreadTotalCount | The total number of threads that have executed a request since the server started. | Count |
| Weblogic | Execute Thread Idle Count | ExecuteThreadIdleCount | The number of threads in the servers execution queue that are not being used to process data. | Count |
| Weblogic | Standby Thread Count | StandbyThreadCount | Number of threads in the standby pool. Surplus threads that are needed to handle the present work load are designated as standby and are added to the standby pool. These threads are activated when threads are needed. | Count |
| Weblogic | Hogging Thread Count | HoggingThreadCount | Number of threads that are being held by a request right now. These threads will either be declared as stuck after the configured timeout or will return to the pool before that. The self-tuning mechanism will backfill if necessary. | Count |
| Weblogic | Throughput | Throughput | Mean number of requests completed per second. | Count |
| Weblogic | Completed Request Count | CompletedRequestCount | Number of completed requests in the priority queue. | Count |
| Weblogic | Heap Size Current | HeapSizeCurrent | Amount of memory (in bytes) in the WebLogic servers heap. | Bytes |
| Weblogic | Heap Free Current | HeapFreeCurrent | Current amount of free memory (in bytes) in the WebLogic servers JVM heap. | Bytes |
| Weblogic | Heap Free Percent | HeapFreePercent | Amount (in percentage) of Java heap memory that is currently free in this Machine. | Percentage |
| Weblogic | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| Weblogic | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| Weblogic | Total Live Threads | ThreadCount | The total number of threads that are running. A thread automatically expires once it completes its execution. | Count |
| Weblogic | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| Weblogic | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| Weblogic | Heap Memory Usage | HeapMemoryUsage-used | Total amount of heap memory being used by the application. | Bytes |
| Weblogic | NonHeap Memory Usage | NonHeapMemoryUsage-used | Current Non-heap memory usage (in MB) of the server. | Bytes |
| Weblogic | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| Weblogic | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| Weblogic | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| Weblogic | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| Weblogic | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| Weblogic | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| Weblogic | Weblogic Pool Size | CurrCapacity | The current count of JDBC connections in the connection pool in the data source. | Count |
| Weblogic | Weblogic Free Pool Size | NumAvailable | The number of database connections currently available (not in use) in this data source. | Count |
| Weblogic | Active Connection High Count | ActiveConnectionsHighCount | Highest number of active database connections in this instance of the data source since the data source was instantiated.Active connections are connections in use by an application. | Count |
| Weblogic | Leaked Connection Count | LeakedConnectionCount | The number of leaked connections. A leaked connection is a connection that was reserved from the data source but was not returned to the data source by calling close(). | Count |
| Weblogic | Failure To Reconnect Count | FailuresToReconnectCount | The number of times that the data source attempted to refresh a database connection and failed. Failures may occur when the database is unavailable or when the network connection to the database is interrupted. | Count |
| Weblogic | Waiting For Connection Current Count | WaitingForConnectionCurrentCount | The number of connection requests waiting for a database connection. | Count |
| Weblogic | Active Connection Current Count | ActiveConnectionsCurrentCount | A metric that displays the number of active connections established between a client and server at the current time. | Count |
| Weblogic | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| Weblogic | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Weblogic | Established | ESTABLISHED | Number of established connections for a given port | Count |
| Weblogic | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| Weblogic | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| Weblogic | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| Weblogic | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| Weblogic | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| Weblogic | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| Weblogic | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| Weblogic | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| Weblogic | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| Weblogic | Server Errors | WL\_SERVER\_ERROR | The number of errors occurred in the server. | Count |
| Weblogic | Collection Count | CollectionCount | Total number of collections that have occurred. | Count |
| Weblogic | Collection Time | CollectionTime | Approximate accumulated collection elapsed time in milliseconds. | Milliseconds |
| Weblogic | Certificate Expiry | CERTIFICATE\_EXPIRY | Provide number of days remaining for expiry | Count |
| Weblogic | Node Agent Status | WAS\_NODE\_AGENT\_STATUS | Shows the status of the agent running on a specific node in the cluster. | Count |
| Weblogic | WAS Process Status | HEAL\_WAS\_PROCESS\_STATUS | the status of the WebSphere Application Server process. | Count |
| Weblogic | DMGR Status | WAS\_DMGR\_STATUS | The status of the IBM WebSphere Deployment Manager. | Count |
| Weblogic | Pattern Count | PATTERN\_COUNT | Identify the count of pattern in configured log file | Count |
| Weblogic | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| Weblogic | Waiting Threads | JVM\_WAITING\_THREADS | the number of threads that are waiting for a resource. | Count |
| Weblogic | Timed Waiting Threads | JVM\_TIMED\_WAITING\_THREADS | The number of threads in the system that are in a waiting state. | Count |
| Weblogic | Runnable Threads | JVM\_RUNNABLE\_THREADS | The number of threads that are currently running. | Count |
| Weblogic | Terminated Threads | JVM\_TERMINATED\_THREADS | The total number of threads that have been terminated. | Count |
| Weblogic | New Threads | JVM\_NEW\_THREADS | Number of new threads created. | Count |
| Weblogic | Blocked Threads | JVM\_BLOCKED\_THREADS | Number of threads currently blocked waiting for a lock. | Count |
| Weblogic | Hung Threads | JVM\_HUNG\_THREADS | refers to the threads that have become unresponsive and have stopped functioning. | Count |
| Weblogic | Open Sessions Current Count | OpenSessionsCurrentCount | Open Sessions Current Count for weblogic application | Count |
| Weblogic | Pending Request Count | PendingRequestCount | Pending Request Count for weblogic application | Count |
| Weblogic | Stuck Thread Count | StuckThreadCount | Stuck Thread for weblogic application | Count |
| Weblogic | Major GC Collection Count | MajorGCCollectionCount | Total number of Major GC collections that have occurred. | Count |
| Weblogic | Minor GC Collection Count | MinorGCCollectionCount | Total number of Minor GC collections that have occurred. | Count |
| Weblogic | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| Weblogic | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-app-weblogic.md)
-   [Supported technology](supported-technologies-weblogic.md)
