---
title: "Kafka Raft KPI reference"
description: "KPI names, identifiers, units and descriptions for Kafka Raft in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.648Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6d482110-74e0-41a8-a248-c49ff1cb5092"
---

Component key: `Kafka Raft`. Inventory type: Message Broker.

## Raft {#raft}

Category identifier: `kafka_Raft`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Leader | `kafka_raft-metrics##@@##current-leader` | Count | Broker ID of the current Raft leader. |
| Current Epoch | `kafka_raft-metrics##@@##current-epoch` | Count | Current Raft leader epoch. |
| Current State | `kafka_raft-metrics##@@##current-state` | Text | Current node state. |
| Average Commit Latency | `kafka_raft-metrics##@@##commit-latency-avg` | Milliseconds | Average commit latency. |
| Max Commit Latency | `kafka_raft-metrics##@@##commit-latency-max` | Milliseconds | Maximum commit latency. |
| Append Records Rate | `kafka_raft-metrics##@@##append-records-rate` | Count | Rate of records appended to the Raft log. |
| Fetch Records Rate | `kafka_raft-metrics##@@##fetch-records-rate` | Count | Rate of records fetched from the Raft log. |
| Poll Idle Ratio Avg | `kafka_raft-metrics##@@##poll-idle-ratio-avg` | Count | Average idle ratio of the Raft poll loop. |
| Unknown Voter Connections | `kafka_raft-metrics##@@##number-unknown-voter-connections` | Count | Number of unknown voter connections. |
| High Watermark | `kafka_raft-metrics##@@##high-watermark` | Count | Current committed log offset. |
| Log End Offset | `kafka_raft-metrics##@@##log-end-offset` | Count | End offset of the Raft log. |
