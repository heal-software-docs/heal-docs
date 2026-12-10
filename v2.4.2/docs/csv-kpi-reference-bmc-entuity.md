---
title: "BMC Entuity KPI reference"
description: "KPI names, identifiers, units and descriptions for BMC Entuity in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.144Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5c120cd7-4c69-4e1b-ae40-0028bf99a334"
---

Component key: `BMC Entuity`. Inventory type: Network.

## Availability {#availability}

Category identifier: `Entuity_Ports_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status | `Entuity_Status` | Count | Shows the operational state of the device (up/down). |
| Admin Status | `Entuity_AdminStatus` | Count | The status set by administrators for operational purposes (enabled/disabled). |
| Operational Status | `Entuity_OperationalStatus` | Count | The actual working condition of the device (operational/down). |

## Network Traffic {#network-traffic}

Category identifier: `Entuity_Network_Traffic`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Inbound Speed | `Entuity_InboundSpeed` | BitsPerSecond | The speed of inbound traffic into the device. |
| Outbound Speed | `Entuity_OutboundSpeed` | BitsPerSecond | The speed of outbound traffic from the device. |
| In Traffic Rate | `Entuity_InTrafficRate` | BytesPerSecond | The rate of inbound network traffic processed by the device. |
| Out Traffic Rate | `Entuity_OutTrafficRate` | BytesPerSecond | The rate of outbound network traffic processed by the device. |

## Network Utilization {#network-utilization}

Category identifier: `Entuity_Network_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| In Util | `Entuity_InUtil` | Percentage | The percentage of inbound network bandwidth being utilized. |
| Out Util | `Entuity_OutUtil` | Percentage | The percentage of outbound network bandwidth being utilized. |

## Performance {#performance}

Category identifier: `Entuity_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Util | `Entuity_CPU_Util` | Percentage | Measures the percentage of CPU used by the device. |
| Mem Util | `Entuity_Mem_Util` | Percentage | Indicates the percentage of memory in use. |
