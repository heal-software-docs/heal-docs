---
title: "Spring Boot KPI reference"
description: "KPI names, identifiers, units and descriptions for SpringBoot in the HEAL component inventory."
reading_time: 6
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.922Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "93c5b385-5430-4b81-a73d-fd95dabae059"
---

Component key: `SpringBoot`. Inventory type: Services.

See also: [Transaction Monitoring](heal-apm-transaction-monitoring.md).

## CPU {#cpu}

Category identifier: `SpringBoot_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System CPU Usage | `System_CPU_Usage` | Seconds | 'The "recent cpu usage" of the system the application is running' |
| Process CPU Usage | `Process_CPU_Usage` | Seconds | 'The "recent cpu usage" for the Java Virtual Machine process' |
| System Load Average | `System_load_average` | Count | The sum of the number of runnable entities queued to available processors |
| container cpu time | `container_cpu_time` | Seconds | Total cumulative CPU time consumed by the container since startup Used for long term CPU performance tracking |
| container cpu usage | `container_cpu_usage` | Percentage | Current CPU utilization percentage of the container at the sampling moment. |
| k8s container cpu\_limit | `k8s_container_cpu_limit` | Count | Maximum CPU cores allocated as a hard limit for the container. |
| k8s container cpu\_request | `k8s_container_cpu_request` | Count | Minimum CPU guaranteed for scheduling the container. |

## DB Connections {#db-connections}

Category identifier: `SpringBoot_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total number of connections | `SpringBoot_hikaricp.connections` | Count | Total number of database connections. |
| Time taken to acquire a connection | `SpringBoot_hikaricp.connections.acquire` | Milliseconds | Time taken to acquire a connection from the pool. |
| Number of active connections | `SpringBoot_hikaricp.connections.active` | Count | Number of active connections in use. |
| Time taken to create a connection | `SpringBoot_hikaricp.connections.creation` | Milliseconds | Time taken to create a new connection. |
| Number of idle connections | `SpringBoot_hikaricp.connections.idle` | Count | Number of idle connections in the pool. |
| Maximum number of connections | `SpringBoot_hikaricp.connections.max` | Count | Maximum number of connections in the pool. |
| Minimum number of connections | `SpringBoot_hikaricp.connections.min` | Count | Minimum number of connections in the pool. |
| Number of pending connections | `SpringBoot_hikaricp.connections.pending` | Count | Number of pending connection requests. |
| Number of connection timeouts | `SpringBoot_hikaricp.connections.timeout` | Count | Number of connection timeouts. |
| Time taken to use a connection | `SpringBoot_hikaricp.connections.usage` | Milliseconds | Time a connection is in use. |
| Number of active JDBC connections | `SpringBoot_jdbc.connections.active` | Count | Number of active JDBC connections. |
| Number of idle JDBC connections | `SpringBoot_jdbc.connections.idle` | Count | Number of idle JDBC connections. |
| Maximum number of JDBC connections | `SpringBoot_jdbc.connections.max` | Count | Maximum number of JDBC connections. |
| Minimum number of JDBC connections | `SpringBoot_jdbc.connections.min` | Count | Minimum number of JDBC connections. |

## GC-stats {#gc-stats}

Category identifier: `SpringBoot_GC_stats`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| GC Pause | `GC_Pause` | Seconds | Time spent in GC pause |
| GC Allocated | `GC_Allocated` | Bytes | Incremented for an increase in the size of the (young) heap memory pool after one GC to before the next |
| GC Promoted | `GC_Promoted` | Bytes | Count of positive increases in the size of the old generation memory pool before GC to after GC |
| GC handles | `GC_handles` | Count | This metric counts the total number of object references created in an application. |
| Elapsed time in GC | `Elapsed_time_in_GC` | Percentage | This is a percentage of the time elapsed in garbage collection since the last GC cycle. |
| GC throughput | `GC_throughput` | Percentage | This measures the percentage of the total time the application has not spent on garbage collection. |
| Object creation | `Object_Creation` | Percentage | This is a measure of the rate at which instances are created in an application. |
| Reclamation rate | `Reclamation_Rate` | Percentage | This is a measure of the rate at which instances are reclaimed in an application. |
| After GC Used % | `After_GC_Used_Per` | Percentage | The heap space usage immediately after a GC. |
| Time taken by concurrent phase of garbage collection | `SpringBoot_jvm.gc.concurrent.phase.time` | Milliseconds | Time spent in concurrent phases of garbage collection. |
| Size of live data in the heap | `SpringBoot_jvm.gc.live.data.size` | Count | Size of live data after garbage collection. |
| Maximum size of data in the heap | `SpringBoot_jvm.gc.max.data.size` | Count | Maximum size of data that the JVM can hold without running out of memory. |
| Total memory allocated during GC | `SpringBoot_jvm.gc.memory.allocated` | Bytes | Amount of memory allocated during garbage collection. |
| Memory promoted to a different generation | `SpringBoot_jvm.gc.memory.promoted` | Bytes | Amount of memory promoted from young generation to old generation during garbage collection. |
| Percentage of time spent in GC | `SpringBoot_jvm.gc.overhead` | Percentage | Overhead percentage of garbage collection in the JVM. |
| Memory usage after GC | `SpringBoot_jvm.memory.usage.after.gc` | Bytes | Memory usage after garbage collection. |

