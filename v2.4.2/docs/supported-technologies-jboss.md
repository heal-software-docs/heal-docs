---
title: "JBoss"
description: "Monitor JBoss 6.4 EAP through 9.x via JMX metric collection."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.607Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4cbac2d7-86c7-4e86-8190-96e9becd4c83"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | JBoss | 6.4 EAP, 7.x and above (up to 34.x) |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Metrics’ collection is done using JMX. Once JMX is enabled, HEAL’s Component Agent will source metrics from the JVM via the JMX port and push the metrics to HEAL’s Ingestion API layer.

For transactions, Intrusive Monitoring module will be loaded as a java agent JVM argument on startup. This agent will push Telemetry data (traces) to HEAL’s Ingestion API layer.

Note: The steps for enabling JMX and setting JVM arguments are different for different App Servers. For details, refer to HEAL’s installation guide.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| JBoss | Max Heap Memory | HeapMemoryUsage-committed | the maximum amount of heap memory used by the HEAL Appnomic software. | Kilobytes |
| JBoss | Max NonHeap Memory | NonHeapMemoryUsage-committed | the maximum amount of non-heap memory used by the HEAL Appnomic software. | Kilobytes |
| JBoss | Thread Count | ThreadCount | Total number of threads currently running in the system. | Count |
| JBoss | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| JBoss | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| JBoss | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| JBoss | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| JBoss | Total Sent Bytes | BytesSent | Total number of bytes sent by the system. | Bytes |
| JBoss | Total Received Bytes | BytesReceived | Total number of bytes received by the system. | Bytes |
| JBoss | Total Request Count | RequestCount | Total number of requests received by the system. | Count |
| JBoss | Server Response Time | ServerResponseTime | The time taken by the server to respond to a request. | Milliseconds |
| JBoss | Max Wait Time | TimeWaitingForAConnection | the maximum time taken by the software to wait for a response from an external system. | Count |
| JBoss | Active Count | JavaDatabaseConnectivity(JDBC)Pools | the current number of active instances of a particular object or resource. | Count |
| JBoss | Available Count | AvailableDatabaseConnectionsInUse | indicates the number of available instances of a particular resource or component. | Count |
| JBoss | Messages Count | MessagesCount | the total number of messages processed by the software. | Count |
| JBoss | Messages Added | MessagesAdded | the number of new messages added to the software for processing. | Count |
| JBoss | Durable Message Count | DurableMessageCount | The number of messages that are durable and can survive system failure. | Count |
| JBoss | NonDurable Message Count | NonDurableMessageCount | The number of messages that are sent to a queue or topic that is not durable and are not persisted in the broker storage. | Count |
| JBoss | Total Active Sessions | TotalActiveSessions | Total number of active sessions in the system. | Count |
| JBoss | Session Created | SessionCreated | The number of sessions created by the application. | Count |
| JBoss | Messages in Queue | MessagesInQueue | the number of messages waiting in the queue for processing. | Count |
| JBoss | Messages Added in Queue | MessagesAddedInQueue | the number of new messages added to the queue for processing. | Count |
| JBoss | Messages Scheduled | MessagesScheduled | the number of messages scheduled for processing. | Count |
| JBoss | Messages Paused | MessagesPaused | the number of messages paused for processing. | Count |
| JBoss | Messages Current Delivery | MessagesCurrentDelivery | the number of messages currently being delivered to the destination. | Count |
| JBoss | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| JBoss | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| JBoss | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| JBoss | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| JBoss | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| JBoss | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| JBoss | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| JBoss | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| JBoss | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| JBoss | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| JBoss | Established | ESTABLISHED | Number of established connections for a given port | Count |
| JBoss | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| JBoss | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| JBoss | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| JBoss | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| JBoss | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| JBoss | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| JBoss | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| JBoss | Jvm Heap Mem Init | JVM\_HEAP\_MEM\_INIT | The amount of heap that the virtual machine initially requests from the operating system | Bytes |
| JBoss | Jvm Heap Mem Used | JVM\_HEAP\_MEM\_USED | Current heap memory usage | Bytes |
| JBoss | Jvm Heap Mem Committed | JVM\_HEAP\_MEM\_COMMITTED | Current heap memory allocated | Bytes |
| JBoss | Jvm Heap Mem Used Per | JVM\_HEAP\_MEM\_USED\_PER | Amount of heap memory used in percentage | Bytes |
| JBoss | Jvm Non Heap Mem Init | JVM\_NON\_JVM\_HEAP\_MEM\_INIT | The amount of outside heap that the virtual machine initially requests from the operating system | Bytes |
| JBoss | Jvm Non Heap Mem Used | JVM\_NON\_JVM\_HEAP\_MEM\_USED | Current heap memory usage outside the heap | Bytes |
| JBoss | Jvm Non Heap Mem Committed | JVM\_NON\_JVM\_HEAP\_MEM\_COMMITTED | Current memory allocated outside the heap | Bytes |
| JBoss | Current Thread Cpu Time | CURRENT\_THREAD\_CPU\_TIME | The total CPU time for the current thread | Milliseconds |
| JBoss | Current Thread User Time | CURRENT\_THREAD\_USER\_TIME | The CPU time that the current thread has executed in user mode | Milliseconds |
| JBoss | Pool Avg Blocking Time | POOL\_AVG\_BLOCKING\_TIME | The average time spent blocking on obtaining an exclusive lock on the pool. | Milliseconds |
| JBoss | Pool Avg Creation Time | POOL\_AVG\_CREATION\_TIME | The average time spent creating a connection. | Milliseconds |
| JBoss | Pool Max Creation Time | POOL\_MAX\_CREATION\_TIME | The maximum time it took to create a connection. | Milliseconds |
| JBoss | Pool Active Count | POOL\_ACTIVE\_COUNT | The number of active connections Each of the connections is either in use by an application or available in the pool | Count |
| JBoss | Pool Available Count | POOL\_AVAILABLE\_COUNT | The number of available connections in the pool. | Count |
| JBoss | Pool Created Count | POOL\_CREATED\_COUNT | The number of connections created. | Count |
| JBoss | Pool Destroyed Count | POOL\_DESTROYED\_COUNT | The number of connections destroyed. | Count |
| JBoss | Pool In Use Count | POOL\_IN\_USE\_COUNT | The number of connections currently in use. | Count |
| JBoss | Pool max Used Count | POOL\_MAX\_USED\_COUNT | The maximum number of connections used. | Count |
| JBoss | Pool Max Wait Count | POOL\_MAX\_WAIT\_COUNT | The maximum number of requests waiting for a connection at the same time. | Count |
| JBoss | Pool Max Wait Time | POOL\_MAX\_WAIT\_TIME | The maximum time spent waiting for an exclusive lock on the pool. | Count |
| JBoss | Pool Timed Out | POOL\_TIMED\_OUT | The number of timed out connections. | Count |
| JBoss | Cache Access Count | CACHE\_ACCESS\_COUNT | The number of times that the statement cache was accessed. | Count |
| JBoss | Cache Hit Count | CACHE\_HIT\_COUNT | The number of times that statements from the cache were used. | Count |
| JBoss | Cache Miss Count | CACHE\_MISS\_COUNT | The number of times that a statement request could not be satisfied with a statement from the cache. | Count |
| JBoss | Certificate Expiry | CERTIFICATE\_EXPIRY | Provide number of days remaining for expiry | Count |
| JBoss | Node Agent Status | WAS\_NODE\_AGENT\_STATUS | Shows the status of the agent running on a specific node in the cluster. | Count |
| JBoss | WAS Process Status | HEAL\_WAS\_PROCESS\_STATUS | the status of the WebSphere Application Server process. | Count |
| JBoss | DMGR Status | WAS\_DMGR\_STATUS | The status of the IBM WebSphere Deployment Manager. | Count |
| JBoss | Pattern Count | PATTERN\_COUNT | Identify the count of pattern in configured log file | Count |
| JBoss | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| JBoss | Waiting Threads | JVM\_WAITING\_THREADS | the number of threads that are waiting for a resource. | Count |
| JBoss | Timed Waiting Threads | JVM\_TIMED\_WAITING\_THREADS | The number of threads in the system that are in a waiting state. | Count |
| JBoss | Runnable Threads | JVM\_RUNNABLE\_THREADS | The number of threads that are currently running. | Count |
| JBoss | Terminated Threads | JVM\_TERMINATED\_THREADS | The total number of threads that have been terminated. | Count |
| JBoss | New Threads | JVM\_NEW\_THREADS | Number of new threads created. | Count |
| JBoss | Blocked Threads | JVM\_BLOCKED\_THREADS | Number of threads currently blocked waiting for a lock. | Count |
| JBoss | Hung Threads | JVM\_HUNG\_THREADS | refers to the threads that have become unresponsive and have stopped functioning. | Count |
| JBoss | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| JBoss | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-app-jboss.md)
-   [Supported technology](supported-technologies-jboss.md)
