---
title: "NGINX"
description: "Monitor NGINX 1.15-1.19.5 via the stub_status module."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.329Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "861007a7-ad9a-4a11-a56a-dd55cbd80805"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Web Server | NGINX | 1.15, 1.16, 1.19.5 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

NGINX is monitored by enabling the ngx\_http\_stub\_status\_module module, which provides basic status information about NGINX. This includes active connections, handled requests, and more. HEAL’s component agent will collect this data periodically and send it to the HEAL platform for further analysis.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| NGINX | Active Connections | nginx\_active\_connections | the number of active client connections in the system at a given time. | Count |
| NGINX | Accepts | nginx\_server\_accepts | The total number of accepted connections. | Count |
| NGINX | Handled | nginx\_server\_handled | Number of handled requests | Count |
| NGINX | Requests | nginx\_server\_requests | Total number of requests received. | Count |
| NGINX | Reading | nginx\_reading | The process of reading data from a storage device. | Count |
| NGINX | Writing | nginx\_writing | 'Nginx reads request body, processes request, or writes response to a client' | Count |
| NGINX | Waiting | nginx\_waiting | NginX keep-alive connections or currently active | Count |
| NGINX | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-web-nginx.md)
-   [Control Center configuration](supporting-nginx-component.md)
-   [Supported technology](supported-technologies-nginx.md)
