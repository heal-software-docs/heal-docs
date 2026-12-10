---
title: "Java"
description: "Instrument Java 1.6-1.8 applications with the Java Agent loaded at JVM startup."
reading_time: 2
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.288Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "319cfa59-877f-4737-b1d7-06efff05e964"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | JAVA | 1.6.x, 1.7.x and 1.8.x |
| Instrumentation | Java | 1.6.x, 1.7.X, 1.8.X |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

HEAL uses the Java Agent to instrument the application code. This agent is loaded at the JVM startup by adding it as a JVM argument. The Java Agent collects performance metrics and transaction traces, which are then sent to HEAL’s Ingestion API layer for analysis and monitoring.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Java | Process CPU Load | ProcessCpuLoad | The percentage of CPU usage by the process running the server. | Percentage |
| Java | Total Started Threads | TotalStartedThreadCount | Total number of threads that have been started since the application started. | Count |
| Java | Total Live Threads | ThreadCount | The total number of threads that are running. A thread automatically expires once it completes its execution. | Count |
| Java | Total Daemon Threads | DaemonThreadCount | The total number of threads available in a process. Daemon threads include started and alive threads too. | Count |
| Java | TotalPeakThreads | PeakThreadCount | Total number of currently running threads | Count |
| Java | Heap Memory Usage | HeapMemoryUsage-used | Total amount of heap memory being used by the application. | Bytes |
| Java | NonHeap Memory Usage | NonHeapMemoryUsage-used | Current Non-heap memory usage (in MB) of the server. | Bytes |
| Java | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| Java | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| Java | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| Java | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| Java | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Java | Established | ESTABLISHED | Number of established connections for a given port | Count |
| Java | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| Java | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| Java | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| Java | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| Java | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| Java | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| Java | Collection Count | CollectionCount | Total number of collections that have occurred. | Count |
| Java | Collection Time | CollectionTime | Approximate accumulated collection elapsed time in milliseconds. | Milliseconds |
| Java | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| Java | Waiting Threads | JVM\_WAITING\_THREADS | the number of threads that are waiting for a resource. | Count |
| Java | Timed Waiting Threads | JVM\_TIMED\_WAITING\_THREADS | The number of threads in the system that are in a waiting state. | Count |
| Java | Runnable Threads | JVM\_RUNNABLE\_THREADS | The number of threads that are currently running. | Count |
| Java | Terminated Threads | JVM\_TERMINATED\_THREADS | The total number of threads that have been terminated. | Count |
| Java | New Threads | JVM\_NEW\_THREADS | Number of new threads created. | Count |
| Java | Blocked Threads | JVM\_BLOCKED\_THREADS | Number of threads currently blocked waiting for a lock. | Count |
| Java | Hung Threads | JVM\_HUNG\_THREADS | refers to the threads that have become unresponsive and have stopped functioning. | Count |
| Java | Process Status | PROCESS\_STATUS | To get the Application Services Status | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-java-applications.md)
