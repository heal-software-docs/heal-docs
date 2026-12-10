---
title: "Dynatrace JVM App KPI reference"
description: "KPI names, identifiers, units and descriptions for Dynatrace JVM App in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.979Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2a04f8b3-e180-431d-8e55-fa72c9606355"
---

Component key: `Dynatrace JVM App`. Inventory type: Application Server.

Related guide: [Dynatrace Connector](data-source-connector-dynatrace.md).

## Application {#application}

Category identifier: `DT_App_JVM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Garbage collection total activation count | `DT_JVM_APP_jvm_memory_gc_activationCount` | Count | The total number of collections that have occurred for all pools |
| Garbage collection total collection time | `DT_JVM_APP_jvm_memory_gc_collectionTime` | Milliseconds | The approximate accumulated collection elapsed time in milliseconds for all pools |
| JVM heap memory pool used bytes | `DT_JVM_APP_jvm_memory_pool_used` | Bytes | The amount of memory currently used by the memory pool (in bytes) |
| JVM runtime free memory | `DT_JVM_APP_jvm_memory_runtime_free` | Bytes | An approximation to the total amount of memory currently available for future allocated objects, measured in bytes |
| JVM runtime total memory | `DT_JVM_APP_jvm_memory_runtime_total` | Bytes | The total amount of memory currently available for current and future objects, measured in bytes |
| JVM thread count | `DT_JVM_APP_jvm_threads_count` | Count | The current number of live threads including both daemon and non-daemon threads |
| JVM total CPU time | `DT_JVM_APP_jvm_threads_totalCpuTime` | Milliseconds | JVM total CPU time |
| Garbage collection suspension time | `DT_JVM_APP_jvm_memory_gc_suspensionTime` | Milliseconds | Time spent in milliseconds between GC pause starts and GC pause ends |

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## DB {#db}

Category identifier: `DT_DB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Database Connection Failure | `DATABASE_CONNECTION_FAILURE` | Count | Database Connection Failure |
| Service Unexpected Low Load | `SERVICE_UNEXPECTED_LOW_LOAD` | Count | Service Unexpected Low Load |

## Process {#process}

Category identifier: `DT_App_Process`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Worker processes | `DT_JVM_APP_jvm_generic_processCount` | Count | This metric provides the number of process workers. Too few worker processes may lead to performance degradation, while too many may waste available resources. Configuration of workers should be suitable for average workload and be able to scale up with higher demand. It has a Process dimension (dt.entity.process\_group\_instance). |
| Process CPU usage | `DT_JVM_APP_jvm_generic_cpu_usage` | Percentage | This metric provides the percentage of the CPU usage of a process. The metric value is the sum of CPU time every process worker uses divided by the total available CPU time. The result is expressed in percentage. A value of 100% indicates that the process uses all available CPU resources of the host. It has a Process dimension (dt.entity.process\_group\_instance). |
| Process memory usage | `DT_JVM_APP_jvm_generic_mem_usage` | Percentage | This metric provides the percentage of memory used by a process. It helps to identify processes with high memory resource consumption and memory leaks. The metric value is the sum of the memory used by every process worker divided by the total available memory in the host. The result is expressed in percentage. It has a Process dimension (dt.entity.process\_group\_instance). |
| Process count per process group | `DT_JVM_APP_jvm_generic_count` | Count | This metric provides the number of processes in a process group. It can tell how many instances of the technology are running in the monitored environment. It has a process Group dimension. |

## Process Events {#process-events}

Category identifier: `DT_Process_Restart`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process Events | `PROCESS_GROUP_EVENTS` | Count | Process Events availability. |
