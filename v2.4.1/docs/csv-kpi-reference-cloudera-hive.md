---
title: "Cloudera Hive KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera Hive in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.888Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7dd4d304-df01-421b-8975-134068e44fb5"
---

Component key: `Cloudera Hive`. Inventory type: Services.

## Hive MetaStore {#hive-metastore}

Category identifier: `CC_Hive_MetaStore`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hive Heap Used | `HIVE_HMS_HIVE_MEMORY_HEAP_USED` | Bytes | JVM heap memory currently in use by the Hive role |
| Hive Heap Committed | `HIVE_HMS_HIVE_MEMORY_HEAP_COMMITTED` | Bytes | JVM heap memory committed for the Hive role |
| Hive Heap Max | `HIVE_HMS_HIVE_MEMORY_HEAP_MAX` | Bytes | Maximum JVM heap memory available to the Hive role |
| Hive Total Memory Used | `HIVE_HMS_HIVE_MEMORY_TOTAL_USED` | Bytes | Total JVM memory (heap + non-heap) in use by the Hive role |
| Hive Non-Heap Used | `HIVE_HMS_HIVE_MEMORY_NON_HEAP_USED` | Bytes | Non-heap JVM memory in use by the Hive role |
| HMS Open Connections | `HIVE_HIVEMETASTORE_HIVE_OPEN_CONNECTIONS` | Count | Number of client connections currently open on this HiveMetastore instance |
| HMS Open Transactions | `HIVE_HIVEMETASTORE_HIVE_NUM_OPEN_TRANSACTIONS` | Count | Number of ACID transactions currently open on this HiveMetastore instance |
| HMS Aborted Transactions | `HIVE_HIVEMETASTORE_HIVE_NUM_ABORTED_TRANSACTIONS` | Count | Number of ACID transactions currently in an aborted state |
| HMS Oldest Open Transaction Age | `HIVE_HIVEMETASTORE_HIVE_OLDEST_OPEN_NON_REPL_TXN_AGE_IN_SEC` | Seconds | Age (seconds) of the oldest currently-open non-replication transaction - flags stuck/long-running transactions |
| HMS Failed Compactions | `HIVE_HIVEMETASTORE_HIVE_COMPACTION_NUM_FAILED` | Count | Number of ACID table compactions that have failed |
| HMS Compactions In Progress | `HIVE_HIVEMETASTORE_HIVE_COMPACTION_NUM_WORKING` | Count | Number of ACID table compactions currently running |

## Hive Server {#hive-server}

Category identifier: `CC_Hive_Server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hive Heap Used | `HIVE_HS2_HIVE_MEMORY_HEAP_USED` | Bytes | JVM heap memory currently in use by the Hive role |
| Hive Heap Committed | `HIVE_HS2_HIVE_MEMORY_HEAP_COMMITTED` | Bytes | JVM heap memory committed for the Hive role |
| Hive Heap Max | `HIVE_HS2_HIVE_MEMORY_HEAP_MAX` | Bytes | Maximum JVM heap memory available to the Hive role |
| Hive Total Memory Used | `HIVE_HS2_HIVE_MEMORY_TOTAL_USED` | Bytes | Total JVM memory (heap + non-heap) in use by the Hive role |
| Hive Non-Heap Used | `HIVE_HS2_HIVE_MEMORY_NON_HEAP_USED` | Bytes | Non-heap JVM memory in use by the Hive role |
| HS2 Open Connections | `HIVE_HIVESERVER2_HIVE_ON_TEZ_OPEN_CONNECTIONS` | Count | Number of client connections currently open on this HiveServer2 instance |
| HS2 Open Operations | `HIVE_HIVESERVER2_HIVE_ON_TEZ_OPEN_OPERATIONS` | Count | Number of query/operation handles currently open on this HiveServer2 instance |
| HS2 Completed Operations Rate | `HIVE_HIVESERVER2_HIVE_ON_TEZ_COMPLETED_OPERATION_FINISHED_RATE` | Per Sec | Rate of operations completing successfully on this HiveServer2 instance |
| HS2 Failed Operations Rate | `HIVE_HIVESERVER2_HIVE_ON_TEZ_COMPLETED_OPERATION_ERROR_RATE` | Per Sec | Rate of operations completing with an error on this HiveServer2 instance |
| HS2 Canceled Operations Rate | `HIVE_HIVESERVER2_HIVE_ON_TEZ_COMPLETED_OPERATION_CANCELED_RATE` | Per Sec | Rate of operations canceled on this HiveServer2 instance |
| HS2 Operations Waiting to Compile | `HIVE_HIVESERVER2_HIVE_ON_TEZ_WAITING_COMPILE_OPS` | Count | Number of queries currently queued waiting for compilation on this HiveServer2 instance |
| HS2 Async Executor Pool Size | `HIVE_HIVESERVER2_HIVE_ON_TEZ_EXEC_ASYNC_POOL_SIZE` | Count | Number of threads in the async execution thread pool on this HiveServer2 instance |
| HS2 Async Executor Queue Size | `HIVE_HIVESERVER2_HIVE_ON_TEZ_EXEC_ASYNC_QUEUE_SIZE` | Count | Number of tasks queued (backlog) for the async execution pool on this HiveServer2 instance |
| HS2 JVM Heap Used | `HIVE_HIVESERVER2_HIVE_ON_TEZ_MEMORY_HEAP_USED` | Bytes | JVM heap memory currently in use by this HiveServer2 instance |
| HS2 JVM Heap Max | `HIVE_HIVESERVER2_HIVE_ON_TEZ_MEMORY_HEAP_MAX` | Bytes | Maximum JVM heap memory available to this HiveServer2 instance |
| HS2 Thread Count | `HIVE_HIVESERVER2_HIVE_ON_TEZ_THREADS_THREAD_COUNT` | Count | Total number of JVM threads currently running on this HiveServer2 instance |
| HS2 Deadlocked Threads | `HIVE_HIVESERVER2_HIVE_ON_TEZ_THREADS_DEADLOCKED_THREAD_COUNT` | Count | Number of JVM threads currently deadlocked on this HiveServer2 instance |
| HS2 JVM Pause Time | `HIVE_HIVESERVER2_HIVE_ON_TEZ_JVM_PAUSE_TIME_RATE` | Per Sec | Rate of time spent in JVM pauses (e.g. GC) on this HiveServer2 instance |
| Open File Descriptors | `HIVE_HIVESERVER2_FD_OPEN` | Count | Number of file descriptors currently open by this roles process |
