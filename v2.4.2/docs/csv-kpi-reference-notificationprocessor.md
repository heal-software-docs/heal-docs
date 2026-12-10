---
title: "Notification Processor KPI reference"
description: "KPI names, identifiers, units and descriptions for NotificationProcessor in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.030Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b54e6940-549a-4ee1-8e4b-2983a98603a1"
---

Component key: `NotificationProcessor`. Inventory type: Services.

See also: [Notification Processor](heal-services-notification-processor.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Queue Name | `NotificationProcessor##@@##ReadQueueName` | Count | Name of the queue from which messages are consumed |
| Write Queue Name | `NotificationProcessor##@@##WriteQueueName` | Count | Name of the queue to which messages are published |
| Snapshots | `NotificationProcessor##@@##Snapshots` | Count | No. of Component Related keys pushed into redis cluster. |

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
| Rmq Read Data | `NotificationProcessor##@@##RMQReads` | Count | Number of incoming messages from read Queue Name queue |
| Rmq Write Data | `NotificationProcessor##@@##RMQWrites` | Count | Number of outgoing messages to write Queue Name queue |
| Errors | `NotificationProcessor##@@##Errors` | Count | It tracks the number of errors encountered. |
| Rmq Read Signal Messages | `NotificationProcessor##@@##RmqReadSignalMessages` | Count | Notification Processor Rmq Read Signal Messages |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Redis Requests | `NotificationProcessor##@@##RedisRequests` | Count | Notification Processor Redis Requests Count |
| Total RMQ Reads | `NotificationProcessor##@@##TotalRMQReads` | Count | Notification Processor Total RMQ Reads Count |
| Rmq Read Custom Alert Messages | `NotificationProcessor##@@##RmqReadCustomAlertMessages` | Count | Notification Processor Rmq Read Custom Alert Messages Count |
| Rmq Read Anomaly Messages | `NotificationProcessor##@@##RmqReadAnomalyMessages` | Count | Notification Processor Rmq Read Anomaly Messages Count |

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
