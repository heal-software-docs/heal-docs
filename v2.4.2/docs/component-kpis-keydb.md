---
title: "Viewing KeyDB KPIs"
description: "KeyDB Availability and Core KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.149Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3c4ae56b-0dbe-42e8-b0da-bf9c5f5e4d4e"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map KeyDB instances to the KeyDB component in the Control Center to see KeyDB KPIs in Service Details. The KPIs are grouped into the **Availability** and **Core** categories. The **Availability** category reports **Host Availability**, which checks whether the KeyDB instance is reachable and responding to PING requests, and **Cluster Availability**, which checks whether the KeyDB cluster is available and its state is OK.

The **Core** category covers throughput, clients, memory, keyspace, replication, and CPU. **Ops Per Sec** and **Total Commands** track command throughput; **Connected Clients**, **Blocked Clients**, and **Rejected Connections** track client connections; and **Network Input** and **Network Output** report the bytes received from and sent to clients. **Used Memory**, **Used Memory Rss**, **Used Memory Dataset**, **Memory Utilization**, and **Memory Fragmentation Ratio** describe memory consumption, while **Cache Hit Ratio**, **Total Keys**, **Evicted Keys**, and **Expired Keys** describe the keyspace. **Role** indicates whether the node is operating as master or replica, and **Replication Lag** and **Replication Backlog Size** track replication between master and replica. **Cpu User** and **Cpu System** report the CPU time consumed by KeyDB, and **Uptime** is the total time the server has been running.

![Service Details Behaviour - Component view for a KeyDB instance showing Core KPI tiles including Blocked Clients, Cache Hit Ratio, Connected Clients, CPU System, CPU User, Evicted Keys, Expired Keys, Memory Fragmentation Ratio and Memory Utilization](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a23cc85764_fd335986f891.png)

**Related.** For the full list of KeyDB KPIs and their descriptions, see [KeyDB KPIs](supported-technologies-keydb.md). To set up KeyDB monitoring, see [Supporting KeyDB Component](supporting-keydb-component.md) and [KeyDB (supported technology)](supported-technologies-keydb.md).
