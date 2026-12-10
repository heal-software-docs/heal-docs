---
title: "Kafka MirrorMaker KPI reference"
description: "KPI names, identifiers, units and descriptions for Kafka MirroMaker in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.128Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ae694c78-d6c8-40c0-a25e-085eae85f9b6"
---

Component key: `Kafka MirroMaker`. Inventory type: Message Broker.

Related guide: [6\. Define Index Pattern:](elasticsearch-connector-define-index-pattern.md).

## Connector Level {#connector-level}

Category identifier: `kafka_mm_Connector_Level`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Task Count | `kafka-mm-connector-metrics##@@##connector-total-task-count` | Count | Task Count |
| Failed Task Count | `kafka-mm-connector-metrics##@@##connector-failed-task-count` | Count | Failed Task Count |
| Paused Task Count | `kafka-mm-connector-metrics##@@##connector-paused-task-count` | Count | Paused Task Count |
| Connector | `kafka-mm-connect-worker-metrics##@@##connector-count` | Count | Connector Count |
| Task | `kafka-mm-connect-worker-metrics##@@##task-count` | Count | Task Count |
| Task Startup Attempts | `kafka-mm-connect-worker-metrics##@@##task-startup-attempts-total` | Count | Task Startup Attempts Total |
| Task Startup Failure % | `kafka-mm-connect-worker-metrics##@@##task-startup-failure-percentage` | Percentage | Task Startup Failure % |

## Consumer Lag {#consumer-lag}

Category identifier: `kafka_mm_Consumer_Lag`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Records Lag | `kafka-mm-consumer-fetch-manager-metrics##@@##records-lag-max` | Count | Records Lag |
| Records Consumed Rate | `kafka-mm-consumer-fetch-manager-metrics##@@##records-consumed-rate` | RecordsPerSec | Records Consumed Rate |
| Bytes Consumed Rate | `kafka-mm-consumer-fetch-manager-metrics##@@##bytes-consumed-rate` | BytesPerSec | Bytes Consumed Rate |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |
| System Load Average | `SystemLoadAverage` | Ratio | System Load Average |
| System Cpu Load | `SystemCpuLoad` | Ratio | System Cpu Load |
| Open Files | `OpenFileDescriptorCount` | Count | Open Files |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Memory {#memory}

Category identifier: `AppserverMemory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `HeapMemoryUsage-used` | Bytes | Total amount of heap memory being used by the application. |
| NonHeap Memory Usage | `NonHeapMemoryUsage-used` | Bytes | Current Non-heap memory usage (in MB) of the server. |
| Max NonHeap Memory | `NonHeapMemoryUsage-committed` | Kilobytes | the maximum amount of non-heap memory used by the HEAL Appnomic software. |
| Max Heap Memory | `HeapMemoryUsage-committed` | Kilobytes | the maximum amount of heap memory used by the HEAL Appnomic software. |

## Producer {#producer}

Category identifier: `kafka_mm_Producer`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Record Send Rate | `kafka-mm-producer-metrics##@@##record-send-rate` | RecordsPerSec | Record Send Rate |
| I/O Ratio | `kafka-mm-producer-metrics##@@##io-ratio` | Ratio | I/O Ratio |
| Record Error Rate | `kafka-mm-producer-metrics##@@##record-error-rate` | RecordsPerSec | Record Error Rate |

## Replication Lag {#replication-lag}

Category identifier: `kafka_mm_Replication_Lag`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Data Byte Rate | `kafka-mm-mirror-source-connector##@@##byte-rate` | BytesPerSecond | Rate of data transfer in bytes per second |
| Replication Latency | `kafka-mm-mirror-source-connector##@@##replication-latency-ms` | Milliseconds | Time taken for replication between source and target (ms) |
| Record Processing Rate | `kafka-mm-mirror-source-connector##@@##record-rate` | RecordPerSec | Rate of records processed per second |
| Total Record Count | `kafka-mm-mirror-source-connector##@@##record-count` | Count | Total number of records processed |
| Data Byte Count | `kafka-mm-mirror-source-connector##@@##byte-count` | Bytes | Cumulative data processed in bytes |
| Record Age | `kafka-mm-mirror-source-connector##@@##record-age-ms` | Milliseconds | Age of the oldest unprocessed record (ms) |
| Replication Latency | `kafka-mm-mirror-source-connector##@@##replication-latency-ms-max` | Milliseconds | Replication Latency |

## Source Records {#source-records}

Category identifier: `kafka_mm_Source_Records`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Poll Batch Max Time | `kafka-mm-source-task-metrics##@@##poll-batch-max-time-ms` | Milliseconds | Maximum time taken to poll a batch of records (ms) |
| Max Active Source Records | `kafka-mm-source-task-metrics##@@##source-record-active-count-max` | Count | Maximum number of active source records in memory |
| Source Record Write Rate | `kafka-mm-source-task-metrics##@@##source-record-write-rate` | RecordPerSec | Rate at which source records are written (records/sec) |
| Source Record Poll Total | `kafka-mm-source-task-metrics##@@##source-record-poll-total` | Count | Total number of source records polled |
| Current Active Source Records | `kafka-mm-source-task-metrics##@@##source-record-active-count` | Count | Current number of active source records in memory |
| Poll Batch Average Time | `kafka-mm-source-task-metrics##@@##poll-batch-avg-time-ms` | Milliseconds | Average time taken to poll a batch of records (ms) |
| Source Record Poll Rate | `kafka-mm-source-task-metrics##@@##source-record-poll-rate` | RecordPerSec | Rate at which source records are polled (records/sec) |
| Average Active Source Records | `kafka-mm-source-task-metrics##@@##source-record-active-count-avg` | Count | Average number of active source records in memory |
| Total Source Records Written | `kafka-mm-source-task-metrics##@@##source-record-write-total` | Count | Cumulative number of source records written |

## Task Level {#task-level}

Category identifier: `kafka_mm_Task_Level`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Batch Size Max | `kafka-mm-connector-task-metrics##@@##batch-size-avg` | Count | Batch Size Max |
| Offset Commit Success % | `kafka-mm-connector-task-metrics##@@##offset-commit-success-percentage` | Percentage | Offset Commit Success % |
| Offset Commit Failure % | `kafka-mm-connector-task-metrics##@@##offset-commit-failure-percentage` | Percentage | Offset Commit Failure % |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |

## Utilization {#utilization}

Category identifier: `kafka_mm_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| IO Utilization Ratio | `kafka-mm-connect-metrics##@@##io-ratio` | Ratio | Ratio of IO operations used compared to available capacity |
