---
title: "Data Receiver KPI reference"
description: "KPI names, identifiers, units and descriptions for DataReceiver in the HEAL component inventory."
reading_time: 7
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.046Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cdaced6c-3d4e-47c4-87a3-abd17644a2de"
---

Component key: `DataReceiver`. Inventory type: Services.

See also: [Data Receiver](heal-services-data-receiver.md).

## Cache {#cache}

Category identifier: `LLM_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cache Worker Rejected | `DataReceiver##@@##CacheWorkerRejected` | Count | Number of tasks rejected by the cache maintenance thread pool when the queue is full |
| Local Cache Sizes | `DataReceiver##@@##LocalCacheSizes` | Unspecified | Current size/memory usage information for different local caches |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## Drop / Failed Counts {#drop-failed-counts}

Category identifier: `Drop_Failed_Counts`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Discovered Transactions Drop | `DataReceiver##@@##DiscoveredTransactionsDrop` | Count | Number of discovered transactions dropped due to queue overflow or processing limits |
| Delay Kpis Dropped Count | `DataReceiver##@@##DelayKpisDroppedCount` | Count | Total number of KPIs dropped due to excessive processing delays |
| Eight Hours Delay Kpis Dropped Count | `DataReceiver##@@##EightHoursDelayKpisDroppedCount` | Count | Number of KPIs dropped because processing delays exceeded 8 hours |
| Four Hours Delay Kpis Dropped Count | `DataReceiver##@@##FourHoursDelayKpisDroppedCount` | Count | Number of KPIs dropped because processing delays exceeded 4 hours |
| One Day Delay Kpis Dropped Count | `DataReceiver##@@##OneDayDelayKpisDroppedCount` | Count | Number of KPIs dropped because processing delays exceeded 24 hours |
| One Hour Delay Kpis Dropped Count | `DataReceiver##@@##OneHourDelayKpisDroppedCount` | Count | Number of KPIs dropped because processing delays exceeded 1 hour |
| Twelve Hours Delay Kpis Dropped Count | `DataReceiver##@@##TwelveHoursDelayKpisDroppedCount` | Count | Number of KPIs dropped because processing delays exceeded 12 hours |
| Delay Txns Dropped Count | `DataReceiver##@@##DelayTxnsDroppedCount` | Count | Total number of transactions dropped due to excessive processing delays |
| Eight Hours Delay Txns Dropped Count | `DataReceiver##@@##EightHoursDelayTxnsDroppedCount` | Count | Number of transactions dropped because processing delays exceeded 8 hours |
| Four Hours Delay Txns Dropped Count | `DataReceiver##@@##FourHoursDelayTxnsDroppedCount` | Count | Number of transactions dropped because processing delays exceeded 4 hours |
| One Day Delay Txns Dropped Count | `DataReceiver##@@##OneDayDelayTxnsDroppedCount` | Count | Number of transactions dropped because processing delays exceeded 24 hours |
| One Hour Delay Txns Dropped Count | `DataReceiver##@@##OneHourDelayTxnsDroppedCount` | Count | Number of transactions dropped because processing delays exceeded 1 hour |
| Twelve Hours Delay Txns Dropped Count | `DataReceiver##@@##TwelveHoursDelayTxnsDroppedCount` | Count | Number of transactions dropped because processing delays exceeded 12 hours |

## Error Metrics {#error-metrics}

