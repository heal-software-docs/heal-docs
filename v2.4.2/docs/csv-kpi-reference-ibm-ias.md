---
title: "IBM IAS KPI reference"
description: "KPI names, identifiers, units and descriptions for IBM IAS in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.830Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c790632f-d72f-4248-ad3b-e1829dba9c0b"
---

Component key: `IBM IAS`. Inventory type: Services.

## Hardware {#hardware}

Category identifier: `IIAS_Hardware`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Fabric Switch | `IIAS_FABRIC_SWITCH` | Count | Monitors the operational status of the fabric switch which manages high-speed data traffic between compute storage and network resources. |
| Fibre Channel Switch | `IIAS_FIBRE_CHANNEL_SWITCH` | Count | Tracks the health and connectivity of Fibre Channel switches which facilitate SAN (Storage Area Network) communication for high-performance storage solutions. |
| Flash Storage Node | `IIAS_FLASH_STORAGE_NODE` | Count | Reports the status of flash-based storage nodes responsible for fast data read/write operations in a high-performance environment. |
| Management Switch | `IIAS_MANAGEMENT_SWITCH` | Count | Measures the health of management switches that connect various network components for administrative control and monitoring. |
| Compute Node | `IIAS_COMPUTE_NODE` | Count | Indicates the operational state of compute nodes which provide processing power for workloads and applications. |
| Rackmount Power Controller | `IIAS_RACKMOUNT_POWER_CONTROLLER` | Count | Tracks the status of power controllers that manage power distribution and redundancy in a rack-mounted infrastructure. |
| Terminal Server | `IIAS_TERMINAL_SERVER` | Count | Monitors terminal server availability which allows remote access and administration of networked devices. |

## Issues {#issues}

Category identifier: `IIAS_Issues`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Issues | `IIAS_TOTAL_ISSUES` | Count | Total number of issues recorded in "ap issues" output |
