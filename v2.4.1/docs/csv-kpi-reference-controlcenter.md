---
title: "Control Center KPI reference"
description: "KPI names, identifiers, units and descriptions for ControlCenter in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.034Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c55e3b7f-54d3-488f-8a69-8ced780225f3"
---

Component key: `ControlCenter`. Inventory type: Services.

See also: [Control Center Service](heal-services-control-center-service.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status Codes | `CCDashboard##@@##StatusCodes` | Count | Status codes returned by the system for requests. |
| Slow Request Details | `CCDashboard##@@##SlowRequestDetails` | Count | slow request details with response time |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## Error Metrics {#error-metrics}

Category identifier: `Error_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CC Errors | `CCDashboard##@@##CCErrors` | Count | The total number of Control Center errors that have occurred since the application started |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Skip Validation Requests | `CCDashboard##@@##SkipValidationRequests` | Count | number of request for which validation is skipped |
| Http Requests | `CCDashboard##@@##HttpRequests` | Count | The total number of HTTP requests processed by the system. |
| Slow Requests | `CCDashboard##@@##SlowRequests` | Count | Number of slow requests in the system. |
| Access Denied Request | `CCDashboard##@@##AccessDeniedRequests` | Count | The number of requests that were denied due to insufficient access permissions. |
| Request Threshold | `CCDashboard##@@##RequestThreshold` | Seconds | request thread is used for identify the request is slow or not slow(second) |
| Unauthorized Requests | `CCDashboard##@@##UnauthorizedRequests` | Count | vNumber of requests made with out authrization header |
| Max Response Time | `CCDashboard##@@##MaxResponseTime` | Milliseconds | the maximum time taken by the software to respond to a request. |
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