Category identifier: `Error_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Add Transactions Failed Count | `DataReceiver##@@##AddTransactionsFailedCount` | Count | Number of failed attempts to add transactions through Control Center API calls |
| Duplicate Kpis Count | `DataReceiver##@@##DuplicateKpisCount` | Count | Number of KPIs identified as duplicates and filtered out during processing |
| Failed OpenSearch Index Operations Count | `DataReceiver##@@##FailedOpenSearchIndexOperationsCount` | Count | Total number of failed OpenSearch document index operations |
| Failed OpenSearch Recovery Failed Count | `DataReceiver##@@##FailedOpenSearchRecoveryFailedCount` | Count | Number of failed recovery attempts for OpenSearch operations |
| Failed OpenSearch Recovery Success Count | `DataReceiver##@@##FailedOpenSearchRecoverySuccessCount` | Count | Number of successful recovery attempts for failed OpenSearch operations |
| Failed OpenSearch Operations By Tenant | `DataReceiver##@@##FailedOpenSearchOperationsByTenant` | Count | Current number of failed-operation files grouped by tenant |
| Failed OpenSearch Operations Total Files | `DataReceiver##@@##FailedOpenSearchOperationsTotalFiles` | Count | Current number of files containing data that failed OpenSearch operations |
| Failed OpenSearch Operations Total Size | `DataReceiver##@@##FailedOpenSearchOperationsTotalSize` | Bytes | Current total storage size of files containing failed OpenSearch data |
| Failed OpenSearch Update Operations Count | `DataReceiver##@@##FailedOpenSearchUpdateOperationsCount` | Count | Total number of failed OpenSearch document update operations |
| Failed Operations Files Dropped Due To Limit Count | `DataReceiver##@@##FailedOperationsFilesDroppedDueToLimitCount` | Count | Number of files discarded because failed operations exceeded configured limits |
| Failed Operations Last Limit Reached Event | `DataReceiver##@@##FailedOperationsLastLimitReachedEvent` | Unspecified | Description of the most recent event where the failed operations limit was reached |
| Failed Operations Last Limit Reached Timestamp | `DataReceiver##@@##FailedOperationsLastLimitReachedTimestamp` | Timestamp | Timestamp when the failed operations limit was most recently reached |
| Failed Operations Max Files Per Tenant | `DataReceiver##@@##FailedOperationsMaxFilesPerTenant` | Number | Maximum number of failed operation files allowed for an individual tenant |
| Failed Operations Max Files Per Tenant Reached Count | `DataReceiver##@@##FailedOperationsMaxFilesPerTenantReachedCount` | Count | Number of times the per-tenant failed operations limit has been reached |
| Failed Operations Max Files Total | `DataReceiver##@@##FailedOperationsMaxFilesTotal` | Number | Maximum number of failed operation files allowed across all tenants |
| Failed Operations Max Files Total Reached Count | `DataReceiver##@@##FailedOperationsMaxFilesTotalReachedCount` | Count | Number of times the system-wide failed operations limit has been reached |
| Failed Operations Total Current Files | `DataReceiver##@@##FailedOperationsTotalCurrentFiles` | Count | Current total number of files stored for failed OpenSearch operations across all tenants |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Json Raw Kpi Message In flow | `DataReceiver##@@##JsonRawKpiMessageInflow` | Count | Raw KPI messages count in the json format sent by agents. |
| Json Raw Transaction Message In flow | `DataReceiver##@@##JsonRawTransactionMessageInflow` | Count | Raw Txn messages count in the json format sent by agents. |
| Psa Raw Transaction Message In flow | `DataReceiver##@@##PsaRawTransactionMessageInflow` | Count | Raw Txn messages count in the protobuf format sent by PSAgent. |
| Psa Raw Request Message In flow | `DataReceiver##@@##PsaRawRequestMessageInflow` | Count | Raw Request messages count in the protobuf format sent by PSAgent. |
| Psa Raw Response Message In flow | `DataReceiver##@@##PsaRawResponseMessageInflow` | Count | Raw Response messages count in the protobuf format sent by PSAgent. |
| Redis Key Search Failure | `DataReceiver##@@##RedisKeySearchFailure` | Count | Number of failures while searching for a Redis key. |
| Delay Queue Over flow | `DataReceiver##@@##DelayQueueOverflow` | Count | Dropped Requests counts since queue was full. |
| Data Receiver Error Count | `DataReceiver##@@##DataReceiverErrorCount` | Count | The count of errors encountered during data reception in the application. |
| Delay Queue Size | `DataReceiver##@@##DelayQueueSize` | Count | The size of the delay queue in the application that stores delayed messages. |
| Grpc Worker Active Size | `DataReceiver##@@##GrpcWorkerActiveSize` | Count | the current number of active threads in the gRPC worker pool. |
| Grpc Worker Pool Size | `DataReceiver##@@##GrpcWorkerPoolSize` | Count | the maximum number of threads that can be used by the gRPC worker pool. |
| Grpc Worker Queue Size | `DataReceiver##@@##GrpcWorkerQueueSize` | Count | the current number of pending tasks in the gRPC worker pool. |
| IO Worker Active Size | `DataReceiver##@@##IOWorkerActiveSize` | Count | the number of active IO worker threads. |
| IO Worker Pool Size | `DataReceiver##@@##IOWorkerPoolSize` | Count | the maximum size of the IO worker thread pool. |
| IO Worker Queue Size | `DataReceiver##@@##IOWorkerQueueSize` | Count | the size of the IO worker thread queue. |
| Indexes Drop | `DataReceiver##@@##IndexesDrop` | Count | the number of indexes that have been dropped from the database. |
| Indexes Queue Max Size | `DataReceiver##@@##IndexesQueueMaxSize` | Count | the maximum number of indexes that can be queued for processing. |
| Indexes Queue Size | `DataReceiver##@@##IndexesQueueSize` | Count | the number of indexes currently queued for processing. |
| Json Raw Batch Job Message InFlow | `DataReceiver##@@##JsonRawBatchJobMessageInFlow` | Count | Count of incoming JSON messages for batch job processing. |
| OS Batch Inserts | `DataReceiver##@@##OSBatchInserts` | Count | Number of records inserted into the database in a batch process on the OS level. |
| OS Insert Failure | `DataReceiver##@@##OSInsertFailure` | Count | Count of insert failures on the OS level. |
| OS Inserted Documents | `DataReceiver##@@##OSInsertedDocuments` | Count | Total number of documents inserted into the database through OS level inserts. |
| OS Sink Batch Size | `DataReceiver##@@##OSSinkBatchSize` | Count | The size of batch of records written by OS Sink in a single operation. |
| OS Sink Scheduler In MilliSeconds | `DataReceiver##@@##OSSinkSchedulerInMilliSeconds` | Count | The time taken in milliseconds for the OS Sink to process scheduler jobs. |
| Proto Raw Batch Job Message InFlow | `DataReceiver##@@##ProtoRawBatchJobMessageInFlow` | Count | Number of raw batch job messages coming in. |
| Proto Raw Kpi Message Inflow | `DataReceiver##@@##ProtoRawKpiMessageInflow` | Count | Number of raw key performance indicator (KPI) messages coming in. |
| Proto Raw Transaction Message Inflow | `DataReceiver##@@##ProtoRawTransactionMessageInflow` | Count | Number of raw transaction messages coming in. |
| RMQ Worker Active Size | `DataReceiver##@@##RMQWorkerActiveSize` | Count | The number of active RabbitMQ workers. |
| RMQ Worker Pool Size | `DataReceiver##@@##RMQWorkerPoolSize` | Count | the size of the RabbitMQ worker pool used for message processing. |
| RMQ Worker Queue Size | `DataReceiver##@@##RMQWorkerQueueSize` | Count | the number of unprocessed messages in the RabbitMQ worker queue. |
| SOR RMQ Inserts | `DataReceiver##@@##SORRMQInserts` | Count | the number of inserts made to the system of record RabbitMQ. |
| Delay Req Queue Overflow | `DataReceiver##@@##DelayReqQueueOverflow` | Number | The number of times the delay request queue overflowed. |
| Delay Req Queue Size | `DataReceiver##@@##DelayReqQueueSize` | Number | The number of requests queued in the delay request queue. |
| Delay Res Queue Overflow | `DataReceiver##@@##DelayResQueueOverflow` | Number | The number of times the delay response queue overflowed. |
| Delay Res Queue Size | `DataReceiver##@@##DelayResQueueSize` | Number | The number of requests queued in the delay response queue. |
| IO Threads Rejected Messages Count | `DataReceiver##@@##IOThreadsRejectedMessagesCount` | Number | the number of rejected messages by IO threads. |
| Json External Message In Flow | `DataReceiver##@@##JsonExternalMessageInFlow` | Number | Count of incoming JSON messages from external sources. |
| Json UnStitch In Flow | `DataReceiver##@@##JsonUnStitchInFlow` | Number | Count of incoming unstitched JSON messages. |
| No Rule MatchCount | `DataReceiver##@@##NoRuleMatchCount` | Number | Number of times a rule has been matched during rule evaluation. |
| Stitch Message Count | `DataReceiver##@@##StitchMessageCount` | Number | Total number of messages stitched together in the system. |
| UnStitch Message Count | `DataReceiver##@@##UnStitchMessageCount` | Number | The count of messages that have been unstitched or reassembled. |
| UnStitch No Req Message Count | `DataReceiver##@@##UnStitchNoReqMessageCount` | Number | The count of unstitched messages with no request data. |
| UnStitch Raw Message Count | `DataReceiver##@@##UnStitchRawMessageCount` | Number | The count of unstitched raw messages. |
| Total HTTP Requests | `DataReceiver##@@##TotalHttpRequests` | Count | Total number of HTTP requests received and processed by the Data Receiver component. |
| Total GRPC Requests | `DataReceiver##@@##TotalGrpcRequests` | Count | Total number of gRPC requests received and handled by the Data Receiver component. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Proto Collated Transaction Message Inflow | `DataReceiver##@@##ProtoCollatedTransactionMessageInflow` | Count | Number of collated/combined transaction messages received through Protocol Buffers |
| Last Data Drop Time | `DataReceiver##@@##LastDataDropTime` | Timestamp | Timestamp when data was most recently dropped due to queue overflow or processing issues |
| Sink Indexes Schedule Count | `DataReceiver##@@##SinkIndexesScheduleCount` | Count | Number of times OpenSearch index operations have been scheduled |
| Add Transactions Count | `DataReceiver##@@##AddTransactionsCount` | Count | Number of transactions added to the system through Control Center API calls |
| Default Transactions Count | `DataReceiver##@@##DefaultTransactionsCount` | Count | Number of transactions created using default configuration when explicit details are unavailable |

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

