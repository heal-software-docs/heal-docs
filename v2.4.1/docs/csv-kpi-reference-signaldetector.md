---
title: "Signal Detector KPI reference"
description: "KPI names, identifiers, units and descriptions for SignalDetector in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.653Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1ec5f604-a52c-4989-abe2-31c0b46fac9a"
---

Component key: `SignalDetector`. Inventory type: Services.

See also: [Signal Detector](heal-services-signal-detector.md).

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
| Errors | `SignalDetector##@@##Errors` | Count | It tracks the number of errors encountered. |
| Maintenance Events | `SignalDetector##@@##MaintenanceEvents` | Count | the number of maintenance events triggered by the software. |
| Redis Key Not Found | `SignalDetector##@@##RedisKeyNotFound` | Count | Number of times a Redis key was not found. |
| Signal Close Count | `SignalDetector##@@##SignalCloseCount` | Count | The number of times a signal is closed. |
| Signal Input Queue Read Data | `SignalDetector##@@##SignalInputQueueReadData` | Count | The amount of data read from the signal input queue. |
| Signal Open Count | `SignalDetector##@@##SignalOpenCount` | Count | The number of times a signal is opened. |
| Signal Output Queue Write Data | `SignalDetector##@@##SignalOutputQueueWriteData` | Count | The amount of data written to the signal output queue. |
| Signal Update Count | `SignalDetector##@@##SignalUpdateCount` | Count | The number of times a signal is updated. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Redis Requests | `SignalDetector##@@##RedisRequests` | Count | Signal Detector Redis Requests Count |
| Signal Details Key Errors GET | `SignalDetector##@@##SignalDetailsKeyErrorsGET` | Count | Signal Detector Signal Details Key Errors GET Count |
| Signal Details Key Errors PUT | `SignalDetector##@@##SignalDetailsKeyErrorsPUT` | Count | Signal Detector Signal Details Key Errors PUT Count |
| Signal Details Key Errors DELETE | `SignalDetector##@@##SignalDetailsKeyErrorsDELETE` | Count | Signal Detector Signal Details Key Errors DELETE Count |
| External Signal Input Queue Read Data | `SignalDetector##@@##ExternalSignalInputQueueReadData` | Count | Signal Detector External Signal Input Queue Read Data Count |
| AIOPs Signal Output Queue Write Data | `SignalDetector##@@##AIOPsSignalOutputQueueWriteData` | Count | Signal Detector AIOPs Signal Output Queue Write Data Count |
| Index Request List Queue Size | `SignalDetector##@@##IndexRequestListQueueSize` | Count | Signal Detector Index Request List Queue Size |
| Update Request List Queue Size | `SignalDetector##@@##UpdateRequestListQueueSize` | Count | Signal Detector Update Request List Queue Size |
| Anomaly Helper Queue Size | `SignalDetector##@@##AnomalyHelperQueueSize` | Count | Signal Detector Anomaly Helper Queue Size |
| Failed Queue Size | `SignalDetector##@@##FailedQueueSize` | Count | Signal Detector Failed Open Signal Queue Size |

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
