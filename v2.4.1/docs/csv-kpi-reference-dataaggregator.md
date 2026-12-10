---
title: "Data Aggregator KPI reference"
description: "KPI names, identifiers, units and descriptions for DataAggregator in the HEAL component inventory."
reading_time: 6
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.994Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b0f9b381-51b2-46a9-8fe0-0dd43e88fcdb"
---

Component key: `DataAggregator`. Inventory type: Services.

See also: [Data Aggregator v1.0.5](data-aggregator-v105.md).

## Aggregation Pipelines {#aggregation-pipelines}

Category identifier: `DA_Aggregation_Pipelines`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Journey Wise Service Metrics Aggregation Map Drop Count | `DataAggregator##@@##JourneyWiseSvcMetricsAggMapDropCount` | Count | Number of dropped entries in journey-wise service metrics aggregation map |
| Across Transaction Service Metrics Delay Queue Drop Count | `DataAggregator##@@##AcrossTxnSvcMetricsAggDelayQueueDropCount` | Count | Number of dropped entries in across-transaction service metrics delay queue |
| Across Transaction Service Metrics Aggregation Map Drop Count | `DataAggregator##@@##AcrossTxnSvcMetricsAggMapDropCount` | Count | Number of dropped entries in across-transaction service metrics aggregation map |
| Agent Map Drop Count | `DataAggregator##@@##AgentMapDropCount` | Count | Number of dropped entries in agent data map |
| Agent Queue Drop Count | `DataAggregator##@@##AgentQueueDropCount` | Count | Number of dropped entries in agent processing queue |
| Channel Wise Service Metrics Delay Queue Drop Count | `DataAggregator##@@##ChannelWiseSvcMetricsAggDelayQueueDropCount` | Count | Number of dropped entries in channel-wise service metrics delay queue |
| Channel Wise Service Metrics Aggregation Map Drop Count | `DataAggregator##@@##ChannelWiseSvcMetricsAggMapDropCount` | Count | Number of dropped entries in channel-wise service metrics aggregation map |
| Computed KPI Delay Queue Drop Count | `DataAggregator##@@##ComputedKpiDelayQueueDropCount` | Count | Number of dropped entries in computed KPI delay queue |
| Computed KPI Map Drop Count | `DataAggregator##@@##ComputedKpiMapDropCount` | Count | Number of dropped entries in computed KPI map |
| Delay Queue Drop Count | `DataAggregator##@@##DelayQueueDropCount` | Count | Number of dropped entries in global delay queue |
| Journey Wise Svc Metrics Agg Delay Queue Drop Count | `DataAggregator##@@##JourneyWiseSvcMetricsAggDelayQueueDropCount` | Count | Number of dropped entries in journey-wise service metrics aggregation delay queue |
| KPI Map Drop Count | `DataAggregator##@@##KpiMapDropCount` | Count | Number of dropped entries in KPI map |
| KPI Queue Drop Count | `DataAggregator##@@##KpiQueueDropCount` | Count | Number of dropped entries in KPI processing queue |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## Data Aggregator {#data-aggregator}

