---
title: "HAProxy"
description: "HAProxy support and the KPIs HEAL collects for it."
reading_time: 1
updated: "Sep 8, 2026"
updated_iso: "2026-09-08T10:27:24.413Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cc908703-6bc3-414f-99d6-5abd1c79497a"
---

HEAL monitors HAProxy as a load-balancing component: map HAProxy instances to the HAProxy component in the Control Center to collect its KPIs.

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Load Balancer | Haproxy | 1.5.5 |

## KPIs collected {#kpis-collected}

KPIs HEAL collects for HAProxy, as shown in Service Details.

| KPI\_NAME | KPI\_DESCRIPTION | UNITS |
| --- | --- | --- |
| Frontend Status | Frontend Status | Count |
| Cum Number OF Connections | Haproxy Cumulative number of connections established to this server. | Count |
| Bytes IN | Haproxy Total number of bytes received | Bytes |
| Bytes OUT | Haproxy Total number of bytes sent | Bytes |
| Number OF Sessions Per Second | Haproxy Number of Session per second | Count |
| Http Responses 2XX | Haproxy Total number of HTTP 2xx responses from this server. | Count |
| Http Responses 3XX | Haproxy Total number of HTTP 3xx responses from this server. | Count |
| Http Responses 4XX | Haproxy Total number of HTTP 4xx responses from this server. | Count |
| Http Responses 5XX | Haproxy Total number of HTTP 5xx responses from this server. | Count |
| Total Received Http RQ | Haproxy Cumulative number of HTTP requests since the last reload. | Count |
| Average Queue Time | Haproxy, The amount of time in milliseconds that a connection stayed queued while waiting for a connection slot to the server, averaged over the last 1024 successful connections. | Count |
| Average Connect Time | Haproxy, The amount of time in milliseconds it took to successfully connect to the server, averaged over the last 1024 successful connections. | Count |
| Average Response Time | Haproxy, The server response time in milliseconds, averaged over the last 1024 successful connections. | Milliseconds |
| Current Queue | Current Queue | Count |
| Current Session | Current Session | Count |
| Request Errors | Request Errors | Count |
| Connection Errors | Connection Errors | Count |
| Response Errors | Response Errors | Count |
| Session Per Sec | Session Per Sec | Count |
| Avg Session Time | Avg Session Time | Count |
| Session USAGE | Session USAGE | Count |

## Related documentation {#related-documentation}

-   [Supporting HAProxy Component](supporting-haproxy-component.md)
