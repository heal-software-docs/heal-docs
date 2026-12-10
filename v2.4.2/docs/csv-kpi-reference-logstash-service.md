---
title: "Logstash Service KPI reference"
description: "KPI names, identifiers, units and descriptions for Logstash Service in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.788Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3f6b3a71-5136-4ab4-8f4a-095ac14bc1fa"
---

Component key: `Logstash Service`. Inventory type: Services.

Related guide: [Supporting Logstash Component](supporting-logstash-component.md).

## CPU {#cpu}

Category identifier: `Logstash Service_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Utilization | `LS_CPU_UTIL` | Percentage | Percentage of CPU resources currently used by the Logstash Service process. |
| CPU Time | `LS_CPU_TIME` | Milliseconds | Total CPU time consumed by the Logstash Service process. |

## Events {#events}

Category identifier: `Logstash Service_Events`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Events In | `LS_EVENTS_IN` | Count | Total number of events received by Logstash Service from input plugins. |
| Events Filtered | `LS_EVENTS_FILTERED` | Count | Number of events modified dropped or processed by filter plugins. |
| Events Out | `LS_EVENTS_OUT` | Count | Total number of events successfully sent to output plugins. |
| Event Processing Time | `LS_EVENTS_PROC_TIME` | Milliseconds | Total time spent by Logstash Service processing events through the pipeline. |

## JVM {#jvm}

Category identifier: `Logstash Service_JVM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Used % | `LS_JVM_MEM_USED_PERC` | Percentage | Percentage of JVM heap memory currently in use by Logstash Service. |
| Heap Used Bytes | `LS_JVM_MEM_HEAP_USED_BYTES` | Bytes | Amount of JVM heap memory currently consumed by Logstash Service. |
| Young GC Count | `LS_JVM_YONG_GC_COUNT` | Count | Number of young generation garbage collection cycles executed. |
| Old GC Count | `LS_JVM_OLD_GC_COUNT` | Count | Number of old generation (full) garbage collection cycles executed. |
| Young GC Time | `LS_JVM_YONG_GC_TIME` | Milliseconds | Total time spent performing young generation garbage collection. |
| Old GC Time | `LS_JVM_OLD_GC_TIME` | Milliseconds | Total time spent performing old generation garbage collection. |

## Queue {#queue}

Category identifier: `Logstash Service_Queue`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queue Backpressure | `LS_THROUGHPUT_QUEUE_BP` | Count | Indicator of pipeline congestion caused by slow processing or outputs. |
| Queue Push Duration | `LS_EVENTS_QUEUE` | Milliseconds | Time taken to enqueue events into the internal Logstash Service queue. |

## Resources {#resources}

Category identifier: `Logstash Service_Resources`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `LS_OS_FD` | Count | Number of file descriptors currently opened by the Logstash Service process. |

## Threads {#threads}

Category identifier: `Logstash Service_Threads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Threads | `LS_JVM_THREADS` | Count | Total number of active threads in the Logstash Service JVM. |

## Throughput {#throughput}

Category identifier: `Logstash Service_Throughput`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Input Throughput | `LS_THROUGHPUT_IN` | Count | Rate at which events are ingested by input plugins. |
| Filter Throughput | `LS_THROUGHPUT_FILTERED` | Count | Rate at which events are processed by filter plugins. |
| Output Throughput | `LS_THROUGHPUT_OUT` | Count | Rate at which events are delivered to output destinations. |
| Worker Concurrency | `LS_THROUGHPUT_CONCURRENCY` | Count | Number of pipeline worker threads actively processing events. |

## Uptime {#uptime}

Category identifier: `Logstash Service_Uptime`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Logstash Service Uptime | `LS_UPTIME_MS` | Milliseconds | Total time the Logstash Service process has been running since the last start or restart. |