## Performance {#performance}

Category identifier: `LLM_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Batch Details | `DataReceiver##@@##BatchDetails` | Unspecified | Current batch processing information including batch sizes and counts |
| Http Process Details | `DataReceiver##@@##HttpProcessDetails` | Milliseconds | HTTP message processing performance information including minimum maximum and average processing times |
| Processing Details | `DataReceiver##@@##ProcessingDetails` | Unspecified | General information about current data processing operations and system performance |
| Proto Process Details | `DataReceiver##@@##ProtoProcessDetails` | Milliseconds | Protocol Buffer message processing performance information including minimum maximum and average processing times |

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RMQ Worker Rejected | `DataReceiver##@@##RMQWorkerRejected` | Count | Number of RabbitMQ tasks rejected when the RMQ worker pool is at capacity |
| Cache Worker Active Size | `DataReceiver##@@##CacheWorkerActiveSize` | Number | Current number of threads actively processing cache maintenance tasks |
| Cache Worker Pool Size | `DataReceiver##@@##CacheWorkerPoolSize` | Number | Total number of threads allocated for cache maintenance operations |
| Cache Worker Queue Size | `DataReceiver##@@##CacheWorkerQueueSize` | Count | Current number of cache maintenance tasks waiting to be processed |
| CPU Worker Active Size | `DataReceiver##@@##CPUWorkerActiveSize` | Number | Current number of threads actively processing CPU-intensive tasks |
| CPU Worker Pool Size | `DataReceiver##@@##CPUWorkerPoolSize` | Number | Total number of threads allocated for CPU-intensive processing operations |
| CPU Worker Queue Size | `DataReceiver##@@##CPUWorkerQueueSize` | Count | Current number of CPU-intensive tasks waiting to be processed |
| Discovered Transactions Queue Max Size | `DataReceiver##@@##DiscoveredTransactionsQueueMaxSize` | Number | Maximum configured capacity of the discovered transactions queue |
| Discovered Transactions Queue Size | `DataReceiver##@@##DiscoveredTransactionsQueueSize` | Count | Current number of discovered transactions waiting in the processing queue |

## Resource Utilization {#resource-utilization}

Category identifier: `LLM_Resource_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Worker Rejected | `DataReceiver##@@##CPUWorkerRejected` | Count | Number of CPU-intensive tasks rejected when the CPU worker pool is overloaded |
| Grpc Worker Rejected | `DataReceiver##@@##GrpcWorkerRejected` | Count | Number of gRPC requests/tasks rejected when the gRPC worker pool cannot accept more tasks |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |
