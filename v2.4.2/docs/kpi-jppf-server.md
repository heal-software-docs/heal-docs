---
title: "JPPF Server"
description: "JPPF Server support and the KPIs HEAL collects for it."
reading_time: 2
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:07.629Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fc7ec080-3c80-46b8-93c3-6290d7864010"
---

KPIs HEAL collects for JPPF Server, as shown in Service Details.

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | JPPF Server | 4.1, 5.1.x |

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
| Total Nodes | Total nodes of JPPF server | Count |
| Idle Nodes | Total idle nodes of JPPF server | Count |
| NonHeap Memory Used | Non-Heap memory used by JVM | Bytes |
| Heap Memory Used | Heap memory used by JVM | Bytes |
| CPU Load JVM | CpuLoad by JVM | Percentage |
| Live Thread Count | Live thread count | Count |
| Min Node Execution Time | Minimum node execution time | Milliseconds |
| Max Node Execution Time | Maximum node execution time | Milliseconds |
| Average Node Execution Time | Average node execution time | Milliseconds |
| Min Client Execution Time | Minimum client execution time | Milliseconds |
| Max Client Execution Time | Maximum client execution time | Milliseconds |
| Average Client Execution Time | Average client execution time | Milliseconds |
| Min Network OverHead Time | Minimum network overhead time | Milliseconds |
| Max Network OverHead Time | Maximum network overhead time | Milliseconds |
| Average Network OverHead Time | Average network overhead time | Milliseconds |
| Min Server Queue Time | Minimum server queue time | Milliseconds |
| Max Server Queue Time | Maximum server queue time | Milliseconds |
| Average Server Queue Time | Average server queue time | Milliseconds |
| Min Connected Nodes | Minimum connected nodes | Count |
| Max Connected Nodes | Maximum connected nodes | Count |
| Average Connected Nodes | Average connected nodes | Count |
| Min Connected Clients | Minimum connected clients | Count |
| Max Connected Clients | Maximum connected clients | Count |
| Average Connected Clients | Average connected clients | Count |
| DeadLock | Deadlock in server or node | Count |
| Sync Receive | Number of sync receive connections for a given port | Count |
