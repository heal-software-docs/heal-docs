---
title: "Elasticsearch Cluster KPI reference"
description: "KPI names, identifiers, units and descriptions for ElasticSearchCluster in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.131Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f4ebaf82-f9c1-4666-9a00-24caa9213e81"
---

Component key: `ElasticSearchCluster`. Inventory type: Database Server.

See also: [Elasticsearch — Prerequisites](prereq-db-elasticsearch.md).

## Elastic Search Availability Cluster {#elastic-search-availability-cluster}

Category identifier: `Elastic_Search_Availability_Cluster`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ElasticSearch ClusterStatus | `ElasticSearch_ClusterStatus` | Count | To determine cluster status from opensearch/elasticsearch cluster health. |

## Elastic Search Cluster {#elastic-search-cluster}

Category identifier: `Elastic_Search_Cluster`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ElasticSearch Node Count | `ElasticSearch_Node_Count` | Count | To determine node count from opensearch/elasticsearch cluster health. |
| ElasticSearch Data Node Count | `ElasticSearch_Data_Node_Count` | Count | To determine data node count from opensearch/elasticsearch cluster health. |
| ElasticSearch Active Primary Shards | `ElasticSearch_Active_Primary_Shards` | Count | To determine active primary shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Active Shards | `ElasticSearch_Active_Shards` | Count | To determine active shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Relocating Shards | `ElasticSearch_Relocating_Shards` | Count | To determine relocating shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Initializing Shards | `ElasticSearch_Initializing_Shards` | Count | To determine Initializing shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Unassigned Shards | `ElasticSearch_Unassigned_Shards` | Count | To determine Unassigned shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Delayed Unassigned Shards | `ElasticSearch_Delayed_Unassigned_Shards` | Count | To determine Delayed Unassigned shards from opensearch/elasticsearch cluster health. |
| ElasticSearch Pending Tasks | `ElasticSearch_Pending_Tasks` | Count | To determine Pending Tasks from opensearch/elasticsearch cluster health. |
| ElasticSearch In Flight Fetch | `ElasticSearch_In_Flight_Fetch` | Count | To determine Inflight fetch from opensearch/elasticsearch cluster health. |
| ElasticSearch Task Max Queue Wait | `ElasticSearch_Task_Max_Queue_Wait` | Count | To determine Task Max Queue Wait from opensearch/elasticsearch cluster health. |
| ElasticSearch Active Shard Percentage | `ElasticSearch_Active_Shard_Percentage` | Percentage | To determine Active shard Percentage from opensearch/elasticsearch cluster health. |

## Elastic Search Index Size {#elastic-search-index-size}

Category identifier: `Elastic_Search_Index_Size`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ElasticSearch Index Size | `ElasticSearch_Index_Size` | Count | To determine number of indexes present in OpenSearch or ElasticSearch cluster. |
