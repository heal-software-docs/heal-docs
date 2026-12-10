---
title: "Express Backend KPI reference"
description: "KPI names, identifiers, units and descriptions for Express Backend in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.907Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "89ad73bb-0174-448f-9e8b-bf100782ca2f"
---

Component key: `Express Backend`. Inventory type: Services.

Related guide: [Node.js OpenTelemetry Tracing Guide](nodejs-opentelemetry-tracing-guide.md).

## Event Loop {#event-loop}

Category identifier: `EXP_Event_Loop`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Event Loop Lag | `exp_EventLoopLag` | Seconds | Event loop lag of the last minute - delay before a scheduled task runs. Sustained growth = event loop saturation (blocking handlers, heavy synchronous work). |
| Event Loop Lag Min | `exp_EventLoopLagMin` | Seconds | Minimum recorded event loop delay (cumulative minima since start). |
| Event Loop Lag Max | `exp_EventLoopLagMax` | Seconds | Maximum recorded event loop delay (cumulative maxima since start; sample: 0.438s on the frontend). |
| Event Loop Lag Mean | `exp_EventLoopLagMean` | Seconds | Mean of the recorded event loop delays since start. |
| Event Loop Lag Std Dev | `exp_EventLoopLagStdDev` | Seconds | Standard deviation of the recorded event loop delays - jitter of the loop. |
| Event Loop Lag P50 | `exp_EventLoopLagP50` | Seconds | 50th percentile of the recorded event loop delays since start. |
| Event Loop Lag P90 | `exp_EventLoopLagP90` | Seconds | 90th percentile of the recorded event loop delays since start. |
| Event Loop Lag P99 | `exp_EventLoopLagP99` | Seconds | 99th percentile of the recorded event loop delays since start - tail of loop delay distribution. |
| Event Loop Utilization P50 | `exp_EventLoopUtilP50` | Ratio | Fraction of time the event loop is not idling in the event provider, 50th percentile over the observation window. Pinned from the nodejs\_eventloop\_utilization\_summary quantile series (quantile=0.5). Multiply by 100 for percent; sustained high values = CPU-bound loop. Availability: exported by every IBBI service and by the PSBA Next.js frontend; the PSBA Express backends did not export the utilization family in the reference scrape. |
| Event Loop Utilization P90 | `exp_EventLoopUtilP90` | Ratio | Event loop utilization, 90th percentile over the observation window (quantile=0.9) - spikes mean the loop is regularly kept busy. Availability: exported by every IBBI service and by the PSBA Next.js frontend; the PSBA Express backends did not export the utilization family in the reference scrape. |
| Event Loop Utilization P99 | `exp_EventLoopUtilP99` | Ratio | Event loop utilization, 99th percentile over the observation window (quantile=0.99) - tail loop occupancy. Quantiles 0.01/0.05/0.95/0.999 are also exported and can be added with the same pattern. Availability: exported by every IBBI service and by the PSBA Next.js frontend; the PSBA Express backends did not export the utilization family in the reference scrape. |

## Garbage Collection {#garbage-collection}

Category identifier: `EXP_Garbage_Collection`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| GC Time Total | `exp_GcDurationSum` | Seconds | Cumulative GC pause time (histogram \_sum) grouped by GC kind; Delta reports GC seconds per interval. \[group: minor/major/incremental\] |
| GC Collections | `exp_GcCollections` | Count | Cumulative GC runs (histogram \_count) grouped by kind; Delta reports collections per interval. Average pause = GC Time Total delta / GC Collections delta downstream. \[group: minor/major/incremental\] |

## Memory {#memory}

