---
title: "Motadata ObserveOps KPI reference"
description: "KPI names, identifiers, units and descriptions for Motadata ObserveOps in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.858Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8cc7fd8e-bbe6-42ee-9e64-7a79f1f8b399"
---

Component key: `Motadata ObserveOps`. Inventory type: Host.

## Availability {#availability}

Category identifier: `motadata_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Monitor Instance Availability | `motadata_monitor_availability` | Count | Indicates whether monitored device is available (UP=1 other=0) |

## CPU {#cpu}

Category identifier: `motadata_cpu`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Utilization | `motadata_cpu_utilization` | Percentage | Displays the percentage of CPU resources currently being utilized |

## Memory {#memory}

Category identifier: `motadata_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Utilization | `motadata_memory_utilization` | Percentage | Displays the percentage of physical memory currently in use |
| Memory Used | `motadata_memory_used` | Bytes | Displays the amount of physical memory currently in use |
| Memory Free | `motadata_memory_free` | Bytes | Displays the amount of physical memory currently free |

## Network {#network}

Category identifier: `motadata_network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ping Latency | `motadata_ping_latency` | Milliseconds | Measures network latency for ICMP ping responses |
| Ping Packet Loss | `motadata_ping_packet_loss` | Percentage | Displays percentage of ICMP ping packets lost |
| TCP Connections | `motadata_tcp_connections` | Count | Displays current number of active TCP connections |
| UDP Connections | `motadata_udp_connections` | Count | Displays current number of active UDP connections |
| Total Interfaces | `motadata_total_interfaces` | Count | Displays total number of network interfaces on the device |
| TCP Error Segments | `motadata_tcp_error_segments` | Count | Displays number of TCP segments with transmission errors |
| TCP Retransmitted Segments | `motadata_tcp_retransmitted_segments` | Count | Displays number of TCP segments retransmitted |
| UDP Error Segments | `motadata_udp_error_segments` | Count | Displays number of UDP segments with errors |
| Ping Lost Packets | `motadata_ping_lost_packets` | Count | Displays absolute number of ping packets lost (not percentage) |
| Ping Sent Packets | `motadata_ping_sent_packets` | Count | Displays total number of ping packets sent |
| Ping Received Packets | `motadata_ping_received_packets` | Count | Displays total number of ping packets received |
| Ping Min Latency | `motadata_ping_min_latency` | Milliseconds | Displays minimum ICMP ping latency in milliseconds |
| Ping Max Latency | `motadata_ping_max_latency` | Milliseconds | Displays maximum ICMP ping latency in milliseconds |

## Up {#up}

Category identifier: `motadata_Up`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Started Time Seconds | `motadata_started_time_seconds` | Seconds | Displays system uptime in seconds since last boot |