## JDBC Connection {#jdbc-connection}

Category identifier: `SpringBoot_JDBC_Connection`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Active Connection | `jdbc_connections_active` | Count | the number of database connections currently in use by your application’s JDBC connection pool. |
| Idle Connection | `jdbc_connections_idle` | Count | The number of available (free) JDBC connections in the pool that are not currently in use. |
| Max Connection | `jdbc_connections_max` | Count | The maximum number of JDBC connections that your application’s connection pool is allowed to open |
| Min Connection | `jdbc_connections_min` | Count | The minimum number of JDBC connections that the connection pool keeps open at all times even when the application is idle. |
| HikariCP pool Usage | `HikariCP_pool_Usage` | Percentage | The percentage of the HikariCP pool currently in use. |

## Memory {#memory}

Category identifier: `SpringBoot_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `Heap_Memory_usage` | Percentage | The amount of used Heap memory in percentage |
| JVM Memory\_Max | `Heap_JVM_Memory_Max` | Bytes | The maximum amount of memory in bytes that can be used for memory management |
| Heap JVM\_Memory\_Used | `Heap_JVM_Memory_Used` | Bytes | The amount of used Heap memory in Bytes |
| JVM Memory Committed | `Heap_JVM_Memory_committed` | Bytes | The amount of memory in bytes that is committed for the Java virtual machine to use |
| NonHeap Memory Usage | `NonHeap_Memory_Usage` | Percentage | The amount of used NonHeap memory |
| NonHeap JVM Memory\_Max | `NonHeap_JVM_Memory_Max` | Bytes | The maximum amount of memory in bytes that can be used for memory management |
| NonHeap JVM Memory\_Used | `NonHeap_JVM_Memory_Used` | Bytes | The amount of used NonHeap memory in Bytes |
| NonHeap JVM Memory Committed | `NonHeap_JVM_Memory_Committed` | Bytes | The amount of memory in bytes that is committed for the Java virtual machine to use |
| container memory available | `container_memory_available` | Bytes | Available memory inside the container for application use. |
| container memory major\_page\_faults | `container_memory_major_page_faults` | Count | Number of major page faults requiring disk access. |
| container memory page\_faults | `container_memory_page_faults` | Count | Total memory page faults generated by the container. |
| container memory usage | `container_memory_usage` | Bytes | Current memory usage of the container. |
| k8s container ephemeralstorage\_limit | `k8s_container_ephemeralstorage_limit` | Bytes | Maximum temporary storage allocated to the container. |
| k8s container ephemeralstorage\_request | `k8s_container_ephemeralstorage_request` | Bytes | Requested temporary storage for scheduling decisions. |
| k8s container memory\_limit | `k8s_container_memory_limit` | Bytes | Maximum memory allowed before container termination. |
| k8s container memory\_request | `k8s_container_memory_request` | Bytes | Guaranteed memory reserved for the container. |
| Committed memory in the JVM | `SpringBoot_jvm.memory.committed` | Bytes | Amount of memory committed to the JVM. |
| Maximum memory available to the JVM | `SpringBoot_jvm.memory.max` | Bytes | Maximum amount of memory that can be used by the JVM. |
| Total memory used by the JVM | `SpringBoot_jvm.memory.used` | Bytes | Amount of memory currently used by the JVM |

## Otel exporter {#otel-exporter}

Category identifier: `SpringBoot_exporter`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| spans exported success | `otel_spans_exported_success_total_increase` | Count | Number of spans exported success |
| spans seen | `otel_spans_seen_total_increase` | Count | Number of spans seen |
| spans exported failed | `otel_spans_exported_failed_total_increase` | Count | Number of spans exported failed |
| Pod dropped spans | `otel_dropped_spans_increase_pod_ns_1m` | Count | Number of dropped Pod |
| Pod queue size | `otel_queue_size_pod_ns` | Count | Number of queue size Pod |

## Request {#request}

Category identifier: `SpringBoot_Request`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| HTTP Active Count | `HTTP_Active_Count` | Count | The number of concurrent HTTP Requests |
| HTTP Total Success | `HTTP_Total_Success` | Count | The number of concurrent HTTP Success Request |
| HTTP Total Error | `HTTP_Total_Error` | Count | The number of concurrent HTTP Error Request |

## Sessions {#sessions}

Category identifier: `SpringBoot_Sessions`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tomcat Session Created | `Tomcat_Session_Created` | Count | No of Tomcat session created |
| Tomcat Active Sessions | `Tomcat_Active_Sessions` | Count | No of Active tomcat session. |

## Spring Core {#spring-core}

Category identifier: `SpringBoot_Core`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total number of HTTP requests | `SpringBoot_http.server.requests` | Count | Total number of HTTP requests handled. |
| Number of active HTTP requests | `SpringBoot_http.server.requests.active` | Count | Number of active HTTP requests currently being processed. |
| CPU usage of the process | `SpringBoot_Core.cpu.usage` | Percentage | CPU usage of the process. |
| Maximum number of open files | `SpringBoot_Core.files.max` | Count | Maximum number of file descriptors the process can open |
| Number of open files | `SpringBoot_Core.files.open` | Count | Number of open file descriptors. |
| Global errors in Tomcat | `SpringBoot_tomcat.global.error` | Count | Total number of errors across all Tomcat connectors |
| Total bytes received by Tomcat | `SpringBoot_tomcat.global.received` | Bytes | Total number of bytes received across all Tomcat connectors. |
| Total number of global requests | `SpringBoot_tomcat.global.request` | Count | Total number of requests across all Tomcat connectors. |
| Maximum request time | `SpringBoot_tomcat.global.request.max` | Count | Maximum number of requests handled simultaneously. |
| Total bytes sent by Tomcat | `SpringBoot_tomcat.global.sent` | Bytes | Total number of bytes sent across all Tomcat connectors. |
| Number of servlet errors | `SpringBoot_tomcat.servlet.error` | Count | Number of errors in the servlet. |
| Number of servlet requests | `SpringBoot_tomcat.servlet.request` | Count | Number of requests to the servlet. |
| Maximum servlet request time | `SpringBoot_tomcat.servlet.request.max` | Milliseconds | Maximum number of requests to the servlet. |
| Number of active sessions currently | `SpringBoot_tomcat.sessions.active.current` | Count | Number of active sessions currently. |
| Maximum number of active sessions | `SpringBoot_tomcat.sessions.active.max` | Count | Maximum number of active sessions. |
| Maximum session alive time | `SpringBoot_tomcat.sessions.alive.max` | Count | Maximum number of sessions alive. |
| Number of sessions created | `SpringBoot_tomcat.sessions.created` | Count | Number of sessions created. |
| Number of sessions expired | `SpringBoot_tomcat.sessions.expired` | Count | Number of sessions that have expired. |
| Number of sessions rejected | `SpringBoot_tomcat.sessions.rejected` | Count | Number of busy threads in the Tomcat server. |

## Status {#status}

Category identifier: `Springboot_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| k8s container ready | `k8s_container_ready` | Count | Readiness status of the container. |

