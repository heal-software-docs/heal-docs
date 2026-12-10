---
title: "Scheduler Service KPI reference"
description: "KPI names, identifiers, units and descriptions for SchedulerService in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.025Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c2a8a2dd-dbfd-43d9-a1bf-de5b0c09af6e"
---

Component key: `SchedulerService`. Inventory type: Services.

See also: [Scheduler Service](heal-services-scheduler-service.md).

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
| Collation Messages Write Count | `SchedulerService##@@##CollationMessagesWriteCount` | Number | The count of messages written by a MySQL collation module. |
| Error count | `SchedulerService##@@##ErrorCount` | Number | A KPI that tracks the number of errors encountered by the HEAL Appnomic software. |
| Collation Messages Write Errors | `SchedulerService##@@##CollationMessagesWriteErrors` | Number | The count of errors that occurred while writing messages by a MySQL collation module. |
| Redis Keys Unavailable | `SchedulerService##@@##RedisKeysNotFound` | Number | the number of Redis keys that are not available or inaccessible. |
| Worker Active Size | `SchedulerService##@@##WorkerActiveSize` | Number | the number of active worker threads in the thread pool. |
| Worker Pool Size | `SchedulerService##@@##WorkerPoolSize` | Number | the maximum number of worker threads in the thread pool. |
| Worker Queue Size | `SchedulerService##@@##WorkerQueueSize` | Number | the size of the work queue for the thread pool. |
| Command Messages Write Count | `SchedulerService##@@##CommandMessagesWriteCount` | Number | The count of messages written by a MySQL command module. |
| Command Messages Write Errors | `SchedulerService##@@##CommandMessagesWriteErrors` | Number | The count of errors that occurred while writing messages by a MySQL command module. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Snapshots | `SchedulerService##@@##Snapshots` | Count | The current number of snapshot metrics being tracked |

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
