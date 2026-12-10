---
title: "Quarkus KPI reference"
description: "KPI names, identifiers, units and descriptions for Quarkus in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.605Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ce085eac-b07b-4265-8622-f00b48140585"
---

Component key: `Quarkus`. Inventory type: Services.

## Buffer {#buffer}

Category identifier: `Quarkus_JVM_Buffer`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM Buffer Count | `PROCESS_RUNTIME_JVM_BUFFER_COUNT` | Count | Number of JVM buffers allocated |
| JVM Buffer Limit | `PROCESS_RUNTIME_JVM_BUFFER_LIMIT` | Bytes | Maximum buffer memory available |
| JVM Buffer Usage | `PROCESS_RUNTIME_JVM_BUFFER_USAGE` | Bytes | Memory currently used by JVM buffers |

## Classes {#classes}

Category identifier: `Quarkus_JVM_Classes`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM Classes Currently Loaded | `PROCESS_RUNTIME_JVM_CLASSES_CURRENT_LOADED` | Count | Number of classes currently loaded in JVM |
| JVM Classes Loaded | `PROCESS_RUNTIME_JVM_CLASSES_LOADED` | Count | Total number of classes loaded since start |
| JVM Classes Unloaded | `PROCESS_RUNTIME_JVM_CLASSES_UNLOADED` | Count | Total number of classes unloaded |

## CPU {#cpu}

Category identifier: `Quarkus_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System CPU Usage | `Quarkus_System_CPU_Usage` | seconds | The percent cpu usage of the system the application is running |
| Process CPU Usage | `Quarkus_Process_CPU_Usage` | seconds | The percent cpu usage for the Java Virtual Machine process |
| System load average | `Quarkus_System_load_average` | count | The sum of the number of runnable entities queued to available processors |
| JVM CPU Utilization | `PROCESS_RUNTIME_JVM_CPU_UTILIZATION` | Percentage | CPU usage by JVM process |
| System CPU Load (1m) | `PROCESS_RUNTIME_JVM_SYSTEM_CPU_LOAD_1M` | Percentage | System load average over 1 minute |
| System CPU Utilization | `PROCESS_RUNTIME_JVM_SYSTEM_CPU_UTILIZATION` | Percentage | Overall system CPU utilization |

## Filesystem {#filesystem}

Category identifier: `Quarkus_Filesystem`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Container FS Available | `CONTAINER_FILESYSTEM_AVAILABLE` | Bytes | Available filesystem space for container |
| Container FS Capacity | `CONTAINER_FILESYSTEM_CAPACITY` | Bytes | Total filesystem capacity for container |
| Container FS Usage | `CONTAINER_FILESYSTEM_USAGE` | Bytes | Filesystem usage by container |

## GC {#gc}

Category identifier: `Quarkus_GC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| GC Pause | `Quarkus_GC_Pause` | seconds | Time spent in GC pause |
| GC Allocated | `Quarkus_GC_Allocated` | Bytes | Incremented for an increase in the size of the (young) heap memory pool after one GC to before the next |
| GC Promoted | `Quarkus_GC_Promoted` | Bytes | Count of positive increases in the size of the old generation memory pool before GC to after GC |
| JVM GC Duration | `PROCESS_RUNTIME_JVM_GC_DURATION` | Milliseconds | Time spent in garbage collection |

## Memory {#memory}

Category identifier: `Quarkus_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory usage | `Quarkus_Heap_Memory_usage` | Percentage | The amount of used Heap memory in percentage |
| Heap JVM Memory Max | `Quarkus_Heap_JVM_Memory_Max` | Bytes | The maximum amount of memory in bytes that can be used for memory management |
| Heap JVM Memory Used | `Quarkus_Heap_JVM_Memory_Used` | Bytes | The amount of used Heap memory in Bytes |
| Heap JVM Memory committed | `Quarkus_Heap_JVM_Memory_committed` | Bytes | The amount of memory in bytes that is committed for the Java virtual machine to use |
| NonHeap Memory Usage | `Quarkus_NonHeap_Memory_Usage` | Percentage | The amount of used NonHeap memory |
| NonHeap JVM Memory Max | `Quarkus_NonHeap_JVM_Memory_Max` | Bytes | The maximum amount of memory in bytes that can be used for memory management |
| NonHeap JVM Memory Used | `Quarkus_NonHeap_JVM_Memory_Used` | Bytes | The amount of used NonHeap memory in Bytes |
| NonHeap JVM Memory Committed | `Quarkus_NonHeap_JVM_Memory_Committed` | Bytes | The amount of memory in bytes that is committed for the Java virtual machine to use |
| Container Memory Working Set | `CONTAINER_MEMORY_WORKING_SET` | Bytes | Memory actively used by the container |
| Container Memory RSS | `CONTAINER_MEMORY_RSS` | Bytes | Resident memory used by the container |
| JVM Memory Committed | `PROCESS_RUNTIME_JVM_MEMORY_COMMITTED` | Bytes | Memory guaranteed to JVM by OS |
| JVM Memory Init | `PROCESS_RUNTIME_JVM_MEMORY_INIT` | Bytes | Initial memory allocated to JVM |
| JVM Memory Limit | `PROCESS_RUNTIME_JVM_MEMORY_LIMIT` | Bytes | Maximum memory JVM can use |
| JVM Memory Usage | `PROCESS_RUNTIME_JVM_MEMORY_USAGE` | Bytes | Current JVM memory usage |
| JVM Memory After GC | `PROCESS_RUNTIME_JVM_MEMORY_USAGE_AFTER_LAST_GC` | Bytes | Memory usage after last GC cycle |

## Queue {#queue}

Category identifier: `Quarkus_Queue`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queue Size | `QUEUE_SIZE` | Count | Number of items in processing queue |

## Threads {#threads}

Category identifier: `Quarkus_Threads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JVM Threads Daemon | `Quarkus_JVM_Threads_Daemon` | Count | The current number of live threads including both daemon and non-daemon threads |
| JVM Threads Peak | `Quarkus_JVM_Threads_Peak` | Count | The current number of live daemon threads |
| JVM Threads Live | `Quarkus_JVM_Threads_Live` | Count | The peak live thread count since the Java virtual machine started or peak was reset |
| Threads Status Terminated | `Quarkus_Threads-Status-Terminated` | Count | No of Threads with Terminated status |
| Threads Status Blocked | `Quarkus_Threads-Status-Blocked` | Count | No of Threads withBlocked status |
| Threads Status New | `Quarkus_Threads-Status-New` | Count | No of Threads with new status |
| Threads Status Runnable | `Quarkus_Threads-Status-Runnable` | Count | No of Threads with Runnable status |
| Threads Status Timed-Waiting | `Quarkus_Threads-Status-Timed-Waiting` | Count | No of Threads with Timed-Waiting status |
| Threads Status Waiting | `Quarkus_Threads-Status-Waiting` | Count | No of Threads with Waiting status |
| JVM Thread Count | `PROCESS_RUNTIME_JVM_THREADS_COUNT` | Count | Number of active JVM threads |
