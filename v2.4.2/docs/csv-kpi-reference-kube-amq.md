---
title: "Kube AMQ KPI reference"
description: "KPI names, identifiers, units and descriptions for Kube_AMQ in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.727Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64efe63e-703f-4c44-b68d-3a25bde00bfa"
---

Component key: `Kube_AMQ`. Inventory type: Message Queue.

The source groups database and cache readings under this component key. Confirm the mapping for your deployment before using these metrics.

## Additional {#additional}

Category identifier: `KUBE_Additional`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Changes Since Last Save | `Kube_redis_redis_rdb_changes_since_last_save` | Count | Number of dataset changes since last RDB snapshot. |
| Redis AOF Rewrites Total | `Kube_redis_redis_aof_rewrites` | Count | Total number of AOF rewrite operations since Redis started. |
| Redis AOF Rewrite Status | `Kube_redis_redis_aof_rewrite_in_progress` | Count | AOF rewrite in progress? 1 = yes, 0 = no. |
| Redis Lazy Freed Objects | `Kube_redis_redis_lazyfreed_objects` | Count | Objects freed by lazyfree mechanism. High rate = memory cleanup. |

## Connections {#connections}

Category identifier: `KUBE_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Connected Clients | `Kube_redis_redis_connected_clients` | Count | Number of client connections currently connected to Redis. |
| Redis Blocked Clients | `Kube_redis_redis_blocked_clients` | Count | Number of clients blocked due to slow operations (e.g., BLPOP/BRPOP). |
| BDB Active Connections | `Kube_redis_bdb_conns` | Count | Current active connections to the Berkeley DB. |
| Listener Total Connections | `Kube_redis_listener_conns_total` | Count | Total number of connections handled by the listener (cumulative). |
| Redis New Connections/sec | `Kube_redis_rate_redis_total_connections_received_1m` | Count | Rate of new Redis connections per second (1m avg). |

## Consumer {#consumer}

Category identifier: `Kube_AMQ_Consumer`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queues Without Consumers | `KUBE_AMQ_ARTEMIS_CONSUMER_COUNT` | Count | Unconsumed Messages (messages with no active consumers) and ignoring(queue) |
| Active Consumer Count | `KUBE_AMQ_ARTEMIS_CONSUMER_COUNT_AMQ_BROKER` | Count | Consumer Count per Queue |

## Disk {#disk}

Category identifier: `Kube_AMQ_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk Store Utilization | `KUBE_AMQ_ARTEMIS_DISK_STORE_USAGE` | Bytes | Disk Store Usage |

## Keys {#keys}

Category identifier: `KUBE_Keys`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Evicted Keys/sec | `Kube_redis_rate_redis_evicted_keys_1m` | Count | Number of keys evicted per second due to memory pressure (1m avg). |
| BDB Evicted Objects/sec | `Kube_redis_rate_bdb_evicted_objects_1m` | Count | Number of BDB objects evicted per second (1m avg). |
| Redis Expired Keys/sec | `Kube_redis_rate_redis_expired_keys_1m` | Count | Number of keys expired (TTL reached) per second in Redis. |
| BDB Expired Objects/sec | `Kube_redis_rate_bdb_expired_objects_1m` | Count | Number of objects expired (TTL reached) per second in BDB. |

## Keyspace {#keyspace}

Category identifier: `KUBE_Keyspace`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Keyspace Hits/sec | `Kube_redis_rate_redis_keyspace_read_hits_1m` | Count | Successful key lookups per second in Redis (avg over 1m). |
| Redis Keyspace Misses/sec | `Kube_redis_rate_redis_keyspace_read_misses_1m` | Count | Failed key lookups per second in Redis (key not found). |
| BDB Read Hits/sec | `Kube_redis_rate_bdb_read_hits_1m` | Count | Successful object fetches per second in BDB. |
| BDB Read Misses/sec | `Kube_redis_rate_bdb_read_misses_1m` | Count | Failed object fetches per second in BDB. |
| BDB Total Keys | `Kube_redis_bdb_no_of_keys` | Count | Current total number of keys/objects stored in BDB. |

## Memory {#memory}

