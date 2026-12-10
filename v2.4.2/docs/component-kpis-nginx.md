---
title: "Viewing NGINX KPIs"
description: "The NGINX KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.782Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6d0908f0-7bd7-4d01-ae63-1d483fb5d17a"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map NGINX instances to the NGINX component in the Control Center to see NGINX KPIs. HEAL reads them from the `ngx_http_stub_status_module` status module on the web server, so they describe connection and request throughput for NGINX itself rather than for the machine it runs on. They arrive in two component metric categories, **Request** and **Others**, alongside the VM and host KPIs collected for the same instance.

The **Request** category follows client traffic through the server. **Accepts** is the number of connections NGINX accepted, **Handled** is the number it went on to handle, and **Requests** is the total number of requests served; when Handled falls below Accepts, connections were closed without being served. **Active Connections** is the number of connections open at each interval. The **Others** category breaks those open connections down by state: **Reading** counts connections where NGINX is reading the request header, **Writing** counts connections where it is reading the request body, processing the request, or writing the response back to the client, and **Waiting** counts idle keep-alive connections.

![NGINX service health summary grid showing VM/Host and component KPI groups per instance](https://docs.healsoftware.ai/v2.4.2/assets/media/id_fa0e9c6af5_34de48f0550e.png)

**Related.** For the full list of NGINX KPIs and their descriptions, see [NGINX KPIs](supported-technologies-nginx.md). To set up NGINX monitoring, see [Supporting NGINX Component](supporting-nginx-component.md) and [NGINX (supported technology)](supported-technologies-nginx.md).
