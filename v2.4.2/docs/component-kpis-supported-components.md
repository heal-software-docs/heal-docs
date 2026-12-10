---
title: "Component KPIs Overview"
description: "The components HEAL supports and their KPI pages."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.219Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "779ece63-b49f-403d-8e3b-9f6ba32f23ee"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

When you map an instance to a component in the Control Center, HEAL collects that component’s own KPIs and shows them in Service Details alongside the host KPIs. This section documents the KPIs each supported component reports.

## Supported components {#supported-components}

| Category | Supported components |
| --- | --- |
| Databases | MongoDB, MariaDB, DB2, Cloudant DB, Elasticsearch, KeyDB |
| Web and app servers | IBM HTTP Server, WebSphere, NGINX, HAProxy, Node JS, DOTNET |
| Messaging and integration | IBM MQ, Apache ActiveMQ, Kafka, Zookeeper (for Kafka), IIB and IIB Connector |
| Platform and infrastructure | SUSE Linux, IBM Storage (SAN/NAS), Logstash, Power BI, JIM Agent (thread KPIs), FFDC log monitoring |

**Full KPI reference.** For the complete list of supported versions and every KPI each component collects, see [Supported Technologies](supported-technologies/index.md). Availability KPIs are covered separately in [Viewing Availability KPIs](viewing-availability-kpi.md).

## Query Deep Dive {#query-deep-dive}

For database components, Service Details includes a Deep Dive section that captures the top slow-running queries consuming database resources. Use it to trace a database KPI breach back to the specific queries behind it.
