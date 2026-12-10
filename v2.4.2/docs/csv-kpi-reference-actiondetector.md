---
title: "Action Detector KPI reference"
description: "KPI names, identifiers, units and descriptions for ActionDetector in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.740Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9e95705b-f157-4eee-9004-a998df6ee6c2"
---

Component key: `ActionDetector`. Inventory type: Services.

See also: [Action Detector](heal-services-action-detector.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Queue Name | `ActionDetector##@@##ReadQueueName` | Count | The name of the queue used for reading messages. |
| Write Queue Name | `ActionDetector##@@##WriteQueueName` | Count | the name of the queue used for write operations. |
| Snapshots | `ActionDetector##@@##Snapshots` | Count | It stores the number of incoming/outgoing messages to/from a queue and the redis keys that are not found in redis cluster. This value resets in every service/actiondetector/health/metrics/updateinterval/millisecondsseconds. |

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
| Forensics Suppression Time In Mins | `ActionDetector##@@##ForensicsSuppressionTimeInMins` | Count | Time in minutes for forensic suppression. |
| RMQ Reads | `ActionDetector##@@##RMQReads` | Count | Number of incoming messages from queue anomaly-event-action-messages |
| RMQ Writes | `ActionDetector##@@##RMQWrites` | Count | Number of outgoing messages from queue command-messages |
| Redis Keys Not Available | `ActionDetector##@@##RedisKeysNotAvailable` | Count | Number of redis keys not found in redis cluster. |
| Worker Active Size | `ActionDetector##@@##WorkerActiveSize` | Count | Total number of active threads. |
| Worker Pool Size | `ActionDetector##@@##WorkerPoolSize` | Count | Total number of threads in the pool. |
| Worker Queue Size | `ActionDetector##@@##WorkerQueueSize` | Count | Total number of Messages pending due to active threads = pool size. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Redis Requests | `ActionDetector##@@##RedisRequests` | Count | Action Detector Redis Requests Count |
| Errors | `ActionDetector##@@##Errors` | Count | Action Detector Errors Count |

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
