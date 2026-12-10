---
title: "AppDynamics App KPI reference"
description: "KPI names, identifiers, units and descriptions for AppDynamics App in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.913Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8d10d7fd-6891-4c08-a362-a6b02ce699a2"
---

Component key: `AppDynamics App`. Inventory type: Application Server.

See also: [AppDynamics Connector](appdynamics-connector/index.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## JVM {#jvm}

Category identifier: `AppD_JVM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Usage Percentage | `JVM_PROCESS_CPU_USAGE_PERCENT` | Percentage | Percentage CPU used by JVM process over the collection interval. |
| Used Percentage | `JVM_MEMORY_NON_HEAP_USED_PERCENT` | Percentage | Percentage of non-heap memory currently in use. |
| Current Usage (MB) | `JVM_MEMORY_NON_HEAP_CURRENT_USAGE_MB` | Megabytes | Non-heap memory used in MB. |
| Custom Current Usage Percentage | `JVM_MEMORY_HEAP_CUSTOM_CURRENT_USAGE_PERCENTAGE` | Percentage | Custom metric: Percentage of heap memory currently in use (similar to Heap Used Percentage). |
| Max Available (MB) | `JVM_MEMORY_NON_HEAP_MAX_AVAILABLE_MB` | Megabytes | Max non-heap memory available to JVM. |
| Process CPU Burnt (Microseconds) | `JVM_PROCESS_CPU_BURNT_MS_PER_MIN` | Microseconds | CPU time consumed by JVM process per minute (milliseconds). |
| Used Percentage | `JVM_MEMORY_HEAP_USED_PERCENT` | Percentage | Percentage of heap memory currently in use. |
| Max Available (MB) | `JVM_MEMORY_HEAP_MAX_AVAILABLE_MB` | Megabytes | Maximum heap memory available (Xmx limit). |
| Committed (MB) | `JVM_MEMORY_HEAP_COMMITTED_MB` | Megabytes | Committed heap memory in MB. |
| Current No. of Threads | `JVM_THREADS_CURRENT_THREAD_COUNT` | count | Current live thread count in the JVM. |
| Current Loaded Class Count | `JVM_CLASSES_CURRENT_LOADED_CLASS_COUNT` | count | Number of classes currently loaded in the JVM. |
| Total Classes Loaded | `JVM_CLASSES_TOTAL_CLASSES_LOADED` | count | Cumulative number of classes loaded since JVM start. |
| Number of Major Collections Per Min | `JVM_GC_MAJOR_COLLECTIONS_PER_MIN` | Count | Count of major/full GCs per minute. |
| Major Collection Time Spent Per Min (ms) | `JVM_GC_MAJOR_COLLECTION_TIME_SPENT_MS_PER_MIN` | Microseconds | Time spent in major/full GC per minute (milliseconds). |
| Minor Collection Time Spent Per Min (ms) | `JVM_GC_MINOR_COLLECTION_TIME_SPENT_MS_PER_MIN` | Microseconds | Time spent in minor GC per minute (milliseconds). |
| Number of Minor Collections Per Min | `JVM_GC_MINOR_COLLECTIONS_PER_MIN` | Count | Count of minor GCs per minute. |

## Workload {#workload}

Category identifier: `AppD_Workload`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average Response Time (ms) | `APPD_AVG_RESPONSE_TIME` | Milliseconds | ''Average response time (ART) spent processing all business transaction or call instances from start to finish. A high response time may indicate slow or stalled transactions, slow database or remote service calls, or problems with backends. Also examine the value for Normal Average Response Time (ms) in the Overall Application Performance and Business Transaction Performance sections of the Metric Browser.'' |
| Calls per Minute | `APPD_CALLS_PER_MIN` | Count | ''The average number of incoming or outgoing calls per minute during the specified time from the node to their destination. A decreased number of calls per minute may indicate problems processing transactions because of code, network or hardware problems and should be investigated further. You might also analyze the number of calls for system sizing purposes.'' |
| Error Page Redirects per Minute | `APPD_ERROR_PAGE_REDIRECTS_PER_MIN` | Count | A number of redirects to a page where any unhandled exceptions that prevents a business transaction from completing successfully. |
| Errors per Minute | `APPD_ERRORS_PER_MIN` | Count | ''Unhandled exceptions and any exception that prevents a business transaction from completing successfully are counted as errors. You can configure error detection to define the types of errors that the agent reports, so you see just those that are most useful for monitoring and troubleshooting your application environment.'' |
| HTTP Error Codes per Minute | `APPD_HTTP_ERROR_CODES_PER_MIN` | Count | HTTP errors include all HTTP calls done outside of a web service call that produced an error. HTTP errors usually indicate underlying code problems and should be resolved as soon as possible. |
| Infrastructure Errors per Minute | `APPD_INFRA_ERRORS_PER_MIN` | Count | Infrastructure errors include errors that occur outside the context of a business transaction. |
| Number of Slow Calls | `APPD_NUMBER_OF_SLOW_CALLS` | Count | The number of instances that meet the criteria defined for a slow transaction. |
| Number of Very Slow Calls | `APPD_NUMBER_OF_VERY_SLOW_CALLS` | Count | Number of instances of this business transaction that meet the criteria defined for a slow transaction. |
| Stall Count | `APPD_STALL_COUNT` | Count | ''Number of instances of this business transaction that meet the criteria defined for a slow transaction. If a transaction hits the stall threshold (takes more than 45 seconds or the set stall threshold to finish), a stall transaction event notification appears on the Events because the transaction might take a very long time to eventually finish or time out. Criteria for slow, very slow, and stalled transaction performance is determined by thresholds you define. A high stall count impacts application performance and results in slow transactions.'' |
