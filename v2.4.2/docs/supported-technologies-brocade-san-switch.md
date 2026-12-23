---
title: "Brocade SAN Switch"
description: "Brocade SAN switch monitoring via command-line producer scripts."
reading_time: 1
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:52.292Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64b5f65f-4b9d-4c15-9882-095f57d33a08"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Network Devices | Brocade SAN Switch | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

The HEAL Component Agent monitors Brocade switches in two ways. It reads the KPIs whose identifiers start with `SAN_` from the Fabric OS REST API. It collects the port status, event status and memory KPIs through the Brocade command line. For what you need to provide, see [Brocade SAN Switch — Prerequisites](prereq-san-brocade.md).

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Brocade SAN Switch | Port Status | PORT\_STATUS | Status of the switch ports, as reported by the switch. | Count |
| Brocade SAN Switch | Event Status | EVENT\_STATUS | Status of the events reported by the switch. | Count |
| Brocade SAN Switch | Total Memory | TOTAL\_MEMORY | Total memory of the switch. | Megabytes |
| Brocade SAN Switch | Used Memory | USED\_MEMORY | Memory in use on the switch. | Megabytes |
| Brocade SAN Switch | Free Memory | FREE\_MEMORY | Memory available on the switch. | Megabytes |
| Brocade SAN Switch | Used Memory Percentage | USED\_MEMORY\_PERCENTAGE | Memory in use, as a percentage of total memory. | Percentage |
| Brocade SAN Switch | Cache Memory | CACHE\_MEMORY | Memory used for cache on the switch. | Megabytes |
| Brocade SAN Switch | CPU Utilization | SAN\_CPU\_UTIL | CPU use of the switch, as a percentage. | Percentage |
| Brocade SAN Switch | Memory Utilization | SAN\_MEMORY\_UTIL | Memory use of the switch, as a percentage. | Percentage |
| Brocade SAN Switch | Flash Utilization | SAN\_FLASH\_UTIL | Flash storage use of the switch, as a percentage. | Percentage |
| Brocade SAN Switch | Switch Health | SAN\_SWITCH\_HEALTH | Overall health of the switch, from the MAPS policy report. Expected value: healthy. | Status |
| Brocade SAN Switch | Power Supply Health | SAN\_POWER\_SUPPLY\_HEALTH | Health of the power supplies. Expected value: healthy. | Status |
| Brocade SAN Switch | Fan Health | SAN\_FAN\_HEALTH | Health of the fans. Expected value: healthy. | Status |
| Brocade SAN Switch | Temperature Sensor Health | SAN\_TEMPERATURE\_SENSOR\_HEALTH | Health of the temperature sensors. Expected value: healthy. | Status |
| Brocade SAN Switch | Firmware Version | SAN\_FIRMWARE\_VERSION | Fabric OS version running on the switch. A change in value means that the firmware was upgraded. | Text |
| Brocade SAN Switch | Error Log | SAN\_ERROR\_LOG | Entries of the switch error log, by severity level, with the message text. | Text |
| Brocade SAN Switch | MAPS Alert | SAN\_MAPS\_ALERT | MAPS dashboard rule alerts, by rule name: how often each rule was triggered in the interval, with the affected ports. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-brocade-san-switch.md)
-   [Brocade SAN Switch — Prerequisites](prereq-san-brocade.md)
-   [Brocade SAN Port KPI reference](csv-kpi-reference-brocade-san-port.md)
