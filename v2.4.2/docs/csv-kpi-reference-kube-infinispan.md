---
title: "Kube Infinispan KPI reference"
description: "KPI names, identifiers, units and descriptions for kube_Infinispan in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.658Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "76908acd-3ac6-41ae-b9f2-4db736176dc6"
---

Component key: `kube_Infinispan`. Inventory type: Cache Manager.

## Cache Performance {#cache-performance}

Category identifier: `kube_Infinispan_CP`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average read time | `KUBE_INFINISPAN_AVERAGE_READ_TIME` | Milliseconds | Average read operation time in Infinispan |
| Average write time | `KUBE_INFINISPAN_AVERAGE_WRITE_TIME` | Milliseconds | Average write operation time in Infinispan |
| Average remove time | `KUBE_INFINISPAN_AVERAGE_REMOVE_TIME` | Milliseconds | Average remove operation time in Infinispan |
| Read write ratio | `KUBE_INFINISPAN_READ_WRITE_RATIO` | Ratio | Ratio of read to write operations in Infinispan |
| Entries in memory | `KUBE_INFINISPAN_ENTRIES_IN_MEMORY` | Count | Number of entries currently stored in memory in Infinispan |

## Lock {#lock}

Category identifier: `kube_Infinispan_Lock`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number of available locks per cache | `KUBE_INFINISPAN_NUMBER_OF_AVAILABLE_LOCKS_PER_CACHE` | Count | Number of available locks per cache in Infinispan |
| Number of held locks per cache | `KUBE_INFINISPAN_NUMBER_OF_HELD_LOCKS_PER_CACHE` | Count | Number of locks currently held per cache in Infinispan |

## Node Health {#node-health}

Category identifier: `kube_Infinispan_NH`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total bytes received per node | `KUBE_INFINISPAN_TOTAL_BYTES_RECEIVED_PER_NODE` | Bytes | Total bytes of data received per Infinispan node |
| Number of compactions in xmit tables | `KUBE_INFINISPAN_NUMBER_OF_COMPACTIONS_IN_XMIT_TABLES` | Count | Number of compaction operations performed in Infinispan xmit tables |
| Deliverable messages in receive windows | `KUBE_INFINISPAN_DELIVERABLE_MESSAGES_IN_RECEIVE_WINDOWS` | Count | Messages available for delivery in Infinispan receive windows |
| Thread pool size | `KUBE_INFINISPAN_THREAD_POOL_SIZE` | Count | Current thread pool size in Infinispan |

## Replication Status {#replication-status}

Category identifier: `kube_Infinispan_RS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Replication success ratio | `KUBE_INFINISPAN_REPLICATION_SUCCESSRATIO` | Ratio | Ratio of successful replication operations in Infinispan |
| Replication failures | `KUBE_INFINISPAN_REPLICATION_FAILURES` | Count | Number of replication failures in Infinispan |

## State Transfer Health {#state-transfer-health}

Category identifier: `kube_Infinispan_STH`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Inflight segment transfers | `KUBE_INFINISPAN_INFLIGHT_SEGMENT_TRANSFERS` | Count | Number of ongoing inflight segment transfers in Infinispan |
| Inflight transactional segment transfers | `KUBE_INFINISPAN_INFLIGHT_TRANSACTIONAL_SEGMENT_TRANSFERS` | Count | Number of ongoing inflight transactional segment transfers in Infinispan |

## Thread Availability {#thread-availability}

Category identifier: `kube_Infinispan_TA`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Available processors | `KUBE_INFINISPAN_AVAILABLE_PROCESSORS` | Count | Available processors allocated to Infinispan |
| Current thread pool size per node | `KUBE_INFINISPAN_CURRENT_THREAD_POOL_SIZE_PER_NODE` | Count | Thread pool size allocated per Infinispan node |
