---
title: "Job Executor KPI reference"
description: "KPI names, identifiers, units and descriptions for JobExecutor in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.871Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "05178127-055e-4161-984a-59feb310f0ee"
---

Component key: `JobExecutor`. Inventory type: Services.

See also: [Job Executor](heal-services-job-executor.md).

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
| Collation Messages Read Count | `JobsExecutor##@@##CollationMessagesReadCount` | Number | The count of messages read by a MySQL collation module. |
| Error count | `JobsExecutor##@@##ErrorCount` | Number | A KPI that tracks the number of errors encountered by the HEAL Appnomic software. |
| Redis Keys Unavailable | `JobsExecutor##@@##RedisKeysNotFound` | Number | the number of Redis keys that are not available or inaccessible. |
| Worker Active Size | `JobsExecutor##@@##WorkerActiveSize` | Number | the number of active worker threads in the thread pool. |
| Worker Pool Size | `JobsExecutor##@@##WorkerPoolSize` | Number | the maximum number of worker threads in the thread pool. |
| Worker Queue Size | `JobsExecutor##@@##WorkerQueueSize` | Number | the size of the work queue for the thread pool. |
| Total Transformation Jobs | `JobsExecutor##@@##TotalTransformationJobs` | Number | The total number of transformation jobs currently running in the system. |
| Scheduler Keys | `JobsExecutor##@@##SchedulerKeys` | Number | No. of Scheduler related keys pushed into redis cluster. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| OS Bulk Threads Pool Size | `JobsExecutor##@@##OSBulkThreadsPoolSize` | Number | The maximum number of OS bulk operation threads in the thread pool. |
| OS Bulk Threads Active Size | `JobsExecutor##@@##OSBulkThreadsActiveSize` | Number | The number of active OS bulk operation threads in the thread pool. |
| OS Bulk Threads Queue Size | `JobsExecutor##@@##OSBulkThreadsQueueSize` | Number | The size of the queue for OS bulk operation threads. |
| SDG Threads Pool Size | `JobsExecutor##@@##SDGThreadsPoolSize` | Number | The maximum number of SDG operation threads in the thread pool. |
| SDG Threads Active Size | `JobsExecutor##@@##SDGThreadsActiveSize` | Number | The number of active SDG operation threads in the thread pool. |
| SDG Threads Queue Size | `JobsExecutor##@@##SDGThreadsQueueSize` | Number | The size of the queue for SDG operation threads. |
| Parallel Stream Pool Size | `JobsExecutor##@@##ParallelStreamPoolSize` | Number | The maximum number of parallel stream threads in the thread pool. |
| Parallel Stream Active Size | `JobsExecutor##@@##ParallelStreamActiveSize` | Number | The number of active parallel stream threads in the thread pool. |
| Parallel Stream Queue Size | `JobsExecutor##@@##ParallelStreamQueueSize` | Number | The size of the queue for parallel stream threads. |
| Rejected Worker Threads | `JobsExecutor##@@##RejectedWorkerThreads` | Number | The number of worker threads that were rejected by the thread pool. |
| Rejected OS Bulk Threads | `JobsExecutor##@@##RejectedOSBulkThreads` | Number | The number of OS bulk threads that were rejected by the thread pool. |
| Rejected SDG Threads | `JobsExecutor##@@##RejectedSDGThreads` | Number | The number of SDG threads that were rejected by the thread pool. |
| Rejected Parallel Stream Threads | `JobsExecutor##@@##RejectedParallelStreamThreads` | Number | The number of parallel stream threads that were rejected by the thread pool. |
| Total Redis Key Creation Jobs | `JobsExecutor##@@##TotalRedisKeyCreationJobs` | Number | The total number of Redis key creation jobs processed. |
| Total Host Unavailability Jobs | `JobsExecutor##@@##TotalHostUnavailabilityJobs` | Number | The total number of host unavailability jobs processed. |
| Redis Requests | `JobsExecutor##@@##RedisRequests` | Number | The total number of Redis requests made. |
| Redis Key Writes | `JobsExecutor##@@##RedisKeyWrites` | Number | The total number of Redis key write operations. |
| Command Messages Write Count | `JobsExecutor##@@##CommandMessagesWriteCount` | Number | The count of command messages written to queues. |
| Command Messages Write Errors | `JobsExecutor##@@##CommandMessagesWriteErrors` | Number | The count of errors that occurred while writing command messages to queues. |
| Baseline Requests Completed | `JobsExecutor##@@##BaselineRequestsCompleted` | Number | The count of baseline requests completed successfully. |
| Write Signal Close Queue Count | `JobsExecutor##@@##WriteSignalCloseQueueCount` | Number | The count of write operations to signal close queue. |
| AIOPs Signal Output Queue Write Data | `JobsExecutor##@@##AIOPsSignalOutputQueueWriteData` | Number | The count of AIOps data written to signal output queue. |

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

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Write Signal Notification Queue Count | `JobsExecutor##@@##WriteSignalNotificationQueueCount` | Number | The count of write operations to signal notification queue. |
| Signal Output Queue Write Data | `JobsExecutor##@@##SignalOutputQueueWriteData` | Number | The count of data written to signal output queue. |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |
