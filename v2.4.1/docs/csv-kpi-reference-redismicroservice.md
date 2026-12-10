---
title: "Redis Microservice KPI reference"
description: "KPI names, identifiers, units and descriptions for RedisMicroService in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.124Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f0b4236d-05e0-480c-a70c-f35110d55b01"
---

Component key: `RedisMicroService`. Inventory type: Services.

See also: [Redis Microservice](heal-services-redis-microservice.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snapshots | `RedisService##@@##Snapshots` | Count | 'refers to the number or frequency of snapshots taken of a system or applications configuration or state, which can be used for backup, recovery, or analysis purposes.' |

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
| Account Keys | `RedisService##@@##AccountKeys` | Count | A metric that indicates the number of keys used for authentication and authorization purposes. |
| Agent Keys | `RedisService##@@##AgentKeys` | Count | measures the number of keys assigned to agents |
| Application Keys | `RedisService##@@##ApplicationKeys` | Count | No. of Application related keys pushed into redis cluster. |
| Category Keys | `RedisService##@@##CategoryKeys` | Count | The number of unique categories or groupings used to organize data in a system. |
| Component Keys | `RedisService##@@##ComponentKeys` | Count | a unique identifier for a software component. |
| Failure Keys | `RedisService##@@##FailureKeys` | Count | No. of Failed key pushes to redis cluster. |
| Instance Keys | `RedisService##@@##InstanceKeys` | Count | No. of Instance related keys pushed into redis cluster. |
| scheduler Active Size | `RedisService##@@##SchedulerActiveSize` | Count | The number of active threads in the scheduler. |
| Scheduler Pool Size | `RedisService##@@##SchedulerPoolSize` | Count | The size of the thread pool in the scheduler. |
| Scheduler Queue Size | `RedisService##@@##SchedulerQueueSize` | Count | The size of the queue in the scheduler. |
| Service Keys | `RedisService##@@##ServiceKeys` | Count | No. of Service related keys pushed into redis cluster. |
| Supervisor Keys | `RedisService##@@##SupervisorKeys` | Count | No. of Supervisor related keys pushed into redis cluster. |
| Total Keys | `RedisService##@@##TotalKeys` | Count | Total No. of keys pushed into redis cluster. |
| Transaction Keys | `RedisService##@@##TransactionKeys` | Count | No. of Transaction related keys pushed into redis cluster. |
| Worker Active Size | `RedisService##@@##WorkerActiveSize` | Count | Total number of active threads. |
| Worker Pool Size | `RedisService##@@##WorkerPoolSize` | Count | Total number of threads in the pool. |
| Worker Queue Size | `RedisService##@@##WorkerQueueSize` | Count | Total number of Messages pending due to active threads = pool size. |
| Unchanged Keys | `RedisService##@@##UnchangedKeys` | Count | Unchanged Keys for Redis Service |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Parallel Stream Task Executor Worker Pool Size | `RedisService##@@##ParallelStreamTaskExecutorWorkerPoolSize` | Number | The maximum number of parallel stream task executor worker threads. |
| Parallel Stream Task Executor Worker Active Size | `RedisService##@@##ParallelStreamTaskExecutorWorkerActiveSize` | Number | The number of active parallel stream task executor worker threads. |
| Parallel Stream Task Executor Worker Queue Size | `RedisService##@@##ParallelStreamTaskExecutorWorkerQueueSize` | Number | The size of the queue for parallel stream task executor worker threads. |
| Report Keys | `RedisService##@@##ReportKeys` | Count | No. of Report related keys pushed into redis cluster. |
| Parent Application Keys | `RedisService##@@##ParentApplicationKeys` | Count | No. of Parent Application related keys pushed into redis cluster. |
| Application Config Keys | `RedisService##@@##ApplicationConfigKeys` | Count | No. of Application Config related keys pushed into redis cluster. |
| Thread Pool Executor Rejected Task | `RedisService##@@##ThreadPoolExecutorRejectedTask` | Number | The number of tasks rejected by the thread pool executor. |
| Rejected Parallel Stream Threads | `RedisService##@@##RejectedParallelStreamThreads` | Number | The number of parallel stream threads that were rejected by the thread pool. |
| Redis Total Calls | `RedisService##@@##RedisTotalCalls` | Number | Total number of Redis calls made |
| Redis Read Calls | `RedisService##@@##RedisReadCalls` | Number | Total number of Redis read operations (GET HGET etc.) |
| Redis Write Calls | `RedisService##@@##RedisWriteCalls` | Number | Total number of Redis write operations (SET HSET etc.) |
| Redis Delete Calls | `RedisService##@@##RedisDeleteCalls` | Number | Total number of Redis delete operations (DEL HDEL etc.) |
| Redis Failed Calls | `RedisService##@@##RedisFailedCalls` | Number | Total number of failed Redis operations |
| Deleted Keys | `RedisService##@@##DeletedKeys` | Count | Total number of deleted keys |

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
