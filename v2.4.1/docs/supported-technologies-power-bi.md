---
title: "Power BI"
description: "Power BI monitoring through JDBC queries run by the Component Agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.944Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "60678aa0-e8f6-4ad6-b112-832d5bbc0441"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | Power BI | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Power BI monitoring is done using JDBC queries. HEAL’s Component Agent executes these queries to collect performance metrics and operational data from Power BI. The metrics gathered include report execution times, data refresh rates, and resource utilization.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Power BI | Time Data Interval | power\_bi\_report\_time\_data\_retrieval | the time duration of a specific data interval. | Milliseconds |
| Power BI | Time Processing | power\_bi\_report\_time\_processing | the time duration of data processing. | Milliseconds |
| Power BI | Time Rendering | power\_bi\_time\_rendering | the time duration of data rendering. | Milliseconds |
| Power BI | Report Status | power\_bi\_report\_status | The status of a report. | Count |
| Power BI | Byte Count | power\_bi\_report\_byte\_count | The total number of bytes transferred in both directions since the monitoring started. | Count |
| Power BI | Row Count | power\_bi\_report\_row\_count | The number of rows in a database table. | Count |
| Power BI | Report Duration | power\_bi\_report\_duration | The duration of a report. | Milliseconds |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-power-bi-component.md)
-   [Supported technology](supported-technologies-power-bi.md)