Category identifier: `Data_Aggregator`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Persisted File Path | `DataAggregator##@@##PersistedFilePath` | Count | Directory where aggregator persists intermediate or recovery files |
| Collated Transactions RMQ Writes | `DataAggregator##@@##CollatedTransactionsRmqWrites` | Count | Transactions written to RabbitMQ |
| Static Aggregated KPIs RMQ Writes | `DataAggregator##@@##StaticAggregatedKpisRmqWrites` | Count | Static KPI data sent to RabbitMQ |
| Violated Events RMQ Writes | `DataAggregator##@@##ViolatedEventsRmqWrites` | Count | Violated event messages sent to queue |
| Redis Keys Not Found | `DataAggregator##@@##RedisKeysNotFound` | Count | Redis key lookup failures |
| Txn Not Matching Rule Count | `DataAggregator##@@##TxnNotMatchingRuleCount` | Count | Transactions not matching any rule |
| Discovered Transaction Request Size | `DataAggregator##@@##DiscoveredTransactionRequestSize` | Count | Number of discovered transactions waiting |
| Snapshots | `DataAggregator##@@##Snapshots` | Count | Snapshot count taken by aggregator |
| Total Redis Keys Count | `DataAggregator##@@##TotalRedisKeysCount` | Count | Total Redis keys managed by the system |
| Updated Redis Keys Count | `DataAggregator##@@##UpdatedRedisKeysCount` | Count | Redis keys updated recently |
| KPI Map Size | `DataAggregator##@@##KpiMapSize` | Count | Total KPI map size in memory |
| Watcher KPI Stream Reads | `DataAggregator##@@##WatcherKpiStreamReads` | Count | Stream reads for watcher KPIs |
| Trace Map Collated Agent Txn Size | `DataAggregator##@@##TraceMapCollatedAgentTxnSize` | Count | Collated agent transaction map size |
| Trace Map Collated Txn Size | `DataAggregator##@@##TraceMapCollatedTxnSize` | Count | Collated transaction map size |
| Trace To Span Data Map Size | `DataAggregator##@@##TraceToSpanDataMapSize` | Count | Span mapping cache size |
| Txn Daily Consumer Reads | `DataAggregator##@@##TxnDailyConsumerReads` | Count | Daily transaction consumer read count |
| Txn Half Hourly Consumer Reads | `DataAggregator##@@##TxnHalfHourlyConsumerReads` | Count | Half-hourly consumer reads |
| Txn Minutely Consumer Reads | `DataAggregator##@@##TxnMinutelyConsumerReads` | Count | Minutely consumer reads |

## Data Processing and Throughput {#data-processing-and-throughput}

Category identifier: `DA_Processing_Throughput`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Trace Collated Transaction Delay Queue Drop Count | `DataAggregator##@@##TraceCollatedTxnDelayQueueDropCount` | Count | Number of dropped entries in trace collated transaction delay queue |
| Trace Map Collated Agent Transaction Drop Count | `DataAggregator##@@##TraceMapCollatedAgentTxnDropCount` | Count | Number of dropped entries in trace map collated agent transaction map |
| Trace Map Collated Transaction Drop Count | `DataAggregator##@@##TraceMapCollatedTxnDropCount` | Count | Number of dropped entries in trace map collated transaction map |
| Transaction Map Drop Count | `DataAggregator##@@##TransactionMapDropCount` | Count | Number of dropped entries in transaction data map |
| Transaction Queue Drop Count | `DataAggregator##@@##TransactionQueueDropCount` | Count | Number of dropped entries in transaction processing queue |
| Transaction Delay Queue Drop Count | `DataAggregator##@@##TxnDelayQueueDropCount` | Count | Number of dropped entries in transaction delay queue |
| Watcher KPI Map Drop Count | `DataAggregator##@@##WatcherKpiMapDropCount` | Count | Number of dropped entries in watcher KPI map |

## Drop / Failed Counts {#drop-failed-counts}

Category identifier: `Drop_Failed_Counts`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| KPI Drop Count | `DataAggregator##@@##KpiDropCount` | Count | Dropped KPI records |
| Discovered Transaction Request Drop Count | `DataAggregator##@@##DiscoveredTransactionRequestDropCount` | Count | Dropped discovered transaction requests |
| Computed KPI Drop Count | `DataAggregator##@@##ComputedKpiDropCount` | Count | Dropped computed KPI records |
| Watcher KPI Drop Count | `DataAggregator##@@##WatcherKpiDropCount` | Count | Dropped watcher KPI records |

## Error Metrics {#error-metrics}

