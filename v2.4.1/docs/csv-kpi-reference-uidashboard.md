---
title: "UI Dashboard KPI reference"
description: "KPI names, identifiers, units and descriptions for UIDashboard in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.984Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "afdb2a34-160b-4897-9891-920bae77cfe3"
---

Component key: `UIDashboard`. Inventory type: Services.

See also: [HEAL UI Service](heal-services-heal-ui-service.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status Codes | `HealDashboard##@@##StatusCodes` | Count | Status codes returned by the system for requests. |
| Slow Request | `HealDashboard##@@##SlowRequest` | Count | Number of slow requests in the system. |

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
| Skip ValidationRequests | `HealDashboard##@@##SkipValidationRequests` | Count | number of request for which validation is skipped |
| Http Requests | `HealDashboard##@@##HttpRequests` | Count | number of http requests |
| Slow Requests | `HealDashboard##@@##SlowRequests` | Count | Number of slow requests in the system. |
| Access Denied Request | `HealDashboard##@@##AccessDeniedRequests` | Count | The number of requests that were denied due to insufficient access permissions. |
| Request Threshold | `HealDashboard##@@##RequestThreshold` | Seconds | request thread is used for identify the request is slow or not slow(second) |
| Unauthorized Requests | `HealDashboard##@@##UnauthorizedRequests` | Count | vNumber of requests made with out authrization header |
| Max Response Time | `HealDashboard##@@##MaxResponseTime` | Milliseconds | the maximum time taken by the software to respond to a request. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Heal UI Errors | `HealDashboard##@@##HealUIErrors` | Count | Heal Dashboard UI Errors Count |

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
