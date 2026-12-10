---
title: "November 2026 Release Notes"
description: "HEAL module releases for November 2026."
reading_time: 3
updated: "Nov 12, 2026"
updated_iso: "2026-11-12T05:33:01.523Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "427152ce-b80e-46d1-b9f3-98aa335852bf"
---

HEAL delivered two releases in November 2026. This page describes each release — what changed, the supported HEAL version, and how to deploy it.

### Elasticsearch 9.1.5 Support {#elasticsearch-9-1-5-support}

This release adds compatibility and monitoring support for Elasticsearch version 9.1.5 in HEAL Control Center. It also reduces the load on the OpenSearch nodes: selected metrics have been migrated from the Elasticsearch producer scripts to the HTTP JSON producer, which reduces script execution overhead and improves overall server performance and resource utilization.

| Attribute | Details |
| --- | --- |
| Released | 11 November 2026 |
| Module(s) | Elasticsearch producer scripts and SQL files (Elasticsearch KPI mappings) |
| Known issues | None reported |

#### What's New {#what-s-new}

-   **Elasticsearch 9.1.5** — compatibility and monitoring support for Elasticsearch version 9.1.5 in HEAL Control Center.
-   **Lower load on OpenSearch nodes** — a few Elasticsearch metrics are remapped to the HTTP JSON producer. The SQL migration also updates the mappings of the remaining Elasticsearch metrics.
-   **Updated producer scripts** — `Fetch_ElasticSearch_Cluster_Avail.sh`, `Fetch_ElasticSearch_Cluster_Core.sh`, `Fetch_ElasticSearch_Core.sh`, `Fetch_ElasticSearch_ISM_Policy.sh`, `Fetch_ElasticSearch_Queue_Details.sh` and `Fetch_ElasticSearch_Stats.sh`.

The deployment runs the database migration with the SQL files of this release, updates the signatures of the producer scripts in the database, and sets three instance attributes on each OpenSearch instance in Control Center: **Container Name** and **Node Name** (the Nomad job name of the instance) and **INTERVAL** (60 by default). After that, it restarts `heal-redis-microservice` and then `heal-controlcenter`, and copies the new scripts to the Component Agent producers folder on each HEAL server where OpenSearch runs. For the Elasticsearch component, see [Elasticsearch](supported-technologies-elasticsearch.md).

### Oracle DB Additional Monitoring KPIs {#oracle-db-additional-monitoring-kpis}

This release adds 111 out-of-the-box (OOB) monitoring KPIs and 11 metric categories for the Oracle Database component. The Component Agent collects the new group metrics through JDBC calls, at a 10-minute data collection interval. This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 5 November 2026 |
| Module(s) | SQL files (Oracle Database KPIs and metric categories) |
| Known issues | None reported |

#### What's New {#what-s-new-2}

The metric categories are DB Availability, Performance, Memory, RAC, Storage, SQL, Session, Security, Replication, Alert and Configuration. The KPIs include the following types:

-   Listener health, the number of active services, and the availability of the database instance, the RAC instance on each node and the ASM instance
-   Host CPU utilization, DB CPU and DB time, and system time-model statistics
-   User sessions (active, inactive, current and total), long-running sessions and queries, blocking sessions and deadlocks
-   Non-idle wait events, log file sync and commit waits, and redo generation
-   SQL average response time, and the executions, elapsed time, CPU time, disk reads, buffer gets and rows processed for each SQL statement
-   Physical and ASM disk I/O, ASM disk read and write latency, and the number and volume of small and large database reads and writes
-   Buffer cache and library cache hit ratios, library cache reloads and invalidations, and PGA and SGA memory
-   RAC global cache and cache fusion waits, and active and waiting sessions on each RAC instance
-   Tablespace usage, archive log count and size, fast recovery area (FRA) space and files, and ASM disk group space
-   ASM disk group and disk status, and ASM rebalance operations
-   Database role (primary or physical standby) and read-write mode, Data Guard transport and apply lag, Data Guard archive processes, managed recovery process (MRP) status, and archive destination status
-   Failed logins and selected alert log message types during the previous hour
-   Instance role, parallel execution status, redo thread number and instance uptime

The deployment runs the database migration with the SQL files of this release and restarts `heal-redis-microservice` and then `heal-controlcenter`. For an Oracle instance that is already configured, the new metrics are then mapped from the metric details of the instance in Control Center; for newly created Oracle instances, the metric mappings are available by default. For the Oracle Database component, see [Oracle Database](supported-technologies-oracle-database.md).
