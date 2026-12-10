---
title: "LLM Integration Service KPI reference"
description: "KPI names, identifiers, units and descriptions for LLMIntegrationService in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.750Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "34d6e46a-d4df-439e-bedd-cbe0a9617c54"
---

Component key: `LLMIntegrationService`. Inventory type: Services.

See also: [Post-installation Checks for AIOps and RCA Assist](heal-aiops-installation-guide-troubleshooting-steps.md).

## API Metrics {#api-metrics}

Category identifier: `LLM_API_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RCA API Call Count | `LLMIntegrationService##@@##RcaApiCallCount` | Count | Total number of RCA API calls made |
| Conversation API Call Count | `LLMIntegrationService##@@##ConversationApiCallCount` | Count | Total number of Conversation API calls |

## Cache {#cache}

Category identifier: `LLM_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Related Anomalies Cache Size | `LLMIntegrationService##@@##RelatedAnomaliesCacheSize` | Count | Size of anomalies cache maintained in memory |
| Related Anomalies Cache Stats | `LLMIntegrationService##@@##RelatedAnomaliesCacheStats` | Text | Statistics of anomalies cache usage (hits/misses) |

## Configuration {#configuration}

Category identifier: `LLM_Configuration`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Queue Name | `LLMIntegrationService##@@##ReadQueueName` | Text | Name of the queue being read from RabbitMQ |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## Data Volume {#data-volume}

Category identifier: `LLM_Data_Volume`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OpenSearch RCA Data Doc Count | `LLMIntegrationService##@@##OpenSearchRCADataDocCount` | Count | Number of RCA documents indexed in OpenSearch |
| OpenSearch QnA Doc Count | `LLMIntegrationService##@@##OpenSearchQnADocCount` | Count | Number of QnA documents indexed in OpenSearch |

## Errors {#errors}

Category identifier: `LLM_Errors`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MLE Incidents | `LLMIntegrationService##@@##MLEIncidents` | Count | Total incidents related to ML/LLM processing failures |
| Non MLE Incidents | `LLMIntegrationService##@@##NonMLEIncidents` | Count | Total incidents not related to ML/LLM processing |
| RMQ Read Data Errors | `LLMIntegrationService##@@##RmqReadDataErrors` | Count | Errors encountered while reading data from RabbitMQ |
| Redis Keys Not Available | `LLMIntegrationService##@@##RedisKeysNotAvailable` | Count | Count of Redis keys unavailable during access |
| Redis Keys Not Found | `LLMIntegrationService##@@##RedisKeysNotFound` | Count | Count of Redis keys not found during lookup |
| OpenSearch Errors | `LLMIntegrationService##@@##OpenSearchErrors` | Count | Total errors encountered while querying OpenSearch |
| RMQ Read Errors | `LLMIntegrationService##@@##RmqReadErrors` | Count | Errors while reading messages from RabbitMQ |
| Error Count | `LLMIntegrationService##@@##ErrorCount` | Count | Total number of errors across the service |
| LLM Errors | `LLMIntegrationService##@@##LLMErrors` | Count | Errors generated during LLM processing or inference |
| Queue Overflow Count | `LLMIntegrationService##@@##QueueOverflowCount` | Count | Number of times queue overflow occurred |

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

## Memory {#memory}

Category identifier: `AppserverMemory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `HeapMemoryUsage-used` | Bytes | Total amount of heap memory being used by the application. |
| Max NonHeap Memory | `NonHeapMemoryUsage-committed` | Kilobytes | the maximum amount of non-heap memory used by the HEAL Appnomic software. |
| Max Heap Memory | `HeapMemoryUsage-committed` | Kilobytes | the maximum amount of heap memory used by the HEAL Appnomic software. |
| NonHeap Memory Usage | `NonHeapMemoryUsage-used` | Bytes | Current Non-heap memory usage (in MB) of the server. |

## Messaging {#messaging}

Category identifier: `LLM_Messaging`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RMQ Reads | `LLMIntegrationService##@@##RMQReads` | Count | Total number of messages read from RabbitMQ |

## Performance {#performance}

Category identifier: `LLM_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RCA API Min Response Time | `LLMIntegrationService##@@##RcaApiMinResponseTimeMs` | Milliseconds | Minimum response time for RCA API |
| RCA API Min Response Time Timestamp | `LLMIntegrationService##@@##RcaApiMinResponseTimeTimestamp` | Milliseconds | Timestamp when minimum response time occurred |
| RCA API Max Response Time | `LLMIntegrationService##@@##RcaApiMaxResponseTimeMs` | Milliseconds | Maximum response time for RCA API |
| RCA API Max Response Time Timestamp | `LLMIntegrationService##@@##RcaApiMaxResponseTimeTimestamp` | Milliseconds | Timestamp when maximum response time occurred |
| Conversation API Min Response Time | `LLMIntegrationService##@@##ConversationApiMinResponseTimeMs` | Milliseconds | Minimum response time for Conversation API |
| Conversation API Min Response Time Timestamp | `LLMIntegrationService##@@##ConversationApiMinResponseTimeTimestamp` | Milliseconds | Timestamp when minimum response time occurred |
| Conversation API Max Response Time | `LLMIntegrationService##@@##ConversationApiMaxResponseTimeMs` | Milliseconds | Maximum response time for Conversation API |
| Conversation API Max Response Time Timestamp | `LLMIntegrationService##@@##ConversationApiMaxResponseTimeTimestamp` | Milliseconds | Timestamp when maximum response time occurred |

## Processing {#processing}

Category identifier: `LLM_Processing`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snapshots | `LLMIntegrationService##@@##Snapshots` | Count | Number of snapshot operations performed |

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Non RCA Signal Type Drops | `LLMIntegrationService##@@##NonRCASignalTypeDrops` | Count | Number of non-RCA signal type events dropped |
| Cache Stats | `LLMIntegrationService##@@##CacheStats` | Number | Statistics such as hit rate hit/miss counts evictions and load success/failure for all registered caches |
| Thread Rejected Task Count | `LLMIntegrationService##@@##ThreadRejectedTaskCount` | Count | Number of tasks rejected by the thread pool tracked per key/name |

## Resource Utilization {#resource-utilization}

Category identifier: `LLM_Resource_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Worker Pool Size | `LLMIntegrationService##@@##WorkerPoolSize` | Count | Total number of worker threads configured in the pool |
| Worker Active Size | `LLMIntegrationService##@@##WorkerActiveSize` | Count | Number of currently active worker threads processing tasks |
| Worker Queue Size | `LLMIntegrationService##@@##WorkerQueueSize` | Count | Number of tasks waiting in the worker queue |
| Rest API Queue Size | `LLMIntegrationService##@@##RestApiQueueSize` | Count | Number of requests waiting in REST API queue |

## Security {#security}

Category identifier: `LLM_Security`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Unauthorized Requests Count | `LLMIntegrationService##@@##UnauthorizedRequestsCount` | Count | Number of unauthorized API or service access attempts |

## System Events {#system-events}

Category identifier: `LLM_System_Events`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OpenSearch Client Initialized Count | `LLMIntegrationService##@@##OpenSearchClientInitializedCount` | Count | Number of times OpenSearch client initialized |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |

## Threshold {#threshold}

Category identifier: `LLM_Threshold_Breach`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Count Violated Event Queue | `LLMIntegrationService##@@##ReadCountViolatedEventQueue` | Count | Number of violations due to excessive queue reads |
