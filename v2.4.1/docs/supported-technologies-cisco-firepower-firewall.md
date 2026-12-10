---
title: "Cisco Firepower Firewall"
description: "SNMP-based monitoring of Cisco Firepower firewalls via the Component Agent."
reading_time: 1
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:28.566Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b4b2de7a-ff23-4f39-b967-734eb8679bd9"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Network Devices | Firewall\_CiscoFirepower | 7.0.6.2 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Cisco Firepower firewalls are monitored using SNMP queries executed by HEAL’s Component Agent. The agent polls the device’s standard MIBs to collect system uptime, interface statistics (traffic, errors, discards, and operational status), and IP forwarding and routing metrics. The collected data is sent to the HEAL platform, where it is mapped to KPIs and displayed in the HEAL UI. The KPI set for this component is defined for Cisco Firepower version 7.0.6.2 and is grouped into the System Health, Interface Statistics, and Forwarding and Routing categories.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Firewall\_CiscoFirepower\_7.0.6.2 | System Uptime | Firewall\_Cisco\_sysUpTimeInstance | System running time since last reboot | Seconds |
| Firewall\_CiscoFirepower\_7.0.6.2 | Interface Operational Status | Firewall\_Cisco\_ifOperStatus | Interface actual operational state 1 up – Interface is operational and transmitting data. 2 down – Interface is not operational. 3 testing – Interface is in test mode. 4 unknown – Interface status is unknown. 5 dormant – Interface is waiting for an external event to become active. 6 notPresent – Interface is missing (e.g. removed or not installed). 7 lowerLayerDown – Interface itself is fine but a lower-layer dependency is down. | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Connector Presence | Firewall\_Cisco\_ifConnectorPresent | Indicates if a connector is present(1 = true 2 = false) | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Incoming Bytes | Firewall\_Cisco\_ifInOctets | Total bytes received | Bytes |
| Firewall\_CiscoFirepower\_7.0.6.2 | Outgoing Bytes | Firewall\_Cisco\_ifOutOctets | Total bytes sent | Bytes |
| Firewall\_CiscoFirepower\_7.0.6.2 | Incoming Packet Discards | Firewall\_Cisco\_ifInDiscards | Packets discarded before processing | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Incoming Packet Errors | Firewall\_Cisco\_ifInErrors | Packets received with errors | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Unknown Protocol Packets | Firewall\_Cisco\_ifInUnknownProtos | Packets received with unknown protocols | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Outgoing Packet Discards | Firewall\_Cisco\_ifOutDiscards | Packets discarded before transmission | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Outgoing Packet Errors | Firewall\_Cisco\_ifOutErrors | Packets sent with errors | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | Output Queue Length | Firewall\_Cisco\_ifOutQLen | Length of the output queue in packets | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | IP Forwarding Status | Firewall\_Cisco\_ipForwarding | Whether IP forwarding is enabled Value Meaning 1 forwarding – IP forwarding is enabled (the device is acting as a router). 2 notForwarding – IP forwarding is disabled (the device is acting as a host). | Count |
| Firewall\_CiscoFirepower\_7.0.6.2 | CIDR Route Count | Firewall\_Cisco\_inetCidrRouteNumber | Number of CIDR routes in the table | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-snmp-devices.md)
-   [SNMP Configuration Guide](snmp-configuration-guide.md)
-   [SNMP Firewall](supported-technologies-snmp-firewall.md)
-   [Motadata Firewall](supported-technologies-motadata-firewall.md)
