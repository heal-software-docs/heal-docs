---
title: "OpenSearch Important API Commands"
description: "Handy API commands for working with OpenSearch clusters."
reading_time: 6
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.818Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c6ca5a16-d073-4bf0-bf0e-107151e67289"
---

API: Application Programming Interfaces.

The API commands help users to interact with OpenSearch clusters. This interaction helps to perform different tasks quickly and easily.

To execute all the API commands mentioned below, can be copied and pasted in OpenSearch\_dashboard &gt; stack management &gt; Dev tools.

> **Note:** The following API commands provide the status in OpenSearch.

<div class="heal-table-scroll"><table><thead><tr><th style="width:33%">Action</th><th style="width:67%">Commands</th></tr></thead><tbody><tr><td>Get Indices for a date sorted on storage size</td><td><pre><code>GET
/_cat/indices/*2020.02.18?v&amp;h=health,status,index,id,p,r,dc,dd,ss,cr
eation.date.string&amp;s=ss:desc</code></pre></td></tr><tr><td>Get Indices for a date sorted on the document count</td><td><pre><code>GET
/_cat/indices/*2020.02.18?v&amp;h=health,status,index,id,p,r,dc,dd,ss,cr
eation.date.string&amp;s=dc:desc</code></pre></td></tr><tr><td>Get Node-wise Index allocation stats sorted on available disk on the node</td><td><pre><code>GET _cat/allocation?v&amp;s=disk.avail:desc
OR use the below to get custom formatted.
GET_cat/allocation?v&amp;h=node,ip,host,shards,disk.indices,disk.used,d
isk.avail,disk.total,disk.percent&amp;s=disk.percent:desc</code></pre></td></tr><tr><td>Simple basic get indices with headers</td><td><pre><code>GET _cat/indices?v</code></pre></td></tr><tr><td>Get indices sorted on storage size</td><td><pre><code>GET /_cat/indices?v&amp;h=i,ss&amp;s=ss:desc</code></pre></td></tr><tr><td>Get all Indices sorted on doc count</td><td><pre><code>GET
/_cat/indices/?v&amp;h=health,status,index,id,p,r,dc,dd,ss,creation.date.
string&amp;s=dc:desc</code></pre></td></tr><tr><td>Get Shards sorted on store size</td><td><pre><code>GET /_cat/shards/?v&amp;s=store:desc</code></pre></td></tr><tr><td>Get Shards sorted on max docs</td><td><pre><code>GET /_cat/shards/?v&amp;s=docs:desc</code></pre></td></tr><tr><td>Get Shards with a custom field list</td><td><pre><code>GET _cat/shards/?v&amp;h=node,ip,index,shard,prirep,state,
docs,store&amp;s=node:desc,index:desc</code></pre></td></tr><tr><td>Get un-assigned shards and Reason</td><td><pre><code>GET _cat/shards?v&amp;h=index,shard,prirep,state,unassigned.reason</code></pre></td></tr><tr><td>Explain the reason for unassigned shards</td><td><pre><code>GET _cluster/allocation/explain?pretty</code></pre></td></tr><tr><td>Retry allocation for unassigned shards/</td><td><pre><code>POST _cluster/reroute?retry_failed=true</code></pre></td></tr><tr><td>List all Nodes in cluster</td><td><pre><code>GET _cat/nodes?v&amp;s=name:desc</code></pre></td></tr><tr><td>Get stats</td><td><pre><code>GET _stats</code></pre></td></tr><tr><td>Get Node-wise Thread Pool Count/Size</td><td><pre><code>GET _nodes/thread_pool</code></pre></td></tr><tr><td>Get Thread Pool Stats based on rejections</td><td><pre><code>GET _cat/thread_pool?v&amp;s=rejected:desc</code></pre></td></tr><tr><td>GET Detailed Thread Pool Stats based on rejections</td><td><pre><code>GET_cat/thread_pool?v&amp;h=node_name,name,active,queue,rejected,
completed,core,largest,max,pool_size,queue_size,size&amp;s=rejected:de
sc</code></pre></td></tr><tr><td>Get Indexing Stats</td><td><pre><code>GET _stats?filter_path=indices.logscan*.total.indexing.
index_total</code></pre></td></tr><tr><td>Get Nodes in Cluster</td><td><pre><code>GET _cat/nodes?v&amp;s=name:desc</code></pre></td></tr><tr><td>GET Nodes in Cluster with Custom Field Order</td><td><pre><code>GET_cat/nodes?v&amp;h=name,ip,master,node.role,heap.percent,ram.pe
rcent,cpu,load_1m,load_5m,load_15m&amp;s=name:desc</code></pre></td></tr><tr><td>Get Node attributes</td><td><pre><code>GET _cat/nodeattrs?v</code></pre></td></tr><tr><td>Get Shards sorted on Index</td><td><pre><code>GET /_cat/shards/?v&amp;s=index:desc</code></pre></td></tr><tr><td>GET Cluster Health</td><td><pre><code>GET _cluster/health?pretty</code></pre></td></tr><tr><td>GET cluster state</td><td><pre><code>GET _cluster/state</code></pre></td></tr><tr><td>GET Cluster Node Hot Threads</td><td><pre><code>GET _cluster/nodes/hotthreads
OR
GET _cluster/nodes/hot_threads</code></pre></td></tr><tr><td>GET Cluster Stats</td><td><pre><code>GET _cluster/stats</code></pre></td></tr><tr><td>GET RECOVERY Status</td><td><pre><code>GET _cat/recovery?v</code></pre></td></tr><tr><td>GET Pending Tasks</td><td><pre><code>GET _cluster/pending_tasks</code></pre></td></tr><tr><td>GET List of running tasks</td><td><pre><code>GET _tasks</code></pre></td></tr><tr><td>Cancel all tasks with the action as search</td><td><pre><code>POST _tasks/_cancel?actions=*search</code></pre></td></tr><tr><td>Get details of all search tasks</td><td><pre><code>GET _tasks?actions=*search&amp;detailed</code></pre></td></tr><tr><td>Cancel a task based on the task ID</td><td><pre><code>POST _tasks/Lh0N-jeIT7G0n60-bAu-mg:762638/_cancel</code></pre></td></tr><tr><td>GET Cluster health for Index level</td><td><pre><code>GET _cluster/health?pretty&amp;level=indices</code></pre></td></tr><tr><td>GET Cluster health for the shard level</td><td><pre><code>GET _cluster/health?pretty&amp;level=shards</code></pre></td></tr><tr><td>The command below is equivalent to tail -f on Unix</td><td><pre><code>docker logs -f &lt;Container-Name/Id&gt;</code></pre></td></tr><tr><td>The command below is equivalent to More on Unix</td><td><pre><code>docker logs &lt;Container-Name/Id&gt;</code></pre></td></tr><tr><td>The command below is equivalent to tail on Unix</td><td><pre><code>docker logs --tail &lt;Number of lines to tail&gt; &lt;Container-Name/Id&gt;
For example: docker logs --tail 10 logscan-app</code></pre></td></tr><tr><td>Execute the below to change the disk-based shard allocation setting</td><td><pre><code>PUT _cluster/settings{"transient":
{"cluster.routing.allocation.disk.threshold_enabled": false
"cluster.routing.allocation.disk.watermark.low":
"100gb","cluster.routing.allocation.disk.watermark.high":
"50gb","cluster.routing.allocation.disk.watermark.flood_stage":
"30gb","cluster.info.update.interval": "1m"}}</code></pre></td></tr><tr><td>Move a particular Shard from one node to another</td><td><pre><code>POST /_cluster/reroute{"commands" : [{"move" : {"index" : "logscan-
raw-upi-scl-2019.12.02", "shard" : 1,"from_node" : "node1",
"to_node" : "node2"}}]}</code></pre></td></tr><tr><td>Enable Cluster Routing allocation for all nodes</td><td><pre><code>PUT _cluster/settings{ "transient":{
"cluster.routing.allocation.enable" : "all"}}</code></pre></td></tr><tr><td>Increase the node_left delay timeout for an index</td><td><pre><code>PUT logscan-raw-logs-upi-*/_settings{"settings":
{"index.unassigned.node_left.delayed_timeout": "30s"}}</code></pre></td></tr><tr><td>Manually allocate stale primary shards or allocate_empty_primary</td><td><pre><code>POST _cluster/reroute?pretty{"commands" : [
{"allocate_stale_primary" :{"index": "logscan-raw-obp-app_index-
2019.12.21", "shard" : 0,"node": "logscan-db-node1
data-node-2", "accept_data_loss": true}}]}</code></pre></td></tr></tbody></table></div>

> **Note:** The following API commands help in sending queries.

All the below API commands can be executed as curl commands:

**1.** All GET/DELETE APIs can be executed as shown:

```bash
curl -u <UserName>:<Password> -XGET "http://<OpenSearchHost>:<OpenSearchPort>/<APICommand>"
curl -u <UserName>:<Password> -XDELETE "http://<OpenSearchHost>:<OpenSearchPort>/<APICommand>"
```

**2.** All PUT/POST APIs can be executed as shown:

```bash
curl -u <UserName>:<Password> -XPUT "http://<OpenSearchHost>:<OpenSearchPort>/<APICommand>" -H 'Content-Type: application/json' -d'{<JSON REQUEST BODY>}'
curl -u <UserName>:<Password> -XPOST "http://<OpenSearchHost>:<OpenSearchPort>/<APICommand>" -H 'Content-Type: application/json' -d'{<JSON REQUEST BODY>}'
```

<div class="heal-table-scroll"><table><thead><tr><th style="width:33%">Action</th><th style="width:67%">Command</th></tr></thead><tbody><tr><td>Create Index</td><td><pre><code>POST sample-index/_doc
{
"message":"Hello World"
}</code></pre></td></tr><tr><td>Delete Index</td><td><pre><code>DELETE sample-index</code></pre></td></tr><tr><td>Search Index</td><td><pre><code>GET sample-index/_search</code></pre></td></tr></tbody></table></div>

-   **Index Mapping**

Index mapping refers to the configuration of the data structure and properties of an index.

It determines the following:

-   Data storage
-   Indexing data
-   How to perform a search of the data
-   How to perform a query on the data

<div class="heal-table-scroll"><table><thead><tr><th style="width:33%">Action</th><th style="width:67%">Command</th></tr></thead><tbody><tr><td>Create new ISM policy</td><td><pre><code>PUT _plugins/_ism/policies/&lt;policyName&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get specific ISM policy</td><td><pre><code>GET _plugins/_ism/policies/&lt;policyName&gt;</code></pre></td></tr><tr><td>List all ISM policies</td><td><pre><code>GET _plugins/_ism/policies</code></pre></td></tr><tr><td>Delete ISM policy</td><td><pre><code>DELETE _plugins/_ism/policies/&lt;policyName&gt;</code></pre></td></tr><tr><td>Create ingest-pipeline</td><td><pre><code>PUT _ingest/pipeline/&lt;ingest-pipeline-name&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get a specific ingest pipeline</td><td><pre><code>GET _ingest/pipeline/&lt;ingest-pipeline-name&gt;</code></pre></td></tr><tr><td>List all ingest pipelines</td><td><pre><code>GET _ingest/pipeline/</code></pre></td></tr><tr><td>Delete ingest-pipeline</td><td><pre><code>DELETE_ingest/pipeline/&lt;ingest-pipeline-name&gt;</code></pre></td></tr><tr><td>Simulate ingest-pipeline</td><td><pre><code>POST _ingest/pipeline/jim-ingest-pipeline/_simulate
{
// request body
}</code></pre></td></tr><tr><td>Monitor the Ingest pipeline performance</td><td><pre><code>GET _nodes/stats/ingest?filter_path=nodes.*.ingest</code></pre></td></tr><tr><td>Create rollup-job</td><td><pre><code>PUT _plugins/_rollup/jobs/&lt;RollupJobName&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get a specific rollup job</td><td><pre><code>GET _plugins/_rollup/jobs/&lt;RollupJobName&gt;</code></pre></td></tr><tr><td>List all rollup-jobs</td><td><pre><code>GET _plugins/_rollup/jobs/</code></pre></td></tr><tr><td>Delete rollup-job</td><td><pre><code>DELETE _plugins/_rollup/jobs/&lt;RollupJobName&gt;</code></pre></td></tr><tr><td>Create index template</td><td><pre><code>PUT _template/&lt;template name&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get index template</td><td><pre><code>GET _index_template/&lt;template name&gt;</code></pre></td></tr><tr><td>Delete index template</td><td><pre><code>DELETE _template/&lt;template name&gt;</code></pre></td></tr><tr><td>List all index templates</td><td><pre><code>GET _cat/templates?v</code></pre></td></tr><tr><td>List all Aliases</td><td><pre><code>GET _cat/aliases?v</code></pre></td></tr><tr><td>Add an Alias</td><td><pre><code>POST _aliases
{
"actions": [
{
"add": {
"index": "heal-kpi-rollup-15min-000001",
"alias": "heal-kpi-rollup-15mins",
"is_write_index": true
}
}
]
}</code></pre></td></tr><tr><td>Remove Alias</td><td><pre><code>POST _aliases
{
"actions": [
{
"remove": {
"index": "logs-nginx.access-prod",
"alias": "logs"
}
}
]
}</code></pre></td></tr><tr><td>Delete Alias</td><td><pre><code>DELETE &lt;target&gt;/_alias/&lt;alias&gt;
OR
DELETE &lt;target&gt;/_aliases/&lt;alias&gt;</code></pre></td></tr><tr><td>Roll over an Alias or data stream</td><td><pre><code>POST &lt;AliasName/DataStream&gt;/_rollover</code></pre></td></tr><tr><td>Index template for data stream</td><td><pre><code>PUT _index_template/logs-template-nginx
{
"index_patterns": "logs-nginx",
"data_stream": {
"timestamp_field": {
"name": "request_time"
}
},
"priority": 200,
"template": {
"settings": {
"number_of_shards": 1,
"number_of_replicas": 0
}
}
}</code></pre></td></tr><tr><td>Create a data stream</td><td><pre><code>PUT _data_stream/logs-nginx</code></pre></td></tr><tr><td>Get information about a data stream</td><td><pre><code>GET _data_stream/logs-nginx</code></pre></td></tr><tr><td>Monitor stats of a data stream</td><td><pre><code>GET _data_stream/logs-nginx/_stats</code></pre></td></tr><tr><td>Ingest data into the data stream</td><td><pre><code>POST logs-nginx/_doc
{
"message": "login attempt",
"@timestamp": "2013-03-01T00:00:00"
}</code></pre></td></tr><tr><td>Searching a data stream</td><td><pre><code>GET logs-nginx/_search
{
"query": {
"match": {
"message": "login"
}
}
}</code></pre></td></tr><tr><td>Delete a data stream</td><td><pre><code>DELETE _data_stream/&lt;name_of_data_stream&gt;</code></pre></td></tr><tr><td>Re-index an Index</td><td><pre><code>POST _reindex
{
"source": {
"index": "&lt;SourceIndex&gt;"
},
"dest": {
"index": "&lt;DestinationIndex&gt;"
}
}</code></pre></td></tr><tr><td>Re-index data based on a condition or time range</td><td><pre><code>POST _reindex
{
"source": {
"index": "heal_collated_kpi_41c34267-2eaf-426b-85de-
169a3b2f088e_2022.w42",
"query": {
"range": {
"@timestamp": {
"gte": "2022-10-17 16:00:00",
"lt": "2022-10-17 16:59:59",
"time_zone": "+05:30",
"format": "yyyy-MM-dd HH:mm:ss"
}
}
}
},
"dest": {
"index": "heal_collated_kpi_41c34267-2eaf-426b-85de-
169a3b2f088
e_2022.w42_reindex_timerange"
}
}</code></pre></td></tr><tr><td>Re-index and apply the Ingest pipeline.</td><td><pre><code>curl -ku admin:admin -XPOST "https://
192.0.2.54:9200/_reindex" -H 'Content-Type: application/json' -
d'
{
"source": {
"index": "heal_collated_kpi_heal_health_2022.w40"
},
"dest": {
"index": "heal_collated_kpi_heal_health_2022.w40_reindex",
"pipeline": "trino-date-match-ingest-pipeline"
}
}'</code></pre></td></tr><tr><td>Check if ISM is set on an INDEX</td><td><pre><code>GET _plugins/_ism/explain/index_1?show_policy=true</code></pre></td></tr><tr><td>Retry ISM Policy on an index</td><td><pre><code>POST _plugins/_ism/retry/index_1
{
"state": "delete"
}</code></pre></td></tr><tr><td>Increase the Shard limit for single-node deployments.</td><td><pre><code>### Increase the max shards per node for single-node deployment.
2curl -k -u admin:admin -XPUT https://localhost:9200
/_cluster/settings -H 'Content-type: application/json' --data-binary
$'{"persistent":{"cluster.max
_shards_per_node":3000}}'</code></pre></td></tr><tr><td>Create a new ISM policy</td><td><pre><code>PUT _plugins/_ism/policies/&lt;policyName&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get specific ISM policy</td><td><pre><code>GET _plugins/_ism/policies/&lt;policyName&gt;</code></pre></td></tr><tr><td>List all ISM policies</td><td><pre><code>GET _plugins/_ism/policies</code></pre></td></tr><tr><td>Delete ISM policy</td><td><pre><code>DELETE _plugins/_ism/policies/&lt;policyName&gt;</code></pre></td></tr><tr><td>Create ingest-pipeline</td><td><pre><code>PUT _ingest/pipeline/&lt;ingest-pipeline-name&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get a specific ingest pipeline</td><td><pre><code>GET _ingest/pipeline/&lt;ingest-pipeline-name&gt;</code></pre></td></tr><tr><td>List all ingest pipelines</td><td><pre><code>GET _ingest/pipeline/</code></pre></td></tr><tr><td>Delete ingest-pipeline</td><td><pre><code>DELETE_ingest/pipeline/&lt;ingest-pipeline-name&gt;</code></pre></td></tr><tr><td>Simulate ingest-pipeline</td><td><pre><code>POST _ingest/pipeline/jim-ingest-pipeline/_simulate
{
// request body
}</code></pre></td></tr><tr><td>Monitor the Ingest pipeline performance</td><td><pre><code>GET _nodes/stats/ingest?filter_path=nodes.*.ingest</code></pre></td></tr><tr><td>Create rollup-job</td><td><pre><code>PUT _plugins/_rollup/jobs/&lt;RollupJobName&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get a specific rollup job</td><td><pre><code>GET _plugins/_rollup/jobs/&lt;RollupJobName&gt;</code></pre></td></tr><tr><td>List all rollup-jobs</td><td><pre><code>GET _plugins/_rollup/jobs/</code></pre></td></tr><tr><td>Delete rollup-job</td><td><pre><code>DELETE _plugins/_rollup/jobs/&lt;RollupJobName&gt;</code></pre></td></tr><tr><td>Create index template</td><td><pre><code>PUT _template/&lt;template name&gt;
{
// request body
}</code></pre></td></tr><tr><td>Get index template</td><td><pre><code>GET _index_template/&lt;template name&gt;</code></pre></td></tr><tr><td>Delete index template</td><td><pre><code>DELETE _template/&lt;template name&gt;</code></pre></td></tr><tr><td>List all index templates</td><td><pre><code>GET _cat/templates?v</code></pre></td></tr><tr><td>List all Aliases</td><td><pre><code>GET _cat/aliases?v</code></pre></td></tr><tr><td>Add an Alias</td><td><pre><code>POST _aliases
{
"actions": [
{
"add": {
"index": "heal-kpi-rollup-15min-000001",
"alias": "heal-kpi-rollup-15mins",
"is_write_index": true
}
}
]
}</code></pre></td></tr><tr><td>Remove Alias</td><td><pre><code>POST _aliases
{
"actions": [
{
"remove": {
"index": "logs-nginx.access-prod",
"alias": "logs"
}
}
]
}</code></pre></td></tr><tr><td>Delete Alias</td><td><pre><code>DELETE &lt;target&gt;/_alias/&lt;alias&gt;
OR
DELETE &lt;target&gt;/_aliases/&lt;alias&gt;</code></pre></td></tr><tr><td>Roll over an Alias or data stream</td><td><pre><code>POST &lt;AliasName/DataStream&gt;/_rollover</code></pre></td></tr><tr><td>Index template for data stream</td><td><pre><code>PUT _index_template/logs-template-nginx
{
"index_patterns": "logs-nginx",
"data_stream": {
"timestamp_field": {
"name": "request_time"
}
},
"priority": 200,
"template": {
"settings": {
"number_of_shards": 1,
"number_of_replicas": 0
}
}
}</code></pre></td></tr><tr><td>Create a data stream</td><td><pre><code>PUT _data_stream/logs-nginx</code></pre></td></tr><tr><td>Get information about a data stream</td><td><pre><code>GET _data_stream/logs-nginx</code></pre></td></tr><tr><td>Monitor stats of a data stream</td><td><pre><code>GET _data_stream/logs-nginx/_stats</code></pre></td></tr><tr><td>Ingest data into the data stream</td><td><pre><code>POST logs-nginx/_doc
{
"message": "login attempt",
"@timestamp": "2013-03-01T00:00:00"
}</code></pre></td></tr><tr><td>Searching for a data stream</td><td><pre><code>GET logs-nginx/_search
{
"query": {
"match": {
"message": "login"
}
}
}</code></pre></td></tr><tr><td>Delete a data stream</td><td><pre><code>DELETE _data_stream/&lt;name_of_data_stream&gt;</code></pre></td></tr><tr><td>Re-index an Index</td><td><pre><code>POST _reindex
{
"source": {
"index": "&lt;SourceIndex&gt;"
},
"dest": {
"index": "&lt;DestinationIndex&gt;"
}
}</code></pre></td></tr><tr><td>Re-index data based on a condition or time range.</td><td><pre><code>POST _reindex
{
"source": {
"index": "heal_collated_kpi_41c34267-2eaf-426b-85de-
169a3b2f088e_2022.w42",
"query": {
"range": {
"@timestamp": {
"gte": "2022-10-17 16:00:00",
"lt": "2022-10-17 16:59:59",
"time_zone": "+05:30",
"format": "yyyy-MM-dd HH:mm:ss"
}
}
}
},
"dest": {
"index": "heal_collated_kpi_41c34267-2eaf-426b-85de-169a3
b2f088e_2022.w42_reindex_timerange"
}
}</code></pre></td></tr><tr><td>Re-index and apply the Ingest pipeline.</td><td><pre><code>curl -ku admin:admin -XPOST "https://192.0.2.54:9200
/_reindex" -H 'Content-Type: application/json' -d'
{
"source": {
"index": "heal_collated_kpi_heal_health_2022.w40"
},
"dest": {
"index": "heal_collated_kpi_heal_health_2022.w40_reindex",
"pipeline": "trino-date-match-ingest-pipeline"
}
}'</code></pre></td></tr><tr><td>Check if ISM is set on an INDEX</td><td><pre><code>GET _plugins/_ism/explain/index_1?show_policy=true</code></pre></td></tr><tr><td>Retry ISM Policy on an index</td><td><pre><code>POST _plugins/_ism/retry/index_1
{
"state": "delete"
}</code></pre></td></tr><tr><td>Increase the Shard limit for single-node deployments.</td><td><pre><code>### Increase the max shards per node for single-node deployment.
curl -k -u admin:admin -XPUT https://localhost:9200/
_cluster/settings -H 'Content-type: application/json' --data-binary
$'{"persistent":{"cluster.max_shards_per_node":3000}}'</code></pre></td></tr></tbody></table></div>
