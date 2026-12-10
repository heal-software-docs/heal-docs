---
title: "Viewing MariaDB KPIs"
description: "The MariaDB KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.639Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9ba81d8f-589d-4a3e-b415-c452a89307d6"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map MariaDB instances to the MariaDB component in the Control Center to see MariaDB KPIs. The component KPIs are grouped into the **DBConnections**, **DBExecutions**, **DBIO**, **DBLocks**, **DBSpace**, **DBSQL**, **DBThreads**, and **Others** categories, and sit beside the VM and host KPIs collected for the same instance, so you can tell a database problem from a host problem.

**DBIO** covers client traffic and table usage through **Bytes Received Client**, **Bytes Sent Client**, and **Open Tables**. **DBThreads** covers connection load through **Threads Connected**, the number of currently open connections, and **Threads Running**, the threads that are not sleeping. Some instances also list a **Query Deep Dive** category.

![MariaDB service health summary heat map with VM/host and component KPI categories](https://docs.healsoftware.ai/v2.4.2/assets/media/id_6db8e22ea0_e9426fc8cea2.png)

![MariaDB instance DBIO metrics for bytes received, bytes sent, and open tables](https://docs.healsoftware.ai/v2.4.2/assets/media/id_28b1b1d3a4_841a6372abdb.png)

![MariaDB instance DBThreads metrics for threads connected and threads running](https://docs.healsoftware.ai/v2.4.2/assets/media/id_71ed9c85c0_df9eba68700d.png)

**Related.** For the full list of MariaDB KPIs and their descriptions, see [MariaDB KPIs](supported-technologies-mariadb.md). To set up MariaDB monitoring, see [Supporting MariaDB Component](supporting-maria-db-component.md) and [MariaDB (supported technology)](supported-technologies-mariadb.md).
