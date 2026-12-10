---
title: "Viewing IBM HTTP Server KPIs"
description: "The IBM HTTP Server KPIs shown in Service Details."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T12:38:15.363Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cf80e3ac-c033-47c1-8735-e36dfa5cf5d9"
---

Map IBM HTTP Server instances to the IBM HTTP Server component in the Control Center to see IBM HTTP Server KPIs. The component KPIs are grouped into the **IO** and **Requests** categories, alongside the VM and host KPIs collected for the same instance.

The **Requests** category shows how the web server handles incoming traffic. **Busy Workers** is the number of worker threads currently processing requests and **Idle Workers** is the number of worker threads that are not, so together they tell you how much of the worker pool is in use. **Total Accesses** is the number of accesses the server has handled, and **Total Requests per Seconds** is the request rate over the selected period. The **IO** category covers the data the server moves: **Total KBytes Served** is the total volume served, and **Total Bytes Per Request** is the average size of a response, which helps you separate a rise in traffic volume from a rise in response size.

![IBM HTTP Server Requests KPIs in Service Details](https://docs.healsoftware.ai/v2.3.4/assets/media/id_355c836b44_9540937cbb27.png)

![IBM HTTP Server IO KPIs in Service Details](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b810f44f0f_53748fda4cf9.png)

**Related.** For the full list of IBM HTTP Server KPIs and their descriptions, see [IBM HTTP Server (IHS) KPIs](supported-technologies-ibm-http-server.md). To set up IBM HTTP Server monitoring, see [Supporting IBM HTTP Server Component](supporting-ibm-http-server-component.md) and [IBM HTTP Server (IHS) (supported technology)](supported-technologies-ibm-http-server.md).
