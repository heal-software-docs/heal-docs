---
title: "Node.js"
description: "Supported Node.js versions with links to prerequisites, configuration, and KPIs."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.649Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "742d27b7-7d38-46ef-8a3c-b46483c1441e"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | NODEJS | 12.x, 14.x |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| NODEJS | Process Cpu User Seconds Total | process\_cpu\_user\_seconds\_total | Total user CPU time spent in seconds | Seconds |
| NODEJS | Process Cpu System Seconds Total | process\_cpu\_system\_seconds\_total | Total system CPU time spent in seconds | Seconds |
| NODEJS | Process Cpu Seconds Total | process\_cpu\_seconds\_total | Total user and system CPU time spent in seconds | Seconds |
| NODEJS | Process Start Time Seconds | process\_start\_time\_seconds | Start time of the process since unix epoch in seconds | Seconds |
| NODEJS | Process Resident Memory Bytes | process\_resident\_memory\_bytes | The amount of physical memory used by a process. | Bytes |
| NODEJS | Nodejs Eventloop Lag Seconds | nodejs\_eventloop\_lag\_seconds | Time taken by the Node.js event loop to process requests in seconds. | Seconds |
| NODEJS | Nodejs Eventloop Lag P50 Seconds | nodejs\_eventloop\_lag\_p50\_seconds | The 50th percentile of the recorded event loop delays | Seconds |
| NODEJS | Nodejs Eventloop Lag P90 Seconds | nodejs\_eventloop\_lag\_p90\_seconds | The 90th percentile of the recorded event loop delays | Seconds |
| NODEJS | Nodejs Eventloop Lag P99 Seconds | nodejs\_eventloop\_lag\_p99\_seconds | The 99th percentile of the recorded event loop delays | Seconds |
| NODEJS | Nodejs Active Handles | nodejs\_active\_handles | Number of active libuv handles grouped by handle type. Every handle type is C++ class name | Count |
| NODEJS | Nodejs Active Requests | nodejs\_active\_requests | Number of active libuv requests grouped by request type. Every request type is C++ class name | Count |
| NODEJS | Nodejs Active Requests Total | nodejs\_active\_requests\_total | Total number of active requests | Count |
| NODEJS | Nodejs Heap Size Total Bytes | nodejs\_heap\_size\_total\_bytes | Process heap size from Node.js in bytes | Bytes |
| NODEJS | Nodejs Heap Size Used Bytes | nodejs\_heap\_size\_used\_bytes | Process heap size used from Node.js in bytes | Bytes |
| NODEJS | Nodejs External Memory Bytes | nodejs\_external\_memory\_bytes | Node.js external memory size in bytes | Bytes |
| NODEJS | Nodejs Heap Space Size Total Bytes | nodejs\_heap\_space\_size\_total\_bytes | Process heap space size total from Node.js in bytes | Bytes |
| NODEJS | Nodejs Heap Space Size Used Bytes | nodejs\_heap\_space\_size\_used\_bytes | Process heap space size used from Node.js in bytes | Bytes |
| NODEJS | Nodejs Heap Space Size Available Bytes | nodejs\_heap\_space\_size\_available\_bytes | Process heap space size available from Node.js in bytes | Bytes |
| NODEJS | Nodejs Gc Duration Seconds | nodejs\_gc\_duration\_seconds | ''Garbage collection duration by kind, one of major, minor, incremental or weakcb'' | Seconds |
| NODEJS | Process Virtual Memory | process\_virtual\_memory\_bytes | The total amount of memory used by a process including both physical and virtual memory. | Bytes |
| NODEJS | Process Heal Bytes | process\_heap\_bytes | The amount of memory used by a process for HEAL Appnomic Software. | Bytes |
| NODEJS | Process Open FDS | process\_open\_fds | Number of open file descriptors | Count |
| NODEJS | Process Max FDS | process\_max\_fds | Maximum number of open file descriptors | Count |
| NODEJS | Nodejs Active Handles Total | nodejs\_active\_handles\_total | Total number of active handles in the Node.js event loop. | Count |
| NODEJS | Request | Request\_Count | Total Request | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-app-nodejs.md)
-   [Control Center configuration](supporting-node-js-component.md)
-   [Supported technology](supported-technologies-node-js-applications.md)
