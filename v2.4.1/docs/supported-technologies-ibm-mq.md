---
title: "IBM MQ"
description: "Monitor IBM MQ 9.1 queues via REST APIs or MQ commands."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.761Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9842c535-a208-4fef-af6f-4ff7c5a664e5"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | IBM MQ | 9.1 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

IBM MQ has 2 separate approaches – using its REST APIs or IBM MQ specific commands. Both approaches are supported by HEAL’s component agent, which pushes generated metrics to HEAL’s ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| IBM MQ | Status | MQ\_Q\_STATUS | Status of the application | Count |
| IBM MQ | Status | MQ\_CH\_STATUS | Status of the application | Count |
| IBM MQ | Current Depth | MQ\_CURRENT\_DEPTH | The current depth of the message queue. | Count |
| IBM MQ | Current Count | MQ\_CURRENT\_COUNT | The current count of items in the queue. | Count |
| IBM MQ | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| IBM MQ | Queue Stuck | MQ\_QUEUE\_STUCK | This KPI will tell us if a queue is being idle without any new messages. If last 3 depth of a specific queue is idle, then that queue is stuck | Count |
| IBM MQ | Queue Size | MQ\_QUEUE\_SIZE | This KPI is the difference between current queue depth minus the existing queue depth | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-ibm-mq.md)
-   [Control Center configuration](supporting-ibm-mq-component.md)
-   [Supported technology](supported-technologies-ibm-mq.md)
