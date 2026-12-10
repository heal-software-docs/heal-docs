---
title: "Motadata Firewall"
description: "Firewall KPIs ingested from the Motadata platform via an ETL/KPI Adapter connector."
reading_time: 2
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:28.781Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "10b61ec5-e090-45b4-809e-1fcceb16729a"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Network Devices | Motadata Firewall | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Firewalls managed by the Motadata monitoring platform are monitored in HEAL through a customer-specific HEAL connector that follows the ETL/KPI Adapter model. The connector polls metric data from Motadata, transforms it into HEAL-compliant KPIs, and ingests it into the HEAL platform for unified analytics, correlation, and visualization. The collected KPIs cover CPU and memory utilization, device uptime, round-trip time, per-interface traffic, packets, errors and utilization, and controller status.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Motadata Firewall | CPU Util | CPU\_UTIL | Percentage of cpu utilizied by the process | Percentage |
| Motadata Firewall | Memory Util | MEM\_UTIL | The percentage of memory utilization on the system. | Percentage |
| Motadata Firewall | Uptime | UPTIME\_SECONDS | the total uptime of a system | Seconds |
| Motadata Firewall | Round Trip Time | MD\_Round\_Trip\_Time\_ms | Time required for a data packet to head to a destination and for that destination server to send back an acknowledgment of the packet | Milliseconds |
| Motadata Firewall | Interface OUT Packets | MD\_Interface\_OUT\_Packets | Total number of data packets that have been successfully transmitted out of a specific device port | Packets |
| Motadata Firewall | Interface OUT Utilization | MD\_Interface\_OUT\_Utilization | Percentage of bandwidth in use by a device port to send data out | Percentage |
| Motadata Firewall | Interface OUT Traffic | MD\_Interface\_OUT\_Traffic | Network data that is being transmitted from a specific device port per second | Bytes per Second |
| Motadata Firewall | Interface OUT Traffic Volume | MD\_Interface\_OUT\_Traffic\_Volume | Total data transmitted on a specific network interface | Bytes |
| Motadata Firewall | Interface IN Packets | MD\_Interface\_IN\_Packets | Total number of data packets that have been successfully receivedon a specific device port | Packets |
| Motadata Firewall | Interface IN Traffic | MD\_Interface\_IN\_Traffic | Network data that is received on a specific device port per second | Bytes per Second |
| Motadata Firewall | Interface IN Utilization | MD\_Interface\_IN\_Utilization | Percentage of bandwidth in use by a device port to receive data | Percentage |
| Motadata Firewall | Interface IN Traffic Volume | MD\_Interface\_IN\_Traffic\_Volume | Total data received on a specific network interface | Bytes |
| Motadata Firewall | Interface Packet Discards | MD\_Interface\_Packet\_Discards | Number of discarded package due to lack of resources | Packets |
| Motadata Firewall | Interface Packet Lost | MD\_Interface\_Packet\_Lost | Number of packets intended to be forwarded through a specific device port are not successfully transmitted | Percentage |
| Motadata Firewall | Interface Packet Errors | MD\_Interface\_Packet\_Errors | Number of packets received with errors on a network interface | Packets |
| Motadata Firewall | Interface Packets | MD\_Interface\_Packets | Number of data packets that are received and transmitted on a specific device port | Packets |
| Motadata Firewall | Interface Traffic Volume | MD\_Interface\_Traffic\_Volume | Total data transmitted and received in bytes on a specific network interface | Bytes |
| Motadata Firewall | Interface Traffic | MD\_Interface\_Traffic | Total data transmitted and received in a second on a specific network interface | Bytes per Second |
| Motadata Firewall | Interface Speed | MD\_Interface\_Speed | Maximum data transmitted and received through the network interface | Mega Bytes per Second |
| Motadata Firewall | Interface Utilization | MD\_Interface\_Utilization | Overall traffic on a given interface encompassing both incoming (ingress) and outgoing (egress) data | Percentage |
| Motadata Firewall | Interface Last Change | MD\_Interface\_Last\_Change | The most recent time a specific device port or interface experienced a status change such as transitioning from up to down or vice versa allowing network administrators to identify when a connection issue might have occurred on that particular port. | Seconds |
| Motadata Firewall | Interface Operational Status | MD\_Interface\_Operational\_Status | The current active state of a switch port indicating whether it is currently able to transmit and receive data | Count |
| Motadata Firewall | Interface Admin Status | MD\_Interface\_Admin\_Status | Refers to whether a specific switch port is intentionally enabled or disabled by the network administrator | Count |
| Motadata Firewall | Status Code | MD\_Controller\_Status\_Code | Motadata Controller Status Code | Count |

## Related documentation {#related-documentation}

-   [Types of HEAL Connectors](heal-connectors-sop-types-of-heal-connectors.md)
-   [Standard Installation Procedure (All Connectors)](standard-installation-procedure-all-connectors.md)
-   [Supported technology](supported-technologies-motadata-firewall.md)
