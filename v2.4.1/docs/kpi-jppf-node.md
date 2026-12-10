---
title: "JPPF Node"
description: "JPPF Node support and the KPIs HEAL collects for it."
reading_time: 2
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:06.014Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9592dcff-b27d-4fa2-9ae5-69a6cd367e95"
---

KPIs HEAL collects for JPPF Node, as shown in Service Details.

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | JPPF Node | 4.1, 5.1.x |

## KPIs collected {#kpis-collected}

| KPI\_NAME | KPI\_DESCRIPTION | UNITS |
| --- | --- | --- |
| Close Wait | Number of close\_wait connections for a given port | Count |
| Sync Sent | Number of sync sent connections for a given port | Count |
| Time Wait | Number of time\_wait connections for a given port | Count |
| Fin Wait | Number of fin\_wait connections for a given port | Count |
| Ping Status | Check machine availability. | Count |
| Established Status | Check port is established | Count |
| Listen Status | Check port is listening | Count |
| URL Status | Check URL availability. | Count |
| Key Value | KPI shows configuration properties | Text |
| File Watch | KPI shows file content as a hash | Text |
| NonHeap Memory Used | Non-Heap memory used by JVM | Bytes |
| Heap Memory Used | Heap memory used by JVM | Bytes |
| CPU Load JVM | CpuLoad by JVM | Percentage |
| Live Thread Count | Live thread count | Count |
| CPU Time | CPU Time of JVM | Milliseconds |
| Executed Node Tasks | Total tasks executed by node | Count |
| Thread Pool Size | Thread pool size of node | Count |
| Available Processors | Available processors for node | Count |
| Total Memory | Total memory of JVM | Megabytes |
| Max Memory | Maximum memory of JVM | Megabytes |
| Free Memory | Free memory of JVM | Megabytes |
| Total Executed Tasks | Total tasks executed | Count |
| Total Successful Tasks | Total successful tasks | Count |
| Total Tasks In Error | Total error in tasks | Count |
| Total Tasks CPU Time | Total CPU time of tasks | Milliseconds |
| Total Tasks Elapsed Time | Total elapsed time of tasks | Milliseconds |
| Statements Prepared | Prepared statements count | Count |
| Statements Executed | Executed statements count | Count |
| BoneCP Cache Hit Ratio | Ratio of the number of times an open cursor was found and the number of times a cursor was sought. | Percentage |
| Total Created Connections | Total created connections | Count |
| Average Statement Prepare Time | Average statement prepare time | Milliseconds |
| Average Statement Execute Time | Average statement execute time | Milliseconds |
| Average Connection Wait Time | Average connection wait time | Milliseconds |
| Idle Connections | Idle connections | Count |
| Total Connections | Total connections | Count |
| Active Connections | Active connections | Count |
| Threads Awaiting Connection | Threads waiting for connection | Count |
| DeadLock | Deadlock in server or node | Count |
| Sync Receive | Number of sync receive connections for a given port | Count |
