---
title: "Kube WAS Liberty KPI reference"
description: "KPI names, identifiers, units and descriptions for KUBE_WAS_LIBERTY in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.897Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8573cc73-1837-4f4b-904c-8bddb86f6800"
---

Component key: `KUBE_WAS_LIBERTY`. Inventory type: Services.

## ConnectionPool {#connectionpool}

Category identifier: `IBM_Verify_ConnectionPool`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Connectionpool in Use Time | `IBM_Verify_Connectionpool_inUseTime_Total` | Seconds | The total time that all connections are in use since the start of the server. |
| Connectionpool Destroy Total | `IBM_Verify_Connectionpool_destroy_Total` | Count | The total number of managed connections that have been destroyed since the pool creation |
| Connectionpool Free Connections | `IBM_Verify_Connectionpool_freeConnections` | Count | The number of managed connections in the free pool |
| Connectionpool Managed Connections | `IBM_Verify_Connectionpool_managedConnections` | Count | The number of managed connections in the free shared and unshared pools. |
| Connectionpool Create Total | `IBM_Verify_Connectionpool_create_Total` | Count | The total number of managed connections that have been created since the pool creation. |
| Connectionpool Connection Handles | `IBM_Verify_Connectionpool_connectionHandles` | Count | The number of connections that are in use. This number might include multiple connections that are shared from a single managed connection. |
| Connectionpool Wait Time Total Seconds | `IBM_Verify_Connectionpool_waitTime_total_Seconds` | Seconds | The total wait time on all connection requests since the start of the server. |
| Connectionpool Queued Requests Total | `IBM_Verify_Connectionpool_queuedRequests_Total` | Count | The total number of connection requests that had to wait for a connection because of a full connection pool since the start of the server. |
| Connectionpool Used Connections Total | `IBM_Verify_Connectionpool_usedConnections_total` | Count | The total number of connection requests that waited because of a full connection pool or did not have to wait since the start of the server. Any connections that are currently in use are not included in this total. |

## CPU {#cpu}

Category identifier: `IBM_Verify_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Usage | `IBM_Verify_Process_CPU_Usage` | Percentage | Recent cpu usage for the Java Virtual Machine process. |
| System Load Average | `IBM_Verify_System_load_average` | Count | The system load average for the last minute |

## GC {#gc}

Category identifier: `IBM_Verify_GC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| GC Time In Sec | `IBM_Verify_GC_TimeInSec` | Milliseconds | The approximate accumulated collection elapsed time in milliseconds |
| GC Total | `IBM_Verify_GC_Total` | Count | The total number of collections that have occurred |

## Memory {#memory}

Category identifier: `IBM_Verify_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap JVM Memory Max | `IBM_Verify_Heap_JVM_Memory_Max` | Bytes | The maximum amount of heap memory in bytes that can be used for memory management |
| Heap JVM Memory Used | `IBM_Verify_Heap_JVM_Memory_Used` | Bytes | The amount of used heap memory in bytes |
| Heap JVM Memory Committed | `IBM_Verify_Heap_JVM_Memory_committed` | Bytes | The amount of memory in bytes that is committed for the Java virtual machine to use |

## Threads {#threads}

Category identifier: `IBM_Verify_Threads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM Threads Live | `IBM_Verify_JVM_Threads_Live` | Count | The number of threads that are running tasks |
| JVM Threads Max | `IBM_Verify_JVM_Threads_Max` | Count | The peak live thread count since the Java virtual machine started or peak was reset |
| JVM Threads Total | `IBM_Verify_JVM_Threads_Total` | Count | The current number of live threads including both daemon and non-daemon threads. |
| JVM Threads Daemon | `IBM_Verify_JVM_Threads_Daemon` | Count | The current number of live daemon threads |
