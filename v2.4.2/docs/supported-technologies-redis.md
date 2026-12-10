---
title: "Redis"
description: "Redis support and command-line-based monitoring in HEAL."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.353Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "41cc9414-97d6-4159-b70e-8a7c0d22cc04"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Redis | 6.2.5 (7.8.6 on Kubernetes) |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Redis is monitored using Redis command line tools. Out-of-the-box producer scripts from HEAL use these tools to generate metrics, which are then pushed to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Redis | Availability | REDIS\_NODE\_AVAILABILITY | indicates the percentage of time that a system or component is available and functioning correctly. | Count |
| Redis | Keys | REDIS\_KEYS | The total number of keys stored in the cache including both expired and non-expired keys | Count |
| Redis | Expires | REDIS\_EXPIRES | shows the expiration time of a particular object. | Count |
| Redis | Avg Ttl | REDIS\_AVG\_TTL | The average time-to-live (TTL) of data stored in a cache. | Milliseconds |
| Redis | Calls | REDIS\_CALLS | The number of times a particular function or method is called. | Count |
| Redis | Failed Calls | REDIS\_FAILED\_CALLS | The total CPU time consumed by these commands | Count |
| Redis | Rejected Calls | REDIS\_REJECTED\_CALLS | The average CPU consumed per command execution | Count |
| Redis | Usec | REDIS\_USEC | The number of rejected calls (errors prior command execution) | Count |
| Redis | Usec Per Call | REDIS\_USEC\_PER\_CALL | The number of failed calls (errors within the command execution) | Count |
| Redis | Used Mem | REDIS\_USED\_MEM | Human readable representation of Used Memory | Bytes |
| Redis | Used Mem Rss | REDIS\_USED\_MEM\_RSS | Human readable representation of used\_memory\_rss | Bytes |
| Redis | Used Mem Peak | REDIS\_USED\_MEM\_PEAK | Human readable representation of Peak memory consumed by Redis (in bytes) | Bytes |
| Redis | Sync Partial Err | REDIS\_SYNC\_PARTIAL\_ERR | The number of denied partial resync requests | Count |
| Redis | Expired Keys | REDIS\_EXPIRED\_KEYS | represents the number of keys that have expired. | Count |
| Redis | Evicted Keys | REDIS\_EVICTED\_KEYS | The number of keys that have been evicted from the cache. | Count |
| Redis | Keyspace Hits | REDIS\_KEYSPACE\_HITS | Number of successful lookup of keys in the main dictionary | Count |
| Redis | Keyspace Misses | REDIS\_KEYSPACE\_MISSES | Number of failed lookup of keys in the main dictionary | Count |
| Redis | Pubsub Channels | REDIS\_PUBSUB\_CHANNELS | Global number of pub/sub channels with client subscriptions | Count |
| Redis | Pubsub Patterns | REDIS\_PUBSUB\_PATTERNS | Global number of pub/sub pattern with client subscriptions | Count |
| Redis | Connected Clients | REDIS\_CONNECTED\_CLIENTS | the number of clients that are currently connected to a server. | Count |
| Redis | Cluster Connections | REDIS\_CLUSTER\_CONNECTIONS | An approximation of the number of sockets used by the clusters bus | Count |
| Redis | Max Clients | REDIS\_MAXCLIENTS | 'The value of the maxclients configuration directive. This is the upper limit for the sum of connected\_clients, connected\_slaves and cluster\_connections.' | Count |
| Redis | Client Max In Buffer | REDIS\_CLIENT\_MAX\_IN\_BUFFER | maximum size of the input buffer for client connections. | Count |
| Redis | Client Max Out Buffer | REDIS\_CLIENT\_MAX\_OUT\_BUFFER | maximum size of the output buffer for client connections. | Count |
| Redis | Blocked Clients | REDIS\_BLOCKED\_CLIENTS | Number of clients currently blocked waiting for a lock | Count |
| Redis | Tracking Clients | REDIS\_TRACKING\_CLIENTS | Number of clients being tracked | Count |
| Redis | Clients Timeout Table | REDIS\_CLIENTS\_TIMEOUT\_TABLE | number of clients timed out and waiting for a response. | Count |
| Redis | Slave Lag | REDIS\_SLAVE\_LAG | Lag time between the master and the slave database. | Count |
| Redis | Errorstat Err | REDIS\_ERRORSTAT\_ERR | errorstats section enables keeping track of the different errors | Count |
| Redis | Redis Master | REDIS\_MASTER | Status of the Redis master server. | Count |
| Redis | Redis Slave | REDIS\_SLAVE | Status of the Redis slave server. | Count |
| Redis | Redis Cluster Availability | REDIS\_CLUSTER\_AVAILABILITY | To determine Cluster Status of Redis. | Count |
| Redis | Redis Number Of Keys | REDIS\_NUMBER\_OF\_KEYS | To determine numbers of keys available in Redis. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-redis.md)
-   [Supported technology](supported-technologies-redis.md)
