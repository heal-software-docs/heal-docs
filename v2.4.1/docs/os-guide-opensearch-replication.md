---
title: "OpenSearch Replication"
description: "Setting up and validating OpenSearch cross-cluster replication with curl commands."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.707Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "841c0c52-263e-472b-a9db-cf2a4b71a55b"
---

OpenSearch replication is the process of storing the primary node data in other replica nodes to provide high availability and avoid data loss.

Follow the steps below for OpenSearch replication:

Configure the replica nodes to connect to the primary node in the OpenSearch cluster, using the below curl command:

```bash
curl -XPUT -k -H 'Content-Type: application/json' -u 'admin:admin' 'https://slave:9200/_cluster
/settings?pretty' -d '
{
"persistent": {
"cluster": {
"remote": {
"my-connection-alias": {
"seeds": ["master:9300"]
}
}
}
}
}'
```

To set an automatic index replication in OpenSearch, execute the following command:

```bash
curl -XPOST -k -H 'Content-Type: application/json' -u 'admin:admin' 'https://slave:9200/_plugins/
_replication/_autofollow?pretty' -d '
{
"leader_alias" : "my-connection-alias",
"name": "<index_pattern>",
"pattern": "<index_pattern>*",
"use_roles":{
"leader_cluster_role": "all_access",
"follower_cluster_role": "all_access"
}
}
```

> **Note:**
> 
> -   **leader\_alias:** the parameter is configured in the previous step.
> -   **name:** the parameter should be unique for each index pattern.

To validate the replication statistics for auto-followed indices in OpenSearch, execute the following command:

```bash
curl -XGET -u 'admin:admin' -k 'https://slave:9200/_plugins/_replication/autofollow_stats'
```

To validate the replication statistics for follower indices in OpenSearch, execute the following command:

```bash
curl -XGET -u 'admin:admin' -k 'https://slave:9200/_plugins/_replication/follower_stats'
```

To validate the replication statistics for leader indices in OpenSearch, execute the following command:

```bash
curl -XGET -u 'admin:admin' -k 'https://slave:9200/_plugins/_replication/leader_stats'
```
