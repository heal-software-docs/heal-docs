---
title: "HEAL API Service KPI reference"
description: "KPI names, identifiers, units and descriptions for HealApiService in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.707Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "35d4dece-27bd-4def-857e-6ee53e254c67"
---

Component key: `HealApiService`. Inventory type: Services.

See also: [Verifying Correct DNS Entry](verifying-correct-dns-entry.md).

## Cache {#cache}

Category identifier: `LLM_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cache Initialization Worker Pool Size | `HealApiService##@@##CacheInitializationWorkerPoolSize` | Number | Current pool size for cache initialization worker threads |
| Cache Initialization Worker Active Size | `HealApiService##@@##CacheInitializationWorkerActiveSize` | Number | Current number of active threads in the cache initialization worker pool |
| Cache Initialization Worker Queue Size | `HealApiService##@@##CacheInitializationWorkerQueueSize` | Count | Current number of tasks waiting in the cache initialization queue |
| Cache Refresh Scheduler Worker Pool Size | `HealApiService##@@##CacheRefreshSchedulerWorkerPoolSize` | Number | Current pool size for cache refresh scheduler worker threads |
| Cache Refresh Scheduler Worker Active Size | `HealApiService##@@##CacheRefreshSchedulerWorkerActiveSize` | Number | Current number of active threads in the cache refresh scheduler worker pool |
| Cache Refresh Scheduler Worker Queue Size | `HealApiService##@@##CacheRefreshSchedulerWorkerQueueSize` | Count | Current number of tasks waiting in the cache refresh queue |

## Error Metrics {#error-metrics}

Category identifier: `Error_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heal Api Service Error Count | `HealApiService##@@##HealApiServiceErrorCount` | Count | Total number of internal Heal API service errors |
| Percona Error Count | `HealApiService##@@##PerconaErrorCount` | Count | Total number of Percona database operation failures |
| Heal Control Center Error Count | `HealApiService##@@##HealControlCenterErrorCount` | Count | Total number of errors while communicating with Heal Control Center |
| OpenSearch Errors | `HealApiService##@@##OpenSearchErrors` | Count | Total number of OpenSearch operation failures |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Requests | `HealApiService##@@##Requests` | Count | Total number of incoming API requests processed |
| Slow Requests | `HealApiService##@@##SlowRequests` | Count | Total number of requests exceeding the configured slow-request threshold |
| Unauthorized Requests Count | `HealApiService##@@##UnauthorizedRequestsCount` | Count | Total number of requests that failed authentication or authorization |
| Skip Validation Requests | `HealApiService##@@##SkipValidationRequests` | Count | Total number of requests that bypassed validation |

## Performance {#performance}

Category identifier: `LLM_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Max Response Time In Milliseconds | `HealApiService##@@##MaxResponseTimeInMilliseconds` | Milliseconds | Maximum response time observed across all requests |
| Status Codes | `HealApiService##@@##StatusCodes` | Count | Current HTTP response code distribution such as HTTP status code mapped to occurrence count |
| Slow Request Details | `HealApiService##@@##SlowRequestDetails` | Milliseconds | Current details of API methods with their corresponding slow execution times |
| Request Threshold | `HealApiService##@@##RequestThreshold` | Seconds | Configured threshold used to classify requests as slow |

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| API Worker Pool Size | `HealApiService##@@##APIWorkerPoolSize` | Number | Current pool size for API worker threads |
| API Worker Active Size | `HealApiService##@@##APIWorkerActiveSize` | Number | Current number of active API worker threads |
| API Worker Queue Size | `HealApiService##@@##APIWorkerQueueSize` | Count | Current number of tasks waiting in the API worker queue |
