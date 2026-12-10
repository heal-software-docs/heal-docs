---
title: "Brocade SAN Port KPI reference"
description: "KPI names, identifiers, units and descriptions for Brocade SAN Port in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.854Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "66db0f3e-1a06-48ce-b4cc-1f867681801e"
---

Component key: `Brocade SAN Port`. Inventory type: Network.

## Media {#media}

Category identifier: `san_media`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| SFP Temperature | `SAN_SFP_TEMPERATURE` | Celsius | SFP media temperature in Celsius. Response sample: temperature = 43. One instance per SFP (name fc/0/0, fc/0/1, ...). |
| SFP TX Power | `SAN_SFP_TX_POWER` | uW | SFP transmit power in microwatts (uW). Response sample: tx-power = 678.50. One instance per SFP. |
| SFP RX Power | `SAN_SFP_RX_POWER` | uW | SFP receive power in microwatts (uW). Response sample: rx-power = 395.10. One instance per SFP. |

## Port Statistics {#port-statistics}

Category identifier: `san_port_statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CRC Errors | `SAN_PORT_CRC_ERRORS` | Count | Cumulative CRC errors received on the port; Value\_type Delta reports the per-interval change. Response sample: crc-errors = 0 (receive-side detail in in-crc-errors). One instance per port. |
| Link Failures | `SAN_PORT_LINK_FAILURES` | Count | Cumulative link failures detected on the port; per-interval change reported via Delta. Response sample: link-failures = 0. One instance per port. |
| Loss of Sync | `SAN_PORT_LOSS_OF_SYNC` | Count | Cumulative loss-of-sync events on the port; per-interval change reported via Delta. Response sample: loss-of-sync = 0. One instance per port. |
| Loss of Signal | `SAN_PORT_LOSS_OF_SIGNAL` | Count | Cumulative loss-of-signal events on the port; per-interval change reported via Delta. Response sample: loss-of-signal = 0. One instance per port. |
| In Frames | `SAN_PORT_IN_FRAMES` | Frames | Cumulative frames received on the port; Delta reports the per-interval frame count (enable deltaPerSec for frames/sec). Response sample: in-frames = 4097568. One instance per port. |
| Out Frames | `SAN_PORT_OUT_FRAMES` | Frames | Cumulative frames transmitted on the port; Delta reports the per-interval frame count. Response sample: out-frames = 10254628. One instance per port. |
| In Octets | `SAN_PORT_IN_OCTETS` | Octets | Cumulative bytes received on the port; Delta reports the per-interval throughput. Response values exceed the 32-bit integer range (in-octets = 2314568396) hence DataType Float. One instance per port. |
| Out Octets | `SAN_PORT_OUT_OCTETS` | Octets | Cumulative bytes transmitted on the port; Delta reports the per-interval throughput. Response values exceed the 32-bit integer range (out-octets = 13894789992) hence DataType Float. One instance per port. |

## Ports {#ports}

Category identifier: `san_Ports`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Port Speed | `SAN_PORT_SPEED` | bps | Negotiated port speed in bits per second. Response sample: speed = 8000000000 (protocol-speed 8-gfc); port capability reported by max-speed = 32000000000 (32-gfc). One instance per port. |
| Port Type | `SAN_PORT_TYPE` | Count | Port type. Response sample: port-type-string = f-port (numeric port-type = 15). One instance per port. |

## Ports Availability {#ports-availability}

Category identifier: `san_Ports_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Port Operational Status | `SAN_PORT_OPERATIONAL_STATUS` | status | Physical state per port; expected online. Response sample: physical-state = online (operational-status-string online, port-health healthy). One instance per port (name 0/0, 0/1, ...). |
