---
title: "Viewing MongoDB KPIs"
description: "The MongoDB KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.860Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8b6e00b8-0731-42aa-aa9d-4cd68739cd68"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map MongoDB instances to the MongoDB component in the Control Center to see MongoDB KPIs. The component KPIs are grouped into the **Connections**, **Operations**, **Page Fault**, and **Transactions** categories. **Current Connections** is the number of incoming client connections to the database server and **Available Connections** is the number of unused connections still free, so together they show how close the instance is to its connection limit. **Active Connections** and **Threaded Connections** narrow that down to the connections that are doing work, and **Total Created Connections** is the running count of every connection opened to the server.

**Insert Operations**, **Query Operations**, **Update Operations**, and **Delete Operations** count the operations the instance has received. **Page Faults** is the total number of page faults, which rises when the working set no longer fits in memory. The **Transactions** category covers multi-document transactions: **Current Active**, **Current In Active**, **Current Open**, and **Current Prepared** are the transactions open now, and **Total Committed**, **Total Aborted**, and **Total Prepared** are cumulative counts. **Retried Commands Count** and **Retried Statements Count** report retryable writes that were received again after the original write had committed.

![MongoDB Connections KPIs over a one-week window](https://docs.healsoftware.ai/v2.4.2/assets/media/id_040d2d112d_27a472dad066.png)

![MongoDB Operations KPIs over a one-week window](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a1f10aac89_381f58e900c9.png)

![MongoDB Page Faults KPI](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e64ffb10ae_14b6750b0ab0.png)

![MongoDB Transactions KPIs over a 24-hour window](https://docs.healsoftware.ai/v2.4.2/assets/media/id_c317d61f71_a7a2f60021e7.png)

**Related.** For the full list of MongoDB KPIs and their descriptions, see [MongoDB KPIs](supported-technologies-mongodb.md). To set up MongoDB monitoring, see [Supporting MongoDB Component](supporting-mongo-db-component.md) and [MongoDB (supported technology)](supported-technologies-mongodb.md).
