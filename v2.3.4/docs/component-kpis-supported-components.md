---
title: "Component KPIs Overview"
description: "The components HEAL supports and their KPI pages."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T12:38:15.414Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7884b24f-3baf-4a4b-bb64-9ef2f0538195"
---

When you map an instance to a component in the Control Center, HEAL collects that component’s own KPIs and shows them in Service Details alongside the host KPIs. This section documents the KPIs each supported component reports.

## Supported components {#supported-components}

| Category | Supported components |
| --- | --- |
| Databases | MongoDB, MariaDB, DB2, Cloudant DB, Elasticsearch, KeyDB |
| Web and app servers | IBM HTTP Server, WebSphere, NGINX, HAProxy, Node JS, DOTNET |
| Messaging and integration | IBM MQ, Apache ActiveMQ, Kafka, Zookeeper (for Kafka), IIB and IIB Connector |
| Platform and infrastructure | SUSE Linux, IBM Storage (SAN/NAS), Logstash, Power BI, JIM Agent (thread KPIs), FFDC log monitoring |

**Full KPI reference.** For the complete list of supported versions and every KPI each component collects, see [KPI Reference](supported-technologies/index.md). Availability KPIs are covered separately in [Viewing Availability KPIs](viewing-availability-kpi.md).

## Query Deep Dive {#query-deep-dive}

For database components, Service Details includes a Deep Dive section that captures the top slow-running queries consuming database resources. Use it to trace a database KPI breach back to the specific queries behind it.
