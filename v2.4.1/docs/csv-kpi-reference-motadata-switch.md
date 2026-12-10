---
title: "Motadata Switch KPI reference"
description: "KPI names, identifiers, units and descriptions for Motadata Switch in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.876Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "727cda5e-0936-4287-abbd-2cef8152868b"
---

Component key: `Motadata Switch`. Inventory type: Network.

## CPU {#cpu}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Util | `CPU_UTIL` | Percentage | Percentage of cpu utilizied by the process |

## Interface {#interface}

Category identifier: `MD_Interface_Traffic`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Packet Lost | `MD_SWITCH_Packet_Lost` | Percentage | Total number of data packets lost in transmission |
| Interface OUT Packets | `MD_Interface_OUT_Packets` | Packets | Total number of data packets that have been successfully transmitted out of a specific device port |
| Interface OUT Utilization | `MD_Interface_OUT_Utilization` | Percentage | Percentage of bandwidth in use by a device port to send data out |
| Interface OUT Traffic | `MD_Interface_OUT_Traffic` | Bytes per Second | Network data that is being transmitted from a specific device port per second |
| Interface OUT Traffic Volume | `MD_Interface_OUT_Traffic_Volume` | Bytes | Total data transmitted on a specific network interface |
| Interface IN Packets | `MD_Interface_IN_Packets` | Packets | Total number of data packets that have been successfully receivedon a specific device port |
| Interface IN Traffic | `MD_Interface_IN_Traffic` | Bytes per Second | Network data that is received on a specific device port per second |
| Interface IN Utilization | `MD_Interface_IN_Utilization` | Percentage | Percentage of bandwidth in use by a device port to receive data |
| Interface IN Traffic Volume | `MD_Interface_IN_Traffic_Volume` | Bytes | Total data received on a specific network interface |
| Interface Packet Discards | `MD_Interface_Packet_Discards` | Packets | Number of discarded package due to lack of resources |
| Interface Packet Lost | `MD_Interface_Packet_Lost` | Percentage | Number of packets intended to be forwarded through a specific device port are not successfully transmitted |
| Interface Packet Errors | `MD_Interface_Packet_Errors` | Packets | Number of packets received with errors on a network interface |
| Interface Packets | `MD_Interface_Packets` | Packets | Number of data packets that are received and transmitted on a specific device port |
| Interface Traffic Volume | `MD_Interface_Traffic_Volume` | Bytes | Total data transmitted and received in bytes on a specific network interface |
| Interface Traffic | `MD_Interface_Traffic` | Bytes per Second | Total data transmitted and received in a second on a specific network interface |
| Interface Speed | `MD_Interface_Speed` | Mega Bytes per Second | Maximum data transmitted and received through the network interface |
| Interface Utilization | `MD_Interface_Utilization` | Percentage | Overall traffic on a given interface encompassing both incoming (ingress) and outgoing (egress) data |
| Interface Last Change | `MD_Interface_Last_Change` | Seconds | The most recent time a specific device port or interface experienced a status change such as transitioning from up to down or vice versa allowing network administrators to identify when a connection issue might have occurred on that particular port. |
| Interface Operational Status | `MD_Interface_Operational_Status` | Count | The current active state of a switch port indicating whether it is currently able to transmit and receive data |
| Interface Admin Status | `MD_Interface_Admin_Status` | Count | Refers to whether a specific switch port is intentionally enabled or disabled by the network administrator |
| Interface CRC | `MD_SWITCH_Interface_CRC` | Count | Counter that tracks the number of Cyclic Redundancy Check (CRC) errors detected on a specific switch port |

## Memory {#memory}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Util | `MEM_UTIL` | Percentage | The percentage of memory utilization on the system. |

## Round Trip {#round-trip}

Category identifier: `MD_Round_Trip_Time`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Round Trip Time | `MD_Round_Trip_Time_ms` | Milliseconds | Time required for a data packet to head to a destination and for that destination server to send back an acknowledgment of the packet |

## Status Code {#status-code}

Category identifier: `MD_Controller_Status_Code`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status Code | `MD_Controller_Status_Code` | Count | Motadata Controller Status Code |

## Uptime {#uptime}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Uptime | `UPTIME_SECONDS` | Seconds | the total uptime of a system |
