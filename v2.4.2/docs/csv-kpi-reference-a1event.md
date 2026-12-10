---
title: "A1 Event KPI reference"
description: "KPI names, identifiers, units and descriptions for A1Event in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.004Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cecef5d5-45fc-4f01-b386-04a963910627"
---

Component key: `A1Event`. Inventory type: Application Server.

Related guide: [A1 Event Handler](heal-services-percona-introduction.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## Heal\_Health\_KPIs {#heal-health-kpis}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| A1Event jvm cpu usage | `JVM_CPU_USAGE_A1Event` | Count | The percentage of CPU used by the JVM running the A1 event component. |
| A1Event Total Live Threads | `TOTAL_LIVE_THREADS_A1Event` | Count | The total number of live threads in the A1 event component. |
| A1Event Total Started Threads | `TOTAL_STARTED_THREADS_A1Event` | Count | The total number of threads started in the A1 event component. |
| A1Event Total Peak Threads | `TOTAL_PEAK_THREADS_A1Event` | Count | The maximum number of threads that were active simultaneously in the A1 event component. |
| A1Event Total Daemon Threads | `TOTAL_DAEMON_THREADS_A1Event` | Count | The number of daemon threads running in the A1 event component. |
| A1Event jvm heap Size | `JVM_HEAPSIZE_A1Event` | Count | The size of the heap memory allocated to the JVM running the A1 event component. |
| A1Event Heap Memory Usage In MB | `HEAP_MEMORY_USAGE_IN_MB_A1Event` | Count | The amount of heap memory used by the A1 event component measured in megabytes. |
| A1Event Non Heap Memory Usage In MB | `NON_HEAP_MEMORY_USAGE_IN_MB_A1Event` | Count | The amount of non-heap memory used by the A1 event component measured in megabytes. |
