---
title: "Coherence KPI reference"
description: "KPI names, identifiers, units and descriptions for Coherence in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.718Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "943349e0-1fef-49be-b77b-2615bca1e668"
---

Component key: `Coherence`. Inventory type: Cache Manager.

## Cache {#cache}

Category identifier: `Coherence_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Insert Count | `coh.cache.insert.count` | Count | Entries inserted into cache |
| Cache Size | `coh.cache.size` | Count | Total entries in cache |
| Total Puts | `coh.cache.total.puts` | Count | Total put operations |
| Total Gets | `coh.cache.total.gets` | Count | Total get operations |
| Remove Count | `coh.cache.remove.count` | Count | Number of remove operations |
| Eviction Count | `coh.cache.eviction.count` | Count | Number of evicted entries |
| Cache Hits | `coh.cache.hits` | Count | Number of cache hits |
| Cache Misses | `coh.cache.misses` | Count | Number of cache misses |
| Locks Pending | `coh.cache.locks.pending` | Count | Number of pending locks |

## JVM {#jvm}

Category identifier: `Coherence_JVM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Max Memory | `coh.node.memory.max.mb` | Megabytes | Maximum heap memory per node |
| Available Memory | `coh.node.memory.available.mb` | Megabytes | Available heap memory |

## Network {#network}

Category identifier: `Coherence_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Packets Sent | `coh.node.packets.sent` | Count | Total packets sent |
| Packets Received | `coh.node.packets.received` | Count | Total packets received |
| Packets Resent | `coh.node.packets.resent` | Count | Total packets resent |
| Publisher Success Rate | `coh.node.publisher.success.rate` | Ratio | Packet publish success ratio |
| Packet Delivery Efficiency | `coh.node.packet.delivery.efficiency` | Ratio | Packet delivery efficiency ratio |
| TCP Ring Failures | `coh.node.tcp.ring.failures` | Count | TCP communication failures |