Category identifier: `Error_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Configuration Errors | `DataAggregator##@@##ConfigurationErrors` | Count | Configuration parsing or load errors |
| OpenSearch Errors | `DataAggregator##@@##OpenSearchErrors` | Count | Errors while pushing data to OpenSearch |
| RMQ Write Errors | `DataAggregator##@@##RmqWriteErrors` | Count | RabbitMQ write failures |
| Discovered Transaction Request Error Count | `DataAggregator##@@##DiscoveredTxnRequestErrorCount` | Count | Errors while processing discovered transaction requests |
| Error Count | `DataAggregator##@@##ErrorCount` | Count | Total runtime error count in aggregator |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Buffer Collated Txn RMQ Writes | `DataAggregator##@@##BufferCollatedTxnRMQWrites` | Count | Buffered collated transactions written to RabbitMQ |
| Buffer Collated Txn RMQ Reads | `DataAggregator##@@##BufferCollatedTxnRMQReads` | Count | Buffered collated transactions read from RabbitMQ |
| Buffer Collated Agent Txn RMQ Writes | `DataAggregator##@@##BufferCollatedAgentTxnRMQWrites` | Count | Buffered agent transactions written to RabbitMQ |
| Buffer Collated Agent Txn RMQ Reads | `DataAggregator##@@##BufferCollatedAgentTxnRMQReads` | Count | Buffered agent transactions read from RabbitMQ |
| Anomaly Closure Events RMQ Writes | `DataAggregator##@@##AnomalyClosureEventsRMQWrites` | Count | Anomaly closure events sent to RabbitMQ |
| Redis Calls Count | `DataAggregator##@@##RedisCallsCount` | Count | Total Redis API calls made |
| Received Service Span Type Count Map | `DataAggregator##@@##ReceivedServiceSpanTypeCountMap` | Count | Map of received service span types by service identifier |
| Buffer Collated Txn Delay Queue Drop Count | `DataAggregator##@@##BufferCollatedTxnDelayQueueDropCount` | Count | Dropped entries in the buffered collated transaction delay queue |
| Buffer Collated Agent Txn Delay Queue Drop Count | `DataAggregator##@@##BufferCollatedAgentTxnDelayQueueDropCount` | Count | Dropped entries in the buffered agent transaction delay queue |
| Buffer Collated Txn Queue Drop Count | `DataAggregator##@@##BufferCollatedTxnQueueDropCount` | Count | Dropped entries in the buffered collated transaction queue |
| Buffer Collated Agent Txn Queue Drop Count | `DataAggregator##@@##BufferCollatedAgentTxnQueueDropCount` | Count | Dropped entries in the buffered agent transaction queue |
| Pending Transaction Eviction Count | `DataAggregator##@@##PendingTransactionEvictionCount` | Count | Pending transactions evicted from cache |
| Trace Flow Control Pause Count | `DataAggregator##@@##TraceFlowControlPauseCount` | Count | Number of trace flow control pause operations |
| Trace Flow Control Resume Count | `DataAggregator##@@##TraceFlowControlResumeCount` | Count | Number of trace flow control resume operations |
| Trace Collated Txn Delay Queue Utilization | `DataAggregator##@@##TraceCollatedTxnDelayQueueUtilization` | Percentage | Current utilization percentage of the trace collated transaction delay queue |
| Trace Collated Agent Txn Delay Queue Utilization | `DataAggregator##@@##TraceCollatedAgentTxnDelayQueueUtilization` | Percentage | Current utilization percentage of the trace collated agent transaction delay queue |
| URL Extensions Count | `DataAggregator##@@##UrlExtensionsCount` | Count | Count of ignored URL extensions |

## Memory {#memory}

