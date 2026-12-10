---
title: "Microsoft Message Queuing (MSMQ)"
description: "MSMQ queue monitoring using WMI queries from the Component Agent."
reading_time: 1
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.374Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "80d8fac7-4b00-4ca6-8781-d6a8ffd62e36"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | Microsoft Messaging Queue (MSMQ) | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

MSMQ is monitored using WMI queries executed by HEAL’s Component Agent. These queries collect performance metrics and operational statistics from MSMQ, which are then pushed to HEAL’s Ingestion API layer for comprehensive monitoring and analysis.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Microsoft MQ | QUEUE LENGTH | QUEUE\_LENGTH | This KPI fetches MSMQ Length. | Count |
| Microsoft MQ | QUEUE LENGTH IN JOURNAL | QUEUE\_LENGTH\_IN\_JOURNAL | This KPI fetches MSMQ Length in Journal. | Count |
| Microsoft MQ | QUEUE BYTES | QUEUE\_BYTES | This KPI fetches MSMQ Bytes. | Bytes |
| Microsoft MQ | QUEUE BYTES IN JOURNAL | QUEUE\_BYTES\_IN\_JOURNAL | This KPI fetches MSMQ Bytes in Journal. | Bytes |
| Microsoft MQ | QUEUE IN MESSAGES PER SEC | QUEUE\_IN\_MESSAGES\_PER\_SEC | This KPI fetches MSMQ Messages per sec. | Count |
| Microsoft MQ | QUEUE IN MULTI CAST SESSIONS | QUEUE\_IN\_MULTI\_CAST\_SESSIONS | This KPI fetches MSMQ Multicast Sessions | Count |
| Microsoft MQ | QUEUE IP SESSIONS | QUEUE\_IP\_SESSIONS | This KPI fetches MSMQ IP sessions. | Count |
| Microsoft MQ | QUEUE IN MESSAGES | QUEUE\_IN\_MESSAGES | This KPI fetches MSMQ number of incoming messages. | Count |
| Microsoft MQ | QUEUE OUT MESSAGES | QUEUE\_OUT\_MESSAGES | This KPI fetches MSMQ out messages. | Count |
| Microsoft MQ | QUEUE OUT HTTP SESSIONS | QUEUE\_OUT\_HTTP\_SESSIONS | This KPI fetches MSMQ out HTTP sessions. | Count |
| Microsoft MQ | QUEUE OUT MESSAGES PER SEC | QUEUE\_OUT\_MESSAGES\_PER\_SEC | This KPI fetches MSMQ out HTTP Messages per sec. | Count |
| Microsoft MQ | QUEUE OUT MULTI SESSIONS | QUEUE\_OUT\_MULTI\_SESSIONS | This KPI fetches MSMQ out multi sessions. | Count |
| Microsoft MQ | QUEUE SESSIONS | QUEUE\_SESSIONS | This KPI fetches MSMQ sessions. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-iis-msmq.md)
-   [Supported technology](supported-technologies-msmq.md)
