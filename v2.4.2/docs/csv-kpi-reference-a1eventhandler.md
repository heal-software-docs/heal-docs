---
title: "A1 Event Handler KPI reference"
description: "KPI names, identifiers, units and descriptions for A1EventHandler in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.022Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5957919a-be9a-4eac-8f08-ca3f750dc071"
---

Component key: `A1EventHandler`. Inventory type: Services.

See also: [A1 Event Handler](heal-services-percona-introduction.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Plugin Wise Count | `A1EventHandler##@@##PluginWiseCount` | Count | The number of plugins running in the HEAL Appnomic Software. |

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
| Error Count | `A1EventHandler##@@##ErrorCount` | Count | A KPI that tracks the number of errors encountered by the HEAL Appnomic software. |
| Message Executor Active Size | `A1EventHandler##@@##MessageExecutorActiveSize` | Count | the number of active message executors in the software. |
| Message Executor Pool Size | `A1EventHandler##@@##MessageExecutorPoolSize` | Count | the number of message executors in the pool of the software. |
| Message Executor Queue Size | `A1EventHandler##@@##MessageExecutorQueueSize` | Count | the number of messages in the executor queue of the software. |
| RMQ Read Data | `A1EventHandler##@@##RMQReadData` | Count | The data read from the RabbitMQ. |
| RMQWorkerActiveSize | `A1EventHandler##@@##RMQWorkerActiveSize` | Count | The number of active RMQ workers. |
| RMQ Worker Pool Size | `A1EventHandler##@@##RMQWorkerPoolSize` | Count | The size of the RabbitMQ worker pool. |
| RMQ Worker Queue Size | `A1EventHandler##@@##RMQWorkerQueueSize` | Count | The size of the RabbitMQ worker queue. |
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
