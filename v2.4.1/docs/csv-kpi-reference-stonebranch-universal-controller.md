---
title: "Stonebranch Universal Controller KPI reference"
description: "KPI names, identifiers, units and descriptions for Stonebranch Universal Controller in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.838Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "612df6b6-38de-479b-a996-05a28b9fb8d5"
---

Component key: `Stonebranch Universal Controller`. Inventory type: Services.

## Agents {#agents}

Category identifier: `sb_agents`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Agent Status | `sb_uc_AgentStatus` | Status | Per-agent status reported by Universal Controller (1=Active 0=Offline -1=Unknown). One group instance per agent\_id label (AGNT0003-AGNT0006 in sample). |

## Database {#database}

Category identifier: `sb_database`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Active Connections | `sb_uc_DBPoolActiveConnections` | Count | Connections currently borrowed from each connection pool. \[group: Client/Reserved/Server\] |
| DB Idle Connections | `sb_uc_DBPoolIdleConnections` | Count | Connections currently idle in each connection pool. \[group: Client/Reserved/Server\] |
| DB Pool Max Connections | `sb_uc_DBPoolMaxConnections` | Count | Maximum connections allocatable by each pool. Input for DB Connection Utilization. \[group: Client/Reserved/Server\] |

## Operations {#operations}

Category identifier: `sb_operations`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Task Launch Rate | `sb_uc_TaskInstancesLaunched` | Count | Cumulative task instances launched (counter) grouped by task\_type; rate derived from counter delta per collection interval downstream. \[group: Agent File Monitor/File Transfer/Linux/Unix/Universal/Workflow\] |
| Task Total | `sb_uc_TaskHistoryTotal` | Count | Completed task instances from uc\_history\_total (counter) grouped task\_instance\_status#task\_type; rate derived from counter delta per interval. \[group attribute prefix: Failed#&lt;task\_type&gt;\] |
| Task Duration P95 | `sb_uc_TaskDurationTotalSeconds` | Seconds | Cumulative task duration in seconds (histogram \_sum) grouped by task\_type#task\_type\_detailed. Collected as total seconds; average derived downstream (sum/count). NOTE: true P95 (histogram\_quantile) requires le-keyed bucket extraction - use ##task\_type@@task\_type\_detailed@@le##\_bucket variant if quantiles are required. |
| Late Finished Tasks | `sb_uc_TaskInstancesLateFinish` | Count | Total task instances that finished late (counter) grouped by task\_type. |

## Process Health {#process-health}

Category identifier: `sb_process_health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU | `sb_uc_ProcessCpuSecondsTotal` | Seconds | Total user and system CPU time spent by the process in seconds (counter); CPU % derived from counter delta downstream. |
| Process Resident Memory | `sb_uc_ProcessResidentMemoryBytes` | Bytes | Resident memory size of the Universal Controller process. |

## Tasks {#tasks}

Category identifier: `sb_tasks`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| TaskInstances | `sb_uc_TaskInstancesActive` | Count | Instances currently active grouped by task\_instance\_status label. |

## UC JVM Health {#uc-jvm-health}

Category identifier: `sb_uc_jvm_health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| GC Duration | `sb_uc_GcCollectionSeconds` | Seconds | Cumulative time spent in garbage collection (summary \_sum) per collector. \[group: G1 Concurrent GC/G1 Old Generation/G1 Young Generation\] |
| JVM Current Threads | `sb_uc_JvmThreadsCurrent` | Count | Current thread count of the Universal Controller JVM. |
| JVM Deadlocks | `sb_uc_JvmThreadsDeadlocked` | Count | Cycles of JVM threads in deadlock waiting for object monitors or ownable synchronizers. |
| JVM Memory Used | `sb_uc_JvmMemoryUsedBytes` | Bytes | Used bytes per JVM memory area. Input for JVM Heap Utilization. \[group: heap/nonheap\] |
| JVM Memory Max | `sb_uc_JvmMemoryMaxBytes` | Bytes | Max bytes per JVM memory area (-1 = undefined). Input for JVM Heap Utilization. \[group: heap/nonheap\] |

## Universal Controller {#universal-controller}

Category identifier: `sb_uc`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OMS Server Status | `sb_uc_OmsServerStatus` | Status | OMS server connection status (1=Connected 0=Disconnected -1=Unknown). Raw enum value retained on purpose - interpret states via thresholds not AVAILABLE/UNAVAILABLE keywords. |
| OMS Session Status | `sb_uc_OmsServerSessionStatus` | Status | OMS server session status (2=Operational 1=Impaired 0=None -1=Unknown). |
| OMS Last Connection Age | `sb_uc_OmsServerLastConnectedTimeSeconds` | Seconds | Last OMS connection time as Unix epoch seconds (gauge). Connection age = now - value computed downstream from this KPI. |
| Process Open FDs | `sb_uc_ProcessOpenFds` | Count | Open file descriptors of the process. Input for File Descriptor Usage. |
| Process Max FDs | `sb_uc_ProcessMaxFds` | Count | Maximum number of open file descriptors. Input for File Descriptor Usage. |
| Node Mode | `sb_uc_NodeMode` | Number | Node Mode(1-Active 2-Passive 3-Others) |
| Node UpTime | `sb_uc_NodeUptimeSeconds` | Seconds | uptime in seconds |