## Thread Pool {#thread-pool}

Category identifier: `SpringBoot_Executor`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number of active tasks | `SpringBoot_executor.active` | Count | Number of active executor threads currently running. |
| Number of completed tasks | `SpringBoot_executor.completed` | Count | Number of tasks completed by the executor. |
| Core pool size | `SpringBoot_executor.pool.core` | Count | Core number of threads in the executor pool. |
| Maximum pool size | `SpringBoot_executor.pool.max` | Count | Maximum allowed number of threads in the executor pool. |
| Current pool size | `SpringBoot_executor.pool.size` | Count | Current number of threads in the executor pool. |
| Remaining queue capacity | `SpringBoot_executor.queue.remaining` | Count | Number of remaining spaces in the executor queue. |
| Number of tasks currently in the queue | `SpringBoot_executor.queued` | Count | Number of tasks currently queued for execution. |

## Threads {#threads}

Category identifier: `SpringBoot_Threads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM Threads Live | `JVM_Threads_Live` | Count | The current number of live threads including both daemon and non-daemon threads |
| JVM Threads Daemon | `JVM_Threads_Daemon` | Count | The current number of live daemon threads |
| JVM Threads Peak | `JVM_Threads_Peak` | Count | he peak live thread count since the Java virtual machine started or peak was reset |
| Threads Status Terminated | `Threads-Status-Terminated` | Seconds | No of Threads with Terminated status |
| Threads Status New | `Threads-Status-New` | Seconds | No of Threads with New status |
| Threads Status Blocked | `Threads-Status-Blocked` | Seconds | No of Threads with Blocked status |
| Threads Status Waiting | `Threads-Status-Waiting` | Seconds | No of Threads with Waiting status |
| Threads Status Runnable | `Threads-Status-Runnable` | Seconds | No of Threads with Runnable status |
| Threads Status Timed Waiting | `Threads-Status-Timed-Waiting` | Seconds | No of Threads with Timed-Waiting |
| Number of daemon threads | `SpringBoot_jvm.threads.daemon` | Count | Number of daemon threads running in the JVM. |
| Number of live threads | `SpringBoot_jvm.threads.live` | Count | Number of live threads in the JVM. |
| Peak number of threads | `SpringBoot_jvm.threads.peak` | Count | Peak number of live threads in the JVM. |
| Total number of threads started | `SpringBoot_jvm.threads.started` | Count | Total number of threads started in the JVM. |
| States of JVM threads | `SpringBoot_jvm.threads.states` | Count | State of threads (e.g. running waiting) in the JVM. |
| Number of busy threads | `SpringBoot_tomcat.threads.busy` | Count | Number of busy threads in the Tomcat server. |
| Configured maximum number of threads | `SpringBoot_tomcat.threads.config.max` | Count | Maximum number of threads configured in Tomcat. |
| Current number of threads | `SpringBoot_tomcat.threads.current` | Count | Current number of threads in Tomcat. |
