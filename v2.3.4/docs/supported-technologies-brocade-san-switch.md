---
title: "Brocade SAN Switch"
description: "Brocade SAN switch monitoring via command-line producer scripts."
reading_time: 1
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.142Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9d602343-7f61-58a1-8a09-7b63a51ef249"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Network Devices | Brocade SAN Switch | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Brocade is monitored using tool specific command line tools. Out of the box producer scripts from HEAL use these commands to generate metrics, which are then pushed to HEAL’s Ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Brocade SAN Switch | Port Status | PORT\_STATUS | The status (open/closed) of network ports used by the HEAL Appnomic Software. | Count |
| Brocade SAN Switch | Event Status | EVENT\_STATUS | The status of the events being processed by the system. | Count |
| Brocade SAN Switch | Total Memory | TOTAL\_MEMORY | The amount of memory currently being used by the system. | MegaBytes |
| Brocade SAN Switch | Used Memory | USED\_MEMORY | The amount of memory in use by a process or system. | MegaBytes |
| Brocade SAN Switch | Free Memory | FREE\_MEMORY | amount of available RAM on the system. | MegaBytes |
| Brocade SAN Switch | Used Memory Percentage | USED\_MEMORY\_PERCENTAGE | Represents the percentage of system memory in use. | Percentage |
| Brocade SAN Switch | Cache Memory | CACHE\_MEMORY | The amount of memory allocated for caching data. | MegaBytes |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-brocade-san-switch.md)
