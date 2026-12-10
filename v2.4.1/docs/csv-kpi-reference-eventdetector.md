---
title: "Event Detector KPI reference"
description: "KPI names, identifiers, units and descriptions for EventDetector in the HEAL component inventory."
reading_time: 7
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.813Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5bc264ba-235b-40b8-99a6-c9a60323bbfe"
---

Component key: `EventDetector`. Inventory type: Services.

See also: [Event Detector](hardware-requirements-for-event-detector.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Aggregated Kpi Queue Name | `EventDetector##@@##ReadAggregatedKpiQueueName` | Count | The name of the queue used to read aggregated KPI data. |
| Read Violated Event Queue Name | `EventDetector##@@##ReadViolatedEventQueueName` | Count | The name of the queue used to read violated event data. |
| Read Nor Threshold Queue Name | `EventDetector##@@##ReadNorThresholdQueueName` | Count | The name of the queue used to read the NOR threshold data. |
| Write Anomaly Output Signal Queue Name | `EventDetector##@@##WriteAnomalyOutputSignalQueueName` | Count | Name of anomaly event signal messages queue |
| Write Anomaly Output Action Queue Name | `EventDetector##@@##WriteAnomalyOutputActionQueueName` | Count | Name of anomaly event action messages queue |
| Snapshots | `EventDetector##@@##Snapshots` | Count | It stores the number of incoming/outgoing messages to/from a queue and the redis keys that are not found in redis cluster. This value resets in every service/eventdetector/health/metrics/updateinterval/millisecondsseconds. |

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
| Read Count Aggregated Kpi Queue | `EventDetector##@@##ReadCountAggregatedKpiQueue` | Count | Number of incoming messages from ReadAggregatedKpiQueueName queue |
| Write Count Anomaly Action Queue | `EventDetector##@@##WriteCountAnomalyActionQueue` | Count | Number of incoming messages from ReadAnomalyQueueName queue |
| Kpis Processed For Nor Threshold | `EventDetector##@@##KpisProcessedForNorThreshold` | Count | Processed threshold events by event-detector |
| Write Count Anomaly Signal Queue | `EventDetector##@@##WriteCountAnomalySignalQueue` | Count | Number of outgoing messages to WriteAnomalyOutputSignalQueueName queue |
| Rmq Write Errors | `EventDetector##@@##RmqWriteErrors` | Count | No. of errors while pushing data into rabbitmq |
| Violation Count | `EventDetector##@@##ViolationCount` | Count | Indicates the number of times a particular threshold or rule has been violated. |
| Anomaly Count | `EventDetector##@@##AnomalyCount` | Count | refers to the number of detected anomalies or unusual events. |
| Redis Keys Not Found | `EventDetector##@@##RedisKeysNotFound` | Count | No. of redis keys not found in redis cluster |
| Worker Active Size | `EventDetector##@@##WorkerActiveSize` | Count | Total number of active threads |
| Worker Pool Size | `EventDetector##@@##WorkerPoolSize` | Count | Total number of threads in the pool |
| Worker Queue Size | `EventDetector##@@##WorkerQueueSize` | Count | Total number of Messages pending due to active threads = pool size |
| Aggregated Kpi Processing Errors | `EventDetector##@@##AggregatedKpiProcessingErrors` | Count | refers to the number of errors encountered while processing aggregated KPIs. |
| Violated Event Processing Errors | `EventDetector##@@##ViolatedEventProcessingErrors` | Count | Total number of validation errors while processing input Violated events data |
| Nor Threshold Processing Errors | `EventDetector##@@##NorThresholdProcessingErrors` | Count | Total number of validation errors while processing input Nor threshold data |
| Min Process Time Violated Event | `EventDetector##@@##MinProcessTimeViolatedEvent` | Count | Minimum process time for processing Violated events data |
| Max Process Time Violated Event | `EventDetector##@@##MaxProcessTimeViolatedEvent` | Milliseconds | Maximum process time for processing Violated events data |
| Slow Aggregated Kpi Events | `EventDetector##@@##SlowAggregatedKpiEvents` | Milliseconds | Average process time for processing Aggregated KPI data |
| Min Process Time Aggregated KPI | `EventDetector##@@##MinProcessTimeAggregatedKPI` | Milliseconds | Minimum process time for processing Aggregated KPI data |
| Max Process Time Aggregated KPI | `EventDetector##@@##MaxProcessTimeAggregatedKPI` | Milliseconds | Maximum process time for processing Aggregated KPI data |
| Kpis Processed For Violated Events | `EventDetector##@@##KpisProcessedForViolatedEvents` | Milliseconds | Processed violated events by event-detector |
| Min Time Nor Threshold | `EventDetector##@@##MinTimeNorThreshold` | Milliseconds | Minimum process time for processing Nor threshold data |
| Max Time Nor Threshold | `EventDetector##@@##MaxTimeNorThreshold` | Milliseconds | Maximum process time for processing Nor threshold data |
| Threshold For Nor Threshold | `EventDetector##@@##ThresholdForNorThreshold` | Milliseconds | 'Any Nor threshold event processing time that breaches this threshold, will be counted as a SlowThresholdEvent' |
| Kpis Processed For Aggregate KPIs | `EventDetector##@@##KpisProcessedForAggregateKPIs` | Count | Processed aggregated kpis by event-detector |
| Read Count Nor Threshold Queue | `EventDetector##@@##ReadCountNorThresholdQueue` | Count | Number of incoming messages from ReadNorThresholdQueueName queue |
| Read Count Violated Event Queue | `EventDetector##@@##ReadCountViolatedEventQueue` | Count | Number of incoming messages from ReadViolatedEventQueueName queue |
| Rmq Read Errors | `EventDetector##@@##RmqReadErrors` | Count | No. of errors while reading data from rabbitmq |
| Slow Threshold Events | `EventDetector##@@##SlowThresholdEvents` | Count | No. of slow nor threshold events processed |
| Slow Violated Events | `EventDetector##@@##SlowViolatedEvents` | Count | No. of slow violated events processed |
| Threshold For Aggregated KPI | `EventDetector##@@##ThresholdForAggregatedKPI` | Count | Any aggregated kpi processing time that breaches this threshold,Any aggregated kpi processing time that breaches this threshold, will be counted as a SlowAggregatedKpiEvent |
| Threshold For Violated Event | `EventDetector##@@##ThresholdForViolatedEvent` | Count | Any violated event processing time that breaches this threshold,Any violated event processing time that breaches this threshold, will be counted as a SlowViolatedEvents |
| Cassandra Write Errors | `EventDetector##@@##CassandraWriteErrors` | Count | Total no. of errors occured while pushing data into cassandra |
| Cassandra Batch Inserts | `EventDetector##@@##CassandraBatchInserts` | Count | The number of insert operations performed in batches in a Cassandra database. |
| Current Batch Queue Size | `EventDetector##@@##CurrentBatchQueueSize` | Count | Current pending messages in the internal queue |
| Cassandra Batch Queue Size | `EventDetector##@@##CassandraBatchQueueSize` | Count | Max size cap of the internal queue based on the service/eventdetector/cassandra/batch/queue/max/size consul key |
| Open Search Batch Inserts | `EventDetector##@@##OpenSearchBatchInserts` | Count | Total no. of inserts into opensearch |
| OpenSearch Batch Queue Size | `EventDetector##@@##OpenSearchBatchQueueSize` | Count | Max size cap of the internal queue based on the service/eventdetector/opensearch/batch/queue/max/size consul key |
| OpenSearch Errors | `EventDetector##@@##OpenSearchErrors` | Count | Total no. of errors occured while processing data for pushing into opensearch |
| Open Search Write Errors | `EventDetector##@@##OpenSearchWriteErrors` | Count | Total no. of errors occured while pushing data into opensearch |
| Delay Threshold Queue Removed Keys | `EventDetector##@@##DelayQueueRemovedKeys` | Number | Keys removed from delay threshold queue |
| Delay Threshold Queue Size | `EventDetector##@@##DelayThresholdQueueSize` | Number | The number of requests queued in the delay threshold queue. |
| Delay Threshold Queue Max size | `EventDetector##@@##DelayThresholdQueueMaxSize` | Number | The maximum number of requests that can be queued in the delay threshold queue. |
| Duplicate Nor Thresholds | `EventDetector##@@##DuplicateNorThresholds` | Number | The maximum number of duplicate messages is allowed before an alert is triggered. |
| INSERT Queries Queue Size | `EventDetector##@@##IndexRequestQueueSize` | Number | the number of insert queries currently queued for processing. |
| Instance Kpi Thresholds Map Size | `EventDetector##@@##InstanceKpiThresholdsMapSize` | Number | the number of key performance indicator (KPI) threshold values configured for the system instance. |
| Processed Instance Kpi Thresholds Messages | `EventDetector##@@##InstanceKpiThresholdsMessages` | Number | Instance Kpi Thresholds Messages Processed |
| Received Instance Kpi Thresholds Messages | `EventDetector##@@##InstanceKpiThresholdsReceived` | Number | Instance Kpi Thresholds Messages Received |
| Old Nor Thresholds | `EventDetector##@@##OldNorThresholds` | Number | Number of times a request crossed the old/new gen threshold while garbage collection. |
| OpenSearch GET Requests | `EventDetector##@@##OpenSearchGetRequests` | Number | Total number of GET requests made to OpenSearch. |
| OpenSearch Max Queue Size | `EventDetector##@@##OpenSearchMaxQueueSize` | Number | The maximum size of the request queue in OpenSearch. |
| OpenSearch UPDATE Requests | `EventDetector##@@##OpenSearchUpdates` | Number | Total number of UPDATE requests made to OpenSearch. |
| Transaction Kpi Thresholds Map Size | `EventDetector##@@##TransactionKpiThresholdsMapSize` | Number | The size of the transaction KPI thresholds map. |
| Processed Instance Kpi Thresholds Messages | `EventDetector##@@##TransactionKpiThresholdsMessages` | Number | Instance Kpi Thresholds Messages Processed |
| Received Instance Kpi Thresholds Messages | `EventDetector##@@##TransactionKpiThresholdsReceived` | Number | Instance Kpi Thresholds Messages Received |
| UPDATE Queries Queue Size | `EventDetector##@@##UpdateRequestQueueSize` | Number | The size of the queue of pending UPDATE queries. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Anomaly Close Count | `EventDetector##@@##AnomalyCloseCount` | Number | Number of anomaly close events processed |
| Anomaly Close Processing Errors | `EventDetector##@@##AnomalyCloseProcessingErrors` | Number | Number of errors during anomaly closure processing |
| Anomaly Close Processing Success | `EventDetector##@@##AnomalyCloseProcessingSuccess` | Number | Number of successful anomaly closure processing operations |
| Anomaly Conversion Errors | `EventDetector##@@##AnomalyConversionErrors` | Number | Number of errors during anomaly data conversion |
| Anomaly Create Count | `EventDetector##@@##AnomalyCreateCount` | Number | Number of anomaly creation events |
| Anomaly Update Count | `EventDetector##@@##AnomalyUpdateCount` | Number | Number of anomaly update events |
| Event Count | `EventDetector##@@##EventCount` | Number | Number of events processed |
| Index Request Queue Overflow Count | `EventDetector##@@##IndexRequestQueueOverflowCount` | Number | Number of times the index request queue has overflowed |
| Kpis Processed For Nor Closed Threshold | `EventDetector##@@##KpisProcessedForNorClosedThreshold` | Number | Number of KPIs processed for NOR closed thresholds |
| Last Index Request Data Drop Time | `EventDetector##@@##LastIndexRequestDataDropTime` | Number | Timestamp of the last index request data drop |
| Last Update By Query Request Data Drop Time | `EventDetector##@@##LastUpdateByQueryRequestDataDropTime` | Number | Timestamp of the last update-by-query request data drop |
| Last Update Request Data Drop Time | `EventDetector##@@##LastUpdateRequestDataDropTime` | Number | Timestamp of the last update request data drop |
| Max Time Nor Closed Threshold | `EventDetector##@@##MaxTimeNorClosedThreshold` | Number | Maximum processing time for NOR closed thresholds in milliseconds |
| Min Time Nor Closed Threshold | `EventDetector##@@##MinTimeNorClosedThreshold` | Number | Minimum processing time for NOR closed thresholds in milliseconds |
| Nor Closed Threshold Processing Errors | `EventDetector##@@##NorClosedThresholdProcessingErrors` | Number | Number of errors during NOR closed threshold processing |
| Read Count Nor Closed Threshold Queue | `EventDetector##@@##ReadCountNorClosedThresholdQueue` | Number | Number of incoming messages from NOR closed threshold queue |
| Read Count Receive Anomaly Close Queue | `EventDetector##@@##ReadCountReceiveAnomalyCloseQueue` | Number | Number of incoming messages from anomaly closure queue |
| Redis Requests | `EventDetector##@@##RedisRequests` | Number | Number of Redis requests made |
| Slow Anomaly Close Events | `EventDetector##@@##SlowAnomalyCloseEvents` | Number | Number of slow anomaly closure events processed |
| Slow Nor Threshold Events | `EventDetector##@@##SlowNorThresholdEvents` | Number | Number of slow NOR threshold events processed |
| Threshold For Nor Closed Threshold | `EventDetector##@@##ThresholdForNorClosedThreshold` | Number | Processing time threshold for NOR closed thresholds in seconds |
| Total Anomaly Count | `EventDetector##@@##TotalAnomalyCount` | Number | Total number of anomalies (create update close) |
| Update By Query Request Queue Overflow Count | `EventDetector##@@##UpdateByQueryRequestQueueOverflowCount` | Number | Number of times the update-by-query request queue has overflowed |
| Update Request Queue Overflow Count | `EventDetector##@@##UpdateRequestQueueOverflowCount` | Number | Number of times the update request queue has overflowed |
| Worker Active Size Anomaly Closure | `EventDetector##@@##WorkerActiveSizeAnomalyClosure` | Number | Number of active threads in anomaly closure worker pool |
| Worker Active Size Nor Closed Thresholds | `EventDetector##@@##WorkerActiveSizeNorClosedThresholds` | Number | Number of active threads in NOR closed thresholds worker pool |
| Worker Active Size Nor Thresholds | `EventDetector##@@##WorkerActiveSizeNorThresholds` | Number | Number of active threads in NOR thresholds worker pool |
| Worker Active Size Static Agg Kpi | `EventDetector##@@##WorkerActiveSizeStaticAggKpi` | Number | Number of active threads in static aggregated KPI worker pool |
| Worker Active Size Violated Events | `EventDetector##@@##WorkerActiveSizeViolatedEvents` | Number | Number of active threads in violated events worker pool |
| Worker Pool Size Anomaly Closure | `EventDetector##@@##WorkerPoolSizeAnomalyClosure` | Number | Current size of anomaly closure worker pool |
| Worker Pool Size Nor Closed Thresholds | `EventDetector##@@##WorkerPoolSizeNorClosedThresholds` | Number | Current size of NOR closed thresholds worker pool |
| Worker Pool Size Nor Thresholds | `EventDetector##@@##WorkerPoolSizeNorThresholds` | Number | Current size of NOR thresholds worker pool |
| Worker Pool Size Static Agg Kpi | `EventDetector##@@##WorkerPoolSizeStaticAggKpi` | Number | Current size of static aggregated KPI worker pool |
| Worker Pool Size Violated Events | `EventDetector##@@##WorkerPoolSizeViolatedEvents` | Number | Current size of violated events worker pool |
| Worker Queue Size Anomaly Closure | `EventDetector##@@##WorkerQueueSizeAnomalyClosure` | Number | Current queue size of anomaly closure worker pool |
| Worker Queue Size Nor Closed Thresholds | `EventDetector##@@##WorkerQueueSizeNorClosedThresholds` | Number | Current queue size of NOR closed thresholds worker pool |
| Worker Queue Size Nor Thresholds | `EventDetector##@@##WorkerQueueSizeNorThresholds` | Number | Current queue size of NOR thresholds worker pool |
| Worker Queue Size Static Agg Kpi | `EventDetector##@@##WorkerQueueSizeStaticAggKpi` | Number | Current queue size of static aggregated KPI worker pool |
| Worker Queue Size Violated Events | `EventDetector##@@##WorkerQueueSizeViolatedEvents` | Number | Current queue size of violated events worker pool |
| Write Count Anomaly Messages Queue | `EventDetector##@@##WriteCountAnomalyMessagesQueue` | Number | Number of outgoing messages to anomaly messages queue |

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
