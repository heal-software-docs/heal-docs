---
title: "Cloudera HDFS KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera HDFS in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.678Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c41a814f-ef8b-43c7-9343-46f0c0b3a8ce"
---

Component key: `Cloudera HDFS`. Inventory type: Services.

## Data Node {#data-node}

Category identifier: `CC_Data_Node`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DFS Capacity Used | `HDFS_DN_DFS_CAPACITY_USED` | Bytes | HDFS storage capacity used on this DataNode |
| Read Bytes Rate | `HDFS_DN_READ_BYTES_RATE` | Bytes Per Second | Rate of bytes read from disk on this DataNode |
| Write Bytes Rate | `HDFS_DN_WRITE_BYTES_RATE` | Bytes Per Second | Rate of bytes written to disk on this DataNode |
| Volume Failures | `HDFS_DN_VOLUME_FAILURES` | Count | Number of failed storage volumes/disks on this DataNode |
| JVM Heap Used | `HDFS_DN_JVM_HEAP_USED_MB` | Megabytes | JVM heap memory currently in use |
| DataNode HDFS Used | `HDFS_DATANODE_DFS_CAPACITY_USED` | Bytes | HDFS storage capacity currently in use. (KPI group: DataNode Capacity recommendation: Recommended) |
| DataNode Non-HDFS Used | `HDFS_DATANODE_DFS_CAPACITY_USED_NON_HDFS` | Bytes | Disk capacity used by non-HDFS data on this roles storage volumes. (KPI group: DataNode Capacity recommendation: Recommended) |
| DataNode Bytes Read Rate | `HDFS_DATANODE_BYTES_READ_RATE` | BytesPerSec | Rate of bytes read from disk by this DataNode. (KPI group: I/O Performance recommendation: Recommended) |
| DataNode Bytes Written Rate | `HDFS_DATANODE_BYTES_WRITTEN_RATE` | BytesPerSec | Rate of bytes written to disk by this DataNode. (KPI group: I/O Performance recommendation: Recommended) |
| DataNode-NameNode Good Connections | `HDFS_DATANODE_DATANODE_NAMENODE_CONNECTIONS_GOOD` | Count | Number of healthy connections from this DataNode to the NameNode. (KPI group: Connectivity recommendation: Recommended) |
| Blocks Removed Rate | `HDFS_DATANODE_BLOCKS_REMOVED_RATE` | Per Sec | Rate of HDFS blocks removed/deleted on this DataNode. (KPI group: Block Operations recommendation: Optional) |
| Failed Blocks to Uncache Rate | `HDFS_DATANODE_NUM_BLOCKS_FAILED_TO_UNCACHE_RATE` | Per Sec | Rate of blocks that failed to be uncached on this DataNode. (KPI group: Cache/Block Health recommendation: Optional) |

## Journal Node {#journal-node}

Category identifier: `CC_Journal_Node`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| JournalNode Lag Time | `HDFS_JOURNALNODE_LAG_TIME_MILLIS` | Milliseconds | Replication lag time (ms) reported by this JournalNode. (KPI group: Journal Health recommendation: Recommended) |
| JournalNode Transaction Lag | `HDFS_JOURNALNODE_CURRENT_LAG_TXNS_JOURNALNODE` | Count | Number of transactions this JournalNode is currently lagging behind the NameNode. (KPI group: Journal Health recommendation: Recommended) |
| Journal Sync 95th Percentile Latency | `HDFS_JOURNALNODE_SYNCS60S95TH_PERCENTILE_LATENCY_MICROS` | Microseconds | 95th percentile latency of edit-log syncs on this JournalNode over the last 60 seconds. (KPI group: Journal Performance recommendation: Recommended) |

## Name Node {#name-node}

Category identifier: `CC_Name_Node`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Missing Blocks | `HDFS_NN_MISSING_BLOCKS` | Count | Number of HDFS blocks reported missing (no replica available) |
| Under-Replicated Blocks | `HDFS_NN_UNDER_REPLICATED_BLOCKS` | Count | Number of HDFS blocks with fewer replicas than configured |
| HDFS Total Capacity | `HDFS_NAMENODE_DFS_CAPACITY` | Bytes | Total raw HDFS storage capacity configured for the cluster. (KPI group: HDFS Capacity recommendation: Recommended) |
| HDFS Capacity Used | `HDFS_NAMENODE_DFS_CAPACITY_USED` | Bytes | HDFS storage capacity currently in use. (KPI group: HDFS Capacity recommendation: Recommended) |
| HDFS Capacity Free | `HDFS_NAMENODE_DFS_CAPACITY_FREE` | Bytes | HDFS storage capacity currently free/available. (KPI group: HDFS Capacity recommendation: Recommended) |
| HDFS Capacity Used % | `HDFS_NAMENODE_PERCENT_USED` | Percentage | Percentage of total HDFS capacity currently in use. (KPI group: HDFS Capacity recommendation: Recommended) |
| Live DataNodes | `HDFS_NAMENODE_LIVE_DATANODES` | Count | Number of DataNodes currently reporting as live/healthy to the NameNode. (KPI group: DataNode Availability recommendation: Recommended) |
| Dead DataNodes | `HDFS_NAMENODE_DEAD_DATANODES` | Count | Number of DataNodes currently marked dead (unreachable) by the NameNode. (KPI group: DataNode Availability recommendation: Recommended) |
| Stale DataNodes | `HDFS_NAMENODE_STALE_DATANODES` | Count | Number of DataNodes marked stale (heartbeat overdue) by the NameNode. (KPI group: DataNode Availability recommendation: Recommended) |
| Under-replicated Blocks | `HDFS_NAMENODE_UNDER_REPLICATED_BLOCKS` | Count | Number of HDFS blocks with fewer replicas than configured. (KPI group: Block Health recommendation: Recommended) |
| Missing Blocks | `HDFS_NAMENODE_MISSING_BLOCKS` | Count | Number of HDFS blocks reported missing (no replica available). (KPI group: Block Health recommendation: Critical) |
| Corrupt Replica Blocks | `HDFS_NAMENODE_BLOCKS_WITH_CORRUPT_REPLICAS` | Count | Number of HDFS blocks with at least one corrupt replica. (KPI group: Block Health recommendation: Critical) |
| Pending Replication Blocks | `HDFS_NAMENODE_PENDING_REPLICATION_BLOCKS` | Count | Number of HDFS blocks currently waiting to be replicated. (KPI group: Block Health recommendation: Recommended) |
| HDFS Safe Mode | `HDFS_NAMENODE_HDFS_SAFE_MODE` | Status | Whether the NameNode is currently in HDFS Safe Mode (read-only, no writes/replication). (KPI group: Availability recommendation: Critical) |
