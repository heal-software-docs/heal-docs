---
title: "Elasticsearch"
description: "Elasticsearch support and REST-API-based metric collection in HEAL."
reading_time: 2
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.194Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2327cbb5-04e3-49e1-b844-32f1a40b65cc"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | ElasticSearch | 7.x |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Elasticsearch monitoring is done by triggering Elasticsearch’s REST APIs from HEAL’s component agent. The agent pushes the generated metrics to HEAL’s ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| ElasticSearch | Documents Indexed | ElasticSearch\_DocsIndexed | 'Elasticsearch Document count of the entire cluster, or individual indices' | Count |
| ElasticSearch | Shard Size | ElasticSearch\_ShardSize | Elasticsearch Total size of all shards assigned to the node. | Megabytes |
| ElasticSearch | Successful Indexing Operations | ElasticSearch\_IndexSuccessOps | Elasticsearch Total number of indexing operations. | Count |
| ElasticSearch | Indexing Time | ElasticSearch\_IndexingTime | Elasticsearch Total time in milliseconds spent performing indexing operations. | Milliseconds |
| ElasticSearch | Failed Indexing Operations | ElasticSearch\_IndexFailedOps | Elasticsearch Number of failed indexing operations. | Count |
| ElasticSearch | Total GET Operations | ElasticSearch\_TotalGETOperations | Elasticsearch Total number of get operations. | Count |
| ElasticSearch | Total Search Operations | ElasticSearch\_TotalSearchOperations | Elasticsearch Total number of query operations. | Count |
| ElasticSearch | OS CPU Percentage | ElasticSearch\_OSCpuPerc | Elasticsearch Recent system CPU usage as percent | Percentage |
| ElasticSearch | OS 1 min Load Avg | ElasticSearch\_OS1mLoadAvg | Elasticsearch Most recent load average | Count |
| ElasticSearch | OS Memory Used Percentage | ElasticSearch\_OSMemUsedPerc | Elasticsearch Used total memory percentage | Percentage |
| ElasticSearch | JVM Heap Used Percentage | ElasticSearch\_JVMHeapUsedPerc | Percentage of the Java Virtual Machines heap memory that is currently being used. | Percentage |
| ElasticSearch | JVM Heap Used Bytes | ElasticSearch\_JVMHeapUsedBytes | Elasticsearch Memory, in bytes, currently in use by the heap., in bytes, currently in use by the heap. | Bytes |
| ElasticSearch | Thread Count | ElasticSearch\_ThreadCount | Elasticsearch Number of active threads in use by JVM. | Count |
| ElasticSearch | Disk Space Available | ElasticSearch\_FreeDiskSpace | The amount of disk space available for use. | Megabytes |
| ElasticSearch | ElasticSearch ISM Min Index Age | ElasticSearch\_ISM\_Min\_Index\_Age | To determine Changes in Min Index Age of ISM Policy from OpenSearch or ElasticSearch. | Text |
| ElasticSearch | ElasticSearch ISM Schema Version | ElasticSearch\_ISM\_Schema\_Version | To determine Changes in Schema Version of ISM Policy from OpenSearch or ElasticSearch. | Text |
| ElasticSearch | ElasticSearch ISM Index Patterns | ElasticSearch\_ISM\_Index\_Patterns | To determine Changes in Index Pattern of ISM Policy from OpenSearch or ElasticSearch. | Text |
| ElasticSearch | Indexing rate | INDEXING\_RATE | To monitor Indexing Rate of Opensearch | Count |
| ElasticSearch | Indexing latency | INDEXING\_LATENCY | To get Indexing latency values | Count |
| ElasticSearch | Search rate values | SEARCH\_RATE | To get search latency rate values | Count |
| ElasticSearch | Search latency values | SEARCH\_LATENCY | To get search rate values | Count |
| ElasticSearch | Statistics about the JVM young garbage collectors for the node. | GC\_YOUNG\_COLLECTION\_COUNT | The number of garbage collectors that collect young generation objects. | Count |
| ElasticSearch | Statistics about the JVM old garbage collectors for the node. | GC\_OLD\_COLLECTION\_COUNT | The number of garbage collectors that collect old generation objects. | Count |
| ElasticSearch | Garbage Collectors Young Collection Latency | GC\_YOUNG\_COLLECTION\_LATENCY | To get gc young collection latency | Count |
| ElasticSearch | Garbage Collectors Old Collection Latency | GC\_OLD\_COLLECTION\_LATENCY | To get old collection latency | Count |
| ElasticSearch | ElasticSearch Write Rejected Count | ELASTICSEARCH\_WRITE\_REJECTED\_COUNT | To Get ElasticSearch Write Rejected Count | Count |
| ElasticSearch | ElasticSearch Write Pool Size | ELASTICSEARCH\_WRITE\_POOL\_SIZE | To Get ElasticSearch Write Pool Size | Count |
| ElasticSearch | ElasticSearch Write Queue Size | ELASTICSEARCH\_WRITE\_QUEUE\_SIZE | To Get ElasticSearch Write Queue Size | Count |
| ElasticSearch | ElasticSearch Get Rejected Count | ELASTICSEARCH\_GET\_REJECTED\_COUNT | To Get ElasticSearch Get Rejected Count | Count |
| ElasticSearch | ElasticSearch Get Pool Size | ELASTICSEARCH\_GET\_POOL\_SIZE | To Get ElasticSearch Get Pool Size | Count |
| ElasticSearch | ElasticSearch Get Queue Size | ELASTICSEARCH\_GET\_QUEUE\_SIZE | To Get ElasticSearch Get Queue Size | Count |
| ElasticSearch | ElasticSearch Search Rejected Count | ELASTICSEARCH\_SEARCH\_REJECTED\_COUNT | To Get ElasticSearch Search Rejected Count | Count |
| ElasticSearch | ElasticSearch Search Pool Size | ELASTICSEARCH\_SEARCH\_POOL\_SIZE | To Get ElasticSearch SearchPool Size | Count |
| ElasticSearch | ElasticSearch Search Queue Size | ELASTICSEARCH\_SEARCH\_QUEUE\_SIZE | To Get ElasticSearch Search Queue Size | Count |
| ElasticSearch | Replication Status of Opnsearch | REPLICATION\_STATUS | To find the Replication Status of OpenSearch | Count |
| ElasticSearch | Parent Breakers | OS\_PARENT\_BREAKERS | The parent circuit breaker monitors the total JVM heap usage for all breakers combined. | Count |
| ElasticSearch | Request Breakers | OS\_REQUEST\_BREAKERS | Protects against queries or aggregations that require too much memory. | Count |
| ElasticSearch | Fielddata Breakers | OS\_FIELDDATA\_BREAKERS | This breaker protects heap from fielddata(Sorting, Aggregations, Scripts and Text fields without doc\_values) loads. | Count |
| ElasticSearch | InFlightRequests Breakers | OS\_INFLIGHTREQUESTS\_BREAKERS | Tracks memory usage of incoming HTTP / transport requests that are currently being processed. | Count |
| ElasticSearch | Current Count | OS\_HTTP\_CURRENT\_COUNT | currently open HTTP connections. | Count |
| ElasticSearch | Total Opened | OS\_HTTP\_TOTAL\_OPENED | Total HTTP connections opened since node start. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-elasticsearch.md)
-   [Control Center configuration](supporting-elasticsearch-component.md)
-   [Supported technology](supported-technologies-elasticsearch.md)
