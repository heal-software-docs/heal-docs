---
title: "Reporting Data Service KPI reference"
description: "KPI names, identifiers, units and descriptions for ReportingDataService in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.797Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "522e1242-858f-4d99-8c9e-3123749c9a06"
---

Component key: `ReportingDataService`. Inventory type: Services.

See also: [Reporting Service](heal-services-reporting-service.md).

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Errors | `ReportingDataService##@@##Errors` | Number | It tracks the number of errors encountered. |
| Failed Reports | `ReportingDataService##@@##FailedReports` | Number | The number of reports that failed to generate or complete during a specific time period. |
| OpenSearch errors | `ReportingDataService##@@##OpenSearchErrors` | Number | The total number of errors that occurred while querying or indexing documents in OpenSearch. |
| Missing Redis Keys | `ReportingDataService##@@##RedisKeysNotFound` | Number | Number of missing redis keys |
| Generated reports | `ReportingDataService##@@##ReportsCount` | Number | Number of successfully generated reports |
| WorkerActiveSize | `ReportingDataService##@@##WorkerActiveSize` | Number | the number of active worker threads in the thread pool. |
| WorkerPoolSize | `ReportingDataService##@@##WorkerPoolSize` | Number | the maximum number of worker threads in the thread pool. |
| WorkerQueueSize | `ReportingDataService##@@##WorkerQueueSize` | Number | the size of the work queue for the thread pool. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |

## Memory {#memory}

Category identifier: `AppserverMemory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `HeapMemoryUsage-used` | Bytes | Total amount of heap memory being used by the application. |
| Max NonHeap Memory | `NonHeapMemoryUsage-committed` | Kilobytes | the maximum amount of non-heap memory used by the HEAL Appnomic software. |
| Max Heap Memory | `HeapMemoryUsage-committed` | Kilobytes | the maximum amount of heap memory used by the HEAL Appnomic software. |
| NonHeap Memory Usage | `NonHeapMemoryUsage-used` | Bytes | Current Non-heap memory usage (in MB) of the server. |

## Uncategorized {#uncategorized}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Thread Count | `ThreadCount` | Count | Total number of threads currently running in the system. |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |
