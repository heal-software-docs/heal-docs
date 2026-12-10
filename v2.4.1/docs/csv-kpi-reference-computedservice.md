---
title: "Computed Service KPI reference"
description: "KPI names, identifiers, units and descriptions for ComputedService in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.819Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5bcca4cd-61b7-40df-9606-9d026c1536ea"
---

Component key: `ComputedService`. Inventory type: Services.

See also: [Computed Service](heal-services-computed-service.md).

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
| Errors | `HealComputeService##@@##Errors` | Number | It tracks the number of errors encountered. |
| Opensearch Inserts | `HealComputeService##@@##OpensearchBatchInserts` | Number | Total number of records inserted into the OpenSearch database. |
| Opensearch Write Errors | `HealComputeService##@@##OpensearchWriteErrors` | Number | Number of write errors encountered during interactions with OpenSearch database. |
| Redis Key Not Found | `HealComputeService##@@##RedisKeyNotFound` | Number | Counts of redis keys not found |
| Rmq Read Errors | `HealComputeService##@@##RmqReadErrors` | Number | Errors occurred while reading data from RMQ |
| Rmq Write Errors | `HealComputeService##@@##RmqWriteErrors` | Number | Errors while writing data to RMQ occurred |
| Threadpool Workers Active Size | `HealComputeService##@@##WorkerActiveSize` | Number | The number of active workers in the thread pool. |
| Threadpool Workers Pool Size | `HealComputeService##@@##WorkerPoolSize` | Number | The maximum number of workers allowed in the thread pool. |
| Threadpool Workers Queue Size | `HealComputeService##@@##WorkerQueueSize` | Number | The size of the worker queue in the thread pool. |
| Snapshots | `HealComputeService##@@##Snapshots` | Number | 'refers to the number or frequency of snapshots taken of a system or applications configuration or state, which can be used for backup, recovery, or analysis purposes.' |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| OpenSearch Data Queue Size | `HealComputeService##@@##OsDataQueueSize` | Number | Current size of the OpenSearch data queue waiting to be indexed. |
| Delay Data Queue Size | `HealComputeService##@@##DelayDataQueueSize` | Number | Current size of the delay data queue waiting to be processed. |
| Delay Data Overflow Count | `HealComputeService##@@##DelayDataOverflows` | Number | Number of times the delay data queue has overflowed. |
| OpenSearch Data Overflow Count | `HealComputeService##@@##OSDataOverflows` | Number | Number of times the OpenSearch data queue has overflowed. |
| Scheduler Thread Pool Rejected Tasks | `HealComputeService##@@##SchedulerThreadPoolRejectedTask` | Number | Number of tasks rejected by the scheduler thread pool. |
| Scheduler Thread Pool Size | `HealComputeService##@@##SchedulerPoolSize` | Number | Current size of the scheduler thread pool. |
| Scheduler Thread Pool Active Count | `HealComputeService##@@##SchedulerActiveSize` | Number | Number of currently active threads in the scheduler thread pool. |
| Scheduler Thread Pool Queue Size | `HealComputeService##@@##SchedulerQueueSize` | Number | Current size of the scheduler thread pool queue. |
| Worker Thread Pool Rejected Tasks | `HealComputeService##@@##ThreadPoolRejectedTask` | Number | Number of tasks rejected by the worker thread pool. |
| OpenSearch Batch Insert Failures | `HealComputeService##@@##OpenSearchBatchInsertFailures` | Number | Number of failed batch insert operations to OpenSearch. |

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
