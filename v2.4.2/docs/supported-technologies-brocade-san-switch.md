---
title: "Brocade SAN Switch"
description: "Brocade SAN switch monitoring via command-line producer scripts."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.681Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64b5f65f-4b9d-4c15-9882-095f57d33a08"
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
