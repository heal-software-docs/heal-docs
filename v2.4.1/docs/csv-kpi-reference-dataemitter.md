---
title: "Data Emitter KPI reference"
description: "KPI names, identifiers, units and descriptions for DataEmitter in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.861Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6a637f8e-a45c-4f20-a60b-159ccc26e658"
---

Component key: `DataEmitter`. Inventory type: Services.

See also: [Data Emitter](heal-services-data-emitter.md).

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
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Collated Message Outflow | `DataEmitter##@@##CollatedMessageOutflow` | Number | Number of messages that could not be collated and were dropped from processing. |
| OpenSearch Insert Failure | `DataEmitter##@@##OpensearchInsertFailure` | Number | Number of failed insert operations to OpenSearch database. |
| Redis Key Search Failure | `DataEmitter##@@##RedisKeySearchFailure` | Number | Number of failures while searching for keys in Redis. |
| Data Emitter Error Count | `DataEmitter##@@##DataEmitterErrorCount` | Number | Total number of errors encountered by the data emitter component. |
| Static Agg KPI Queue Write Count | `DataEmitter##@@##StaticAggKpiQueueWriteCount` | Number | Number of static aggregated KPI queue write operations. |
| Anomaly Closure Events Queue Write Count | `DataEmitter##@@##AnomalyClosureEventsQueueWriteCount` | Number | Number of anomaly closure events queue write operations. |
| Redis Key Deletion Error Count | `DataEmitter##@@##RedisKeyDeletionErrorCount` | Number | Number of failures while deleting keys from Redis. |
| Redis Connection Error Count | `DataEmitter##@@##RedisConnectionErrorCount` | Number | Number of Redis connection errors encountered. |
| Indexes Queue Max Size | `DataEmitter##@@##IndexesQueueMaxSize` | Number | Maximum number of indexes that can be queued for processing. |
| Index Request Queue Size | `DataEmitter##@@##IndexRequestQueueSize` | Number | Current number of index requests waiting in the queue. |
| Update Request Queue Size | `DataEmitter##@@##UpdateRequestQueueSize` | Number | Current number of update requests waiting in the queue. |
| Delete Request Queue Size | `DataEmitter##@@##DeleteRequestQueueSize` | Number | Current number of delete requests waiting in the queue. |
| Indexes Drop | `DataEmitter##@@##IndexesDrop` | Number | Number of indexes dropped from the queue due to overflow. |
| Add Transactions Count | `DataEmitter##@@##AddTransactionsCount` | Number | Number of add transaction operations performed. |
| Processing Thread Pool Size | `DataEmitter##@@##ProcessingThreadPoolSize` | Number | Current size of the processing thread pool. |
| Processing Thread Pool Core Size | `DataEmitter##@@##ProcessingThreadPoolCoreSize` | Number | Core size of the processing thread pool. |
| Processing Thread Pool Active Threads | `DataEmitter##@@##ProcessingThreadPoolActiveThreads` | Number | Number of currently active threads in the processing thread pool. |
| Processing Thread Pool Queued Tasks | `DataEmitter##@@##ProcessingThreadPoolQueuedTasks` | Number | Number of tasks currently queued in the processing thread pool. |
| Processing Thread Pool Completed Tasks | `DataEmitter##@@##ProcessingThreadPoolCompletedTasks` | Number | Number of tasks completed by the processing thread pool. |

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