Category identifier: `KUBE_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Used Memory | `Kube_redis_redis_used_memory` | Bytes | Total memory allocated by Redis. |
| Redis Memory RSS | `Kube_redis_redis_used_memory_rss` | Bytes | Resident Set Size — memory actually used by Redis OS. |
| Redis Peak Memory Usage | `Kube_redis_redis_used_memory_peak` | Bytes | Peak memory consumed by Redis since start. |
| BDB Used Memory | `Kube_redis_bdb_used_memory` | Bytes | Memory currently used by the Berkeley DB backend. |
| Redis Memory Fragmentation Ratio | `Kube_redis_redis_mem_fragmentation_ratio` | Ratio | Ratio of used\_memory\_rss vs used\_memory. |
| Redis Max Memory Limit | `Kube_redis_redis_maxmemory` | Bytes | Maximum memory Redis can use (maxmemory). |

## Messages {#messages}

Category identifier: `Kube_AMQ_Messages`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| QueueDepth | `KUBE_AMQ_ARTEMIS_MESSAGE_COUNT` | Count | Queue Depth (total messages in queue) |
| Queues with Pending Messages | `KUBE_AMQ_ARTEMIS_PENDING_MESSAGE_COUNT` | Count | Unconsumed Messages (messages with no active consumers) |
| Messages Produced vs Consumed | `KUBE_AMQ_ARTEMIS_MESSAGES_ACKNOWLEDGED` | Count | Messages Produced vs Consumed (difference = backlog) |
| Messages Produced vs Consumed - Routed | `KUBE_AMQ_ARTEMIS_MESSAGE_COUNT_PRODUCED_VS_CONSUMED_ROUTED` | Count | Messages Produced vs Consumed (difference = backlog) - routed |
| Queue Backlog (Produced – Consumed) | `KUBE_AMQ_ARTEMIS_MESSAGES_PROCESSED_CONSUMED` | Count | Current Backlog per Queue (produced - consumed) |
| Dead Letter Queue Depth (DLQ) | `KUBE_AMQ_ARTEMIS_MESSAGE_COUNT_DLQ` | Count | Dead Letter Queue (DLQ) Monitoring |
| Unrouted Message Rate | `KUBE_AMQ_ARTEMIS_UNROUTED_MESSAGE_COUNT` | Count | Message Routing Issues - unrouted |
| Routed Message Rate | `KUBE_AMQ_ARTEMIS_ROUTED_MESSAGE_COUNT` | Count | Message Routing Issues -routed |
| Expired Messages | `KUBE_AMQ_ARTEMIS_MESSAGES_EXPIRED` | Count | Expired Messages |

## Network {#network}

Category identifier: `Kube_AMQ_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Broker Connection Count | `KUBE_AMQ_ARTEMIS_CONNECTION_COUNT` | Count | Broker Connections |

## Network {#network-2}

Category identifier: `KUBE_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Overall Avg Latency | `Kube_redis_bdb_avg_latency` | Milliseconds | Average of the bdb\_avg\_latency metric across all series → mean DB latency. |
| DB Peak Latency | `Kube_redis_max_bdb_avg_latency_max` | Milliseconds | Maximum recorded DB latency across series → worst peak latency. |
| DB Read Avg Latency | `Kube_redis_bdb_avg_read_latency` | Milliseconds | Average latency of DB read operations. |
| DB Read Peak Latency | `Kube_redis_max_bdb_avg_read_latency_max` | Milliseconds | Maximum DB read latency → detects slowest read spikes. |
| DB Write Avg Latency | `Kube_redis_bdb_avg_write_latency` | Milliseconds | Average latency of DB write operations. |
| DB Write Peak Latency | `Kube_redis_max_bdb_avg_write_latency_max` | Milliseconds | Maximum DB write latency → worst write spikes. |
| Listener Accumulated Latency | `Kube_redis_max_listener_acc_latency_total` | Milliseconds | Total listener latency accumulated across series. |
| Listener Peak Accumulated Latency | `Kube_redis_max_listener_acc_latency_max_total` | Milliseconds | Maximum listener accumulated latency observed. |
| Redis Commands/sec | `Kube_redis_rate_redis_total_commands_processed_1m` | Count | Commands processed per second over last 1 min. |
| Redis Instant Ops/sec | `Kube_redis_redis_instantaneous_ops_per_sec` | Count | Instantaneous rate of processed commands. |
| Redis Net Input Rate \_B/s | `Kube_redis_rate_redis_total_net_input_bytes_1m` | Bytes | Average network input traffic rate in bytes/sec (1m avg). |
| Redis Net Output Rate \_B/s | `Kube_redis_rate_redis_total_net_output_bytes_1m` | Bytes | Average network output traffic rate in bytes/sec (1m avg). |
| Redis Instant Net Input \_KB/s | `Kube_redis_redis_instantaneous_input_kbps` | Kilobytes | Instantaneous network input traffic rate. |
| Redis Instant Net Output \_KB/s | `Kube_redis_redis_instantaneous_output_kbps` | Kilobytes | Instantaneous network output traffic rate. |

## Slow {#slow}

Category identifier: `KUBE_Slow`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Slowlog Length | `Kube_redis_redis_slowlog_length` | Count | Current number of entries in Redis slowlog. |
| Redis Slow Queries \_5m | `Kube_redis_increase_redis_slowlog_last_id_5m` | Count | Number of new slowlog entries in last 5m (slow queries). |
| Redis Slow Query Duration/sec | `Kube_redis_rate_redis_slowlog_duration_seconds_1m` | Seconds | Per-second total execution time of slow queries over last 1m (in seconds). |
