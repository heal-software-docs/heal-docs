---
title: "Zabbix KPI reference"
description: "KPI names, identifiers, units and descriptions for Zabbix in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.613Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4febbb51-aa00-4241-9427-76cf0f6b7881"
---

Component key: `Zabbix`. Inventory type: Host.

## Availability {#availability}

Category identifier: `zbx_Interfaces_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Operation Status | `zbx_if_oper_status` | Count | Indicates the operational status of the monitored network interface such as Up Down or Unknown. |

## CPU {#cpu}

Category identifier: `zbx_cpu`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Utilization | `zbx_cpu_utilization` | Percentage | Displays the percentage of CPU resources currently being utilized by the monitored host. |

## Interfaces {#interfaces}

Category identifier: `zbx_Interfaces`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Bits Received | `zbx_if_bits_received` | Seconds | Displays the rate of incoming network traffic received through the monitored network interface measured in bits per second. |
| Bits Sent | `zbx_if_bits_sent` | Seconds | Displays the rate of outgoing network traffic transmitted through the monitored network interface measured in bits per second. |
| Inbound Packets with errors | `zbx_if_in_errors` | Count | Shows the number of incoming network packets received with errors on the monitored network interface. |
| Outbound Packets with errors | `zbx_if_out_errors` | Count | Shows the number of outgoing network packets that encountered errors during transmission on the monitored network interface. |

## Memory {#memory}

Category identifier: `zbx_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Utilization | `zbx_memory_utilization` | Percentage | Displays the percentage of physical memory currently in use on the monitored host. |

## Others {#others}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Uptime | `zbx_uptime` | Seconds | Indicates the amount of time the monitored host has been running continuously since its last restart. |
| Active Sessions | `zbx_active_sessions` | Count | Shows the current number of active user or system sessions on the monitored host. |
| ICMP Response Time | `zbx_icmp_response_time` | Seconds | Measures the time taken for the monitored host to respond to an ICMP (ping) request indicating network latency. |