Category identifier: `EXP_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Total | `exp_HeapTotal` | Bytes | Total V8 heap size in bytes reserved for the process. Denominator for Heap Utilization with Heap Used. |
| Heap Used | `exp_HeapUsed` | Bytes | Used V8 heap in bytes. Heap Utilization = Heap Used / Heap Total; RSS - Heap Used approximates off-heap growth. |
| External Memory | `exp_ExternalMemory` | Bytes | V8 external (off-heap) memory - Buffer/ArrayBuffer allocations. Growth with flat Heap Used points at buffer leaks. |
| Heap Space Total | `exp_HeapSpaceTotal` | Bytes | Total bytes per V8 heap space. \[group: new/old/code/large\_object/shared/...\] |
| Heap Space Used | `exp_HeapSpaceUsed` | Bytes | Used bytes per V8 heap space; old-space growth is what drives major GC. \[group: new/old/code/large\_object/...\] |
| Heap Space Available | `exp_HeapSpaceAvailable` | Bytes | Available bytes per V8 heap space. \[group: new/old/code/large\_object/...\] |

## Performance {#performance}

Category identifier: `EXP_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| HTTP Request Duration Total | `exp_HttpDurationSum` | Seconds | Cumulative handling time of HTTP requests (histogram \_sum, seconds) grouped by the same labels as HTTP Requests; Delta with HTTP Request Count gives avg response time per route downstream. \[group: same as HTTP Requests\] |
| HTTP Request Count | `exp_HttpDurationCount` | Count | Cumulative number of timed HTTP requests (histogram \_count) grouped by the same labels as HTTP Requests. Avg route latency = Duration Total delta / Count delta; true percentiles need the le-bucket extraction variant (##...##\_bucket). \[group: same as HTTP Requests\] |

## Process {#process}

Category identifier: `EXP_Process`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Time Total | `exp_CpuTimeTotal` | Seconds | Total CPU time (user + system) used by the process since start (cumulative). Delta reports CPU seconds consumed per interval; enable deltaPerSec for a core-equivalent usage rate. |
| CPU Time User | `exp_CpuTimeUser` | Seconds | User CPU time spent by the process since start (cumulative). Delta reports per-interval usage. |
| CPU Time System | `exp_CpuTimeSystem` | Seconds | System (kernel) CPU time spent by the process since start (cumulative). Delta reports per-interval usage. |
| Resident Memory | `exp_ResidentMemory` | Bytes | Resident set size (RSS) of the process - the total process memory footprint as seen by the OS. |
| Virtual Memory | `exp_VirtualMemory` | Bytes | Virtual memory size of the process (includes mmapped code and reserved V8 ranges; typically far above RSS). |
| Heap Size | `exp_HeapSize` | Bytes | Process heap size in bytes as reported by the OS. Compare with Heap Used for V8 heap headroom. |
| Open FDs | `exp_OpenFds` | Count | Number of open file descriptors (sockets, files). Watch against Max FDs; sustained growth indicates a descriptor leak. |
| Max FDs | `exp_MaxFds` | Count | Maximum file descriptors allowed for the process (sample: 524288). Denominator for FD Utilization = Open FDs / Max FDs. |
| Process Start Time | `exp_ProcessStartTime` | timestamp | Unix epoch seconds when the process started. Uptime = now - value derived downstream; a value change means the service restarted. |
| Node.js Version | `exp_NodeVersion` | Number | Node.js runtime banner - constant 1.0 per scrape; the attribute identifies the runtime version (sample: v22.23.2). A version change after deployment is an audit signal. Liveness signal for the endpoint. |

## Runtime {#runtime}

Category identifier: `EXP_Runtime`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Active Resources | `exp_ActiveResources` | Count | Async resources currently keeping the event loop alive. \[group: Timeout/PipeWrap/TCPSocketWrap/TCPServerWrap/...\] |
| Active Resources Total | `exp_ActiveResourcesTotal` | Count | Total number of active resources keeping the event loop alive. |
| Active Handles | `exp_ActiveHandles` | Count | Active libuv handles grouped by C++ handle type - open sockets, servers, timers. \[group: Socket/Server/...\] |
| Active Handles Total | `exp_ActiveHandlesTotal` | Count | Total number of active libuv handles; sustained growth indicates leaking connections/timers. |
| Active Requests Total | `exp_ActiveRequestsTotal` | Count | Number of active libuv requests (pending threadpool/dns/fs work). |

## Traffic {#traffic}

Category identifier: `EXP_Traffic`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| HTTP Requests | `exp_HttpRequests` | Count | Cumulative HTTP requests handled by the Express service, grouped by the method, route and status\_code labels (runtime attribute values joined with # e.g. GET#/api/v1/auth/login#200); Delta reports requests per interval. Route label is the Express route pattern (:id params normalised). Not exposed by the Next.js frontend /metrics endpoint. Cross-check: equals HTTP Request Count. \[group: GET/POST/PUT/DELETE x route x 200/204/302/304/400/401/403/404/500/502\] |
