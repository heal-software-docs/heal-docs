---
title: "IBM WebSphere"
description: "IBM WebSphere monitoring over JMX via the Component Agent."
reading_time: 6
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.787Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5b40035c-ad4f-4e37-af63-284f583279d6"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | WebSphere | 7.x, 8.x, 9.x |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Metrics’ collection is done using JMX. Once JMX is enabled, HEAL’s Component Agent will source metrics from the JVM via the JMX port and push the metrics to HEAL’s Ingestion API layer.

For transactions, Intrusive Monitoring module will be loaded as a java agent JVM argument on startup. This agent will push Telemetry data (traces) to HEAL’s Ingestion API layer.

Note: The steps for enabling JMX and setting JVM arguments are different for different App Servers. For details, refer to HEAL’s installation guide.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| WebSphere | JVM Heap Size | HeapSize | The size of the heap that is set for JVM. | Bytes |
| WebSphere | JVM Used Memory | UsedMemory | Amount of memory that is being used by the JVM. | Bytes |
| WebSphere | JVM CPU Usage | ProcessCpuUsage | Percentage of CPU resources that were used since the last query. | Percentage |
| WebSphere | Threadpool Create Count | CreateCount | Number of times a thread pool was created. | Count |
| WebSphere | Threadpool Destroy Count | DestroyCount | Number of times a thread pool was destroyed. | Count |
| WebSphere | Threadpool Active Count | ActiveCount | Number of threads currently in the thread pool and actively executing tasks. | Count |
| WebSphere | Threadpool Pool Size | PoolSize | Total number of threads that the thread pool can contain. | Count |
| WebSphere | Connection Pool Size | PoolSize | The number of available connections in the connection pool. | Count |
| WebSphere | Connection Freepool Size | FreePoolSize | The number of available free connections in the connection pool. | Count |
| WebSphere | Connection Percent Used | PercentUsed | The percentage of connections currently in use in the connection pool. | Count |
| WebSphere | Connection Wait Time | WaitTime | The average time clients wait for a connection from the pool. | Milliseconds |
| WebSphere | Connection Create Count | CreateCount | The total number of connections created in the connection pool. | Count |
| WebSphere | Connection Close Count | CloseCount | The total number of connections closed in the connection pool. | Count |
| WebSphere | Connection Waiting Thread Count | WaitingThreadCount | Number of threads that are currently waiting for connection. | Count |
| WebSphere | Connection Usetime | UseTime | The average time a connection is used (apply to 5.0 DataSource only). Difference between the time at which the connection is allocated and returned. This value includes the JDBC operation time. | Milliseconds |
| WebSphere | Total Transactions Active | ActiveCount | Number of global transactions which are concurrently active. | Count |
| WebSphere | Total Transactions Committed | CommittedCount | Total number of global transactions that have been committed. | Count |
| WebSphere | Total Transactions Rolledback | RolledbackCount | Total number of global transactions that have been rolled back. | Count |
| WebSphere | Total Sessions Created | CreateCount | Number of sessions created by all the applications running last collection. | Count |
| WebSphere | Total Sessions Invalidated | InvalidateCount | Number of sessions which are invalidated by applications running since last collection. | Count |
| WebSphere | Total Sessions Live | LiveCount | Number of sessions which are accessing any applications running since last collection | Count |
| WebSphere | Total Servlets Loaded | LoadedServletCount | Number of servlets loaded by all the applications running since last collection. | Count |
| WebSphere | Total Servlets Reloaded | ReloadCount | Number of servlets reloaded by all the applications running last collection. | Count |
| WebSphere | EJB Created | CreateCount | Number of EJBs created by all the applications running since collection. | Count |
| WebSphere | EJB Removed | RemoveCount | Number of EJBs removed by all the applications running since collection. | Count |
| WebSphere | EJB Passivated | PassiveCount | Specifies the number of beans that are in a passivated state. | Count |
| WebSphere | EJB Method Call | MethodCallCount | The number of times a method is called on an EJB (Enterprise Java Bean). | Count |
| WebSphere | EJB Method Response Time | MethodResponseTime | The average response time in milliseconds on the bean methods (home remote local). | Milliseconds |
| WebSphere | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| WebSphere | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| WebSphere | Total Live Threads | ThreadCount | The total number of threads that are running. A thread automatically expires once it completes its execution. | Count |
| WebSphere | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| WebSphere | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| WebSphere | Heap Memory Usage | HeapMemoryUsage-used | Total amount of heap memory being used by the application. | Bytes |
| WebSphere | NonHeap Memory Usage | NonHeapMemoryUsage-used | Current Non-heap memory usage (in MB) of the server. | Bytes |
| WebSphere | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| WebSphere | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| WebSphere | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| WebSphere | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| WebSphere | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| WebSphere | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| WebSphere | Websphere Pool Size | PoolSize | The current count of JDBC connections in the connection pool in the data source. | Count |
| WebSphere | Websphere Free Pool Size | FreePoolSize | The number of database connections currently available (not in use) in this data source. | Count |
| WebSphere | Use Time | UseTime | The average time, in milliseconds, that a connection is used. The average use time is the difference between the time at which the connection is allocated and that time at which it is returned., in milliseconds, that a connection is used. The average use time is the difference between the time at which the connection is allocated and that time at which it is returned. | Count |
| WebSphere | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| WebSphere | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| WebSphere | Established | ESTABLISHED | Number of established connections for a given port | Count |
| WebSphere | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| WebSphere | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| WebSphere | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| WebSphere | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| WebSphere | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| WebSphere | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| WebSphere | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| WebSphere | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| WebSphere | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| WebSphere | Collection Count | CollectionCount | Total number of collections that have occurred. | Count |
| WebSphere | Collection Time | CollectionTime | Approximate accumulated collection elapsed time in milliseconds. | Milliseconds |
| WebSphere | Certificate Expiry | CERTIFICATE\_EXPIRY | Provide number of days remaining for expiry | Count |
| WebSphere | Node Agent Status | WAS\_NODE\_AGENT\_STATUS | Shows the status of the agent running on a specific node in the cluster. | Count |
| WebSphere | WAS Process Status | HEAL\_WAS\_PROCESS\_STATUS | the status of the WebSphere Application Server process. | Count |
| WebSphere | DMGR Status | WAS\_DMGR\_STATUS | The status of the IBM WebSphere Deployment Manager. | Count |
| WebSphere | Java Out Of Memory Error | WAS\_JAVA\_OUT\_OF\_MEMORY\_ERROR | Count of errors caused by the Java Virtual Machine running out of memory. | Count |
| WebSphere | SystemErr | WAS\_SYSTEMERR | Number of system errors. | Count |
| WebSphere | Error | WAS\_ERROR | It tracks the number of errors encountered. | Count |
| WebSphere | Failed | WAS\_FAILED | The number of failures that occurred during a specific time period. | Count |
| WebSphere | Java SQL Exception | WAS\_JAVA\_SQLEXCEPTION | Count of exceptions generated by SQL errors in Java code. | Count |
| WebSphere | Exception | WAS\_EXCEPTION | displays information about an exception that occurred. | Count |
| WebSphere | Timeout | WAS\_TIMEOUT | The time that elapses before a particular operation is terminated. | Count |
| WebSphere | Java Lang Illegal State Exception | WAS\_JAVA\_LANG\_ILLEGAL\_STATE\_EXCEPTION | Count of exceptions thrown when a method is invoked at an illegal or inappropriate time. | Count |
| WebSphere | Java Core | WAS\_JAVACORE | Count of core dump files created by the Java Virtual Machine when it crashes. | Count |
| WebSphere | Heap Dump | WAS\_HEAPDUMP | Number of heap dumps generated by the application. | Count |
| WebSphere | Unavailable | WAS\_UNAVAILABLE | A KPI status indicating that a resource is not available or accessible. | Count |
| WebSphere | Starvation | WAS\_STARVATION | Number of requests that are waiting for a resource to become available. | Count |
| WebSphere | Hung | WAS\_HUNG | refers to a state in which a process or thread is unresponsive and not functioning correctly. | Count |
| WebSphere | Java Null Pointer Exception | WAS\_JAVA\_NULL\_POINTER\_EXCEPTION | Count of exceptions thrown when a null object reference is used in Java code. | Count |
| WebSphere | Java Not Serializable Exception | WAS\_JAVA\_NOT\_SERIALIZABLE\_EXCEPTION | Count of exceptions thrown when an object is not serializable in Java code. | Count |
| WebSphere | Session Db Error | WAS\_SESSIONDB\_ERROR | The number of errors occurred in the database while creating a session. | Count |
| WebSphere | Delay In Response In SQL | WAS\_DELAY\_IN\_RESPONSE\_IN\_SQL | The amount of time taken by a SQL statement to respond | Count |
| WebSphere | Delay In Releasing The Thread | WAS\_DELAY\_IN\_RELEASING\_THE\_THREAD | The amount of time taken to release the thread after a SQL statement execution. | Count |
| WebSphere | Thread In Pool Has Exhausted | WAS\_THREAD\_IN\_POOL\_HAS\_EXHAUSTED | Number of times a thread pool has reached its maximum capacity and no more threads are available for execution. | Count |
| WebSphere | Invalid Request | WAS\_INVALID\_REQUEST | the number of invalid requests received by the application. | Count |
| WebSphere | Network Error | WAS\_NETWORK\_ERROR | Indicates the number of network errors encountered by the application. | Count |
| WebSphere | Unable To Compile JSP | WAS\_UNABLE\_TO\_COMPILE\_JSP | Indicates the number of times JSP (JavaServer Pages) compilation failed due to errors in the JSP files. | Count |
| WebSphere | Application Not Started | WAS\_APPLICATION\_NOT\_STARTED | indicates whether an application has started or not | Count |
| WebSphere | Pattern Count | PATTERN\_COUNT | Identify the count of pattern in configured log file | Count |
| WebSphere | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| WebSphere | Oracle Error Count | ORA\_ERROR\_COUNT | Total number of Oracle Error Count | Count |
| WebSphere | Invalid Request Error Count | INVALID\_REQUEST\_COUNT | Total number of Invalid Request Error Count | Count |
| WebSphere | Out of Memory Error Count | OUT\_OF\_MEMORY\_COUNT | Total number Out of Memory Error Count | Count |
| WebSphere | Waiting Threads | JVM\_WAITING\_THREADS | the number of threads that are waiting for a resource. | Count |
| WebSphere | Timed Waiting Threads | JVM\_TIMED\_WAITING\_THREADS | The number of threads in the system that are in a waiting state. | Count |
| WebSphere | Runnable Threads | JVM\_RUNNABLE\_THREADS | The number of threads that are currently running. | Count |
| WebSphere | Terminated Threads | JVM\_TERMINATED\_THREADS | The total number of threads that have been terminated. | Count |
| WebSphere | New Threads | JVM\_NEW\_THREADS | Number of new threads created. | Count |
| WebSphere | Blocked Threads | JVM\_BLOCKED\_THREADS | Number of threads currently blocked waiting for a lock. | Count |
| WebSphere | Hung Threads | JVM\_HUNG\_THREADS | refers to the threads that have become unresponsive and have stopped functioning. | Count |
| WebSphere | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| WebSphere | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-app-websphere.md)
-   [Control Center configuration](supporting-websphere-component.md)
-   [Supported technology](supported-technologies-websphere.md)