Category identifier: `AppserverMemory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `HeapMemoryUsage-used` | Bytes | Total amount of heap memory being used by the application. |
| Max NonHeap Memory | `NonHeapMemoryUsage-committed` | Kilobytes | the maximum amount of non-heap memory used by the HEAL Appnomic software. |
| Max Heap Memory | `HeapMemoryUsage-committed` | Kilobytes | the maximum amount of heap memory used by the HEAL Appnomic software. |
| NonHeap Memory Usage | `NonHeapMemoryUsage-used` | Bytes | Current Non-heap memory usage (in MB) of the server. |

## Queue and Buffer Health {#queue-and-buffer-health}

Category identifier: `DA_Queue_Buffer_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Metrics Aggregation Map Drop Count | `DataAggregator##@@##MetricsAggMapDropCount` | Count | Number of dropped entries in metrics aggregation map |
| Metrics Aggregation Map Size | `DataAggregator##@@##MetricsAggMapSize` | Count | Current size of metrics aggregation map |
| Previous Watcher KPI Map Drop Count | `DataAggregator##@@##PreviousWatcherKpiMapDropCount` | Count | Number of dropped entries in previous watcher KPI map |
| Service KPI Data Queue Drop Count | `DataAggregator##@@##SvckpiDataQueueDropCount` | Count | Number of dropped entries in service KPI data queue |
| Trace Collated Agent Transaction Delay Queue Drop Count | `DataAggregator##@@##TraceCollatedAgentTxnDelayQueueDropCount` | Count | Number of dropped entries in trace collated agent transaction delay queue |

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Request Queue Max Size | `DataAggregator##@@##RequestQueueMaxSize` | Count | Maximum allowed size of request queue |
| Scheduler Queue Size | `DataAggregator##@@##SchedulerQueueSize` | Count | Current tasks waiting in scheduler queue |
| Transaction Queue Size | `DataAggregator##@@##TransactionQueueSize` | Count | Pending transaction queue size |
| Watcher KPI Queue Size | `DataAggregator##@@##WatcherKpiQueueSize` | Count | Pending KPI watcher queue |
| Worker Queue Size | `DataAggregator##@@##WorkerQueueSize` | Count | Pending worker thread queue |
| Delay Queue Max Size | `DataAggregator##@@##DelayQueueMaxSize` | Count | Maximum delay queue capacity |
| KPI Queue Size | `DataAggregator##@@##KpiQueueSize` | Count | Pending KPI processing queue |
| Trace Collated Agent Txn Delay Queue Size | `DataAggregator##@@##TraceCollatedAgentTxnDelayQueueSize` | Count | Pending delayed agent transactions |
| Trace Collated Txn Delay Queue Size | `DataAggregator##@@##TraceCollatedTxnDelayQueueSize` | Count | Pending delayed transaction processing queue |
| Across Txn Service Metrics Agg Delay Queue Size | `DataAggregator##@@##AcrossTxnSvcMetricsAggDelayQueueSize` | Count | Pending delayed across-transaction service metrics aggregation queue |
| Agent Queue Size | `DataAggregator##@@##AgentQueueSize` | Count | Pending agent processing queue size |
| Channel Wise Service Metrics Agg Delay Queue Size | `DataAggregator##@@##ChannelWiseSvcMetricsAggDelayQueueSize` | Count | Pending delayed channel-wise service metrics aggregation queue |
| Computed KPI Delay Queue Size | `DataAggregator##@@##ComputedKpiDelayQueueSize` | Count | Pending delayed computed KPI processing queue |
| Journey Wise Service Metrics Agg Delay Queue Size | `DataAggregator##@@##JourneyWiseSvcMetricsAggDelayQueueSize` | Count | Pending delayed journey-wise service metrics aggregation queue |
| Service KPI Data Queue Size | `DataAggregator##@@##SvcKpiDataQueueSize` | Count | Pending service-level KPI data queue |

## Stream &amp; Consumer Metrics {#stream-consumer-metrics}

Category identifier: `Stream_Consumer_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Processed Agent Txn Data Count | `DataAggregator##@@##ProcessedAgentTxnDataCount` | Count | Number of agent transaction records processed |
| Processed KPI Data Count | `DataAggregator##@@##ProcessedKpiDataCount` | Count | Number of KPI data records processed |
| Processed Service KPI Data Count | `DataAggregator##@@##ProcessedServiceKpiDataCount` | Count | Number of service-level KPI records processed |
| Processed Span Count | `DataAggregator##@@##ProcessedSpanCount` | Count | Number of trace spans processed |
| Processed Transaction Data Count | `DataAggregator##@@##ProcessedTxnDataCount` | Count | Total transaction records processed |
| Scheduler Active Size | `DataAggregator##@@##SchedulerActiveSize` | Count | Active scheduler threads currently running |
| Scheduler Pool Size | `DataAggregator##@@##SchedulerPoolSize` | Count | Total scheduler thread pool size |
| Worker Active Size | `DataAggregator##@@##WorkerActiveSize` | Count | Active worker threads |
| Worker Pool Size | `DataAggregator##@@##WorkerPoolSize` | Count | Total worker thread pool capacity |
| Previous Watcher KPI Map Size | `DataAggregator##@@##PreviousWatcherKpiMapSize` | Count | Size of previous watcher KPI cache |
| Computed KPI Data Map Size | `DataAggregator##@@##ComputedKpiDataMapSize` | Count | Number of computed KPIs stored in memory |
| Transaction Data Map Size | `DataAggregator##@@##TransactionDataMapSize` | Count | Active transaction data map size |
| Watcher KPI Map Size | `DataAggregator##@@##WatcherKpiMapSize` | Count | Active KPI watcher cache size |
| Cluster KPI Stream Writes | `DataAggregator##@@##ClusterKpiStreamWrites` | Count | Number of KPI records written to cluster stream |
| Collated Trace Stream Writes | `DataAggregator##@@##CollatedTraceStreamWrites` | Count | Trace records written to stream |
| Txn Quarterly Hour Consumer Reads | `DataAggregator##@@##TxnQuarterlyHourConsumerReads` | Count | Quarter-hour consumer reads |
| Across Txn Service Metrics Agg Map Size | `DataAggregator##@@##AcrossTxnSvcMetricsAggMapSize` | Count | Across transaction service metrics aggregation map size |
| Agent Transaction Data Map Size | `DataAggregator##@@##AgentTransactionDataMapSize` | Count | Active agent transaction data map size in memory |
| Channel Wise Service Metrics Agg Map Size | `DataAggregator##@@##ChannelWiseSvcMetricsAggMapSize` | Count | Channel-wise service metrics aggregation map size |
| Computed KPI Stream Writes | `DataAggregator##@@##ComputedKpiStreamWrites` | Count | Computed KPI records written to stream |
| Journey Wise Service Metrics Agg Map Size | `DataAggregator##@@##JourneyWiseSvcMetricsAggMapSize` | Count | Journey-wise service metrics aggregation map size |
| KPI Half Hourly Consumer Reads | `DataAggregator##@@##KpiHalfHourlyConsumerReads` | Count | Half-hourly KPI consumer read count |
| KPI Hourly Consumer Reads | `DataAggregator##@@##KpiHourlyConsumerReads` | Count | Hourly KPI consumer read count |
| KPI Minutely Consumer Reads | `DataAggregator##@@##KpiMinutelyConsumerReads` | Count | Minutely KPI consumer read count |
| KPI Quarterly Hour Consumer Reads | `DataAggregator##@@##KpiQuarterlyHourConsumerReads` | Count | Quarter-hour KPI consumer read count |
| OTLP Span Stream Reads | `DataAggregator##@@##OtlpSpanStreamReads` | Count | OTLP span stream read count |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |

## Trace and Watcher Processing {#trace-and-watcher-processing}

Category identifier: `DA_Trace_Watcher`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Watcher KPI Queue Drop Count | `DataAggregator##@@##WatcherKpiQueueDropCount` | Count | Number of dropped entries in watcher KPI processing queue |
| Delay Queue Size | `DataAggregator##@@##DelayQueueSize` | Count | Current size of global delay queue |
| Discovered Transaction Request Queue Size | `DataAggregator##@@##DiscoveredTransactionRequestQueueSize` | Count | Current size of discovered transaction request queue |
| Discovered Transaction Request Success Count | `DataAggregator##@@##DiscoveredTxnRequestSuccessCount` | Count | Total successful discovered transaction requests |
| KPI Daily Consumer Reads | `DataAggregator##@@##KpiDailyConsumerReads` | Count | Total number of KPI records consumed by daily consumer |
| Metrics Aggregation Delay Queue Size | `DataAggregator##@@##MetricsAggDelayQueueSize` | Count | Current size of metrics aggregation delay queue |
| Transaction Hourly Consumer Reads | `DataAggregator##@@##TxnHourlyConsumerReads` | Count | Total number of transaction records consumed by hourly consumer |
