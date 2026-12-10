---
title: "IBM WAS Edge Hardware KPI reference"
description: "KPI names, identifiers, units and descriptions for IBM WAS Edge Hardware in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.762Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b8974732-06ae-49ab-acfa-ea7b0782d5db"
---

Component key: `IBM WAS Edge Hardware`. Inventory type: LoadBalancer.

## CPU {#cpu}

Category identifier: `IBM_WAS_EDGE_LB_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Util | `IBM_WAS_EDGE_LB_CPU_UTIL` | Percentage | CPU utilization percentage |
| CPU 0 Temperature | `IBM_WAS_EDGE_LB_CPU0_TEMP` | Count | CPU 0 temperature |
| CPU 1 Temperature | `IBM_WAS_EDGE_LB_CPU1_TEMP` | Count | CPU 1 temperature |
| CPU 0 Fan speed | `IBM_WAS_EDGE_LB_CPU0_FAN_SPEED` | Count | CPU Fan 0 speed |
| CPU 1 Fan speed | `IBM_WAS_EDGE_LB_CPU1_FAN_SPEED` | Count | CPU Fan 1 speed |
| CPU Util per Core | `IBM_WAS_EDGE_LB_CPU_UTIL_PER_CORE` | Percentage | CPU utilization percentage per core |

## Disk {#disk}

Category identifier: `IBM_WAS_EDGE_LB_DISK`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk 0 Util | `IBM_WAS_EDGE_LB_DISK0_UTIL` | Percentage | Used space in /flash partition of the disk as a percentage |
| Disk 1 Util | `IBM_WAS_EDGE_LB_DISK1_UTIL` | Percentage | Used space in /var partition of the disk as a percentage |
| System Fan Speed | `IBM_WAS_EDGE_LB_SYSTEM_FAN_SPEED` | Count | System fan speed |
| Internal Temperature | `IBM_WAS_EDGE_LB_INTERNAL_TEMP` | Count | Internal temperature of health monitoring chip |

## Memory {#memory}

Category identifier: `IBM_WAS_EDGE_LB_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Util | `IBM_WAS_EDGE_LB_MEMORY_UTIL` | Percentage | Percentage of memory utilization |
| Cache Memory Util | `IBM_WAS_EDGE_LB_CACHE_MEMORY_UTIL` | Percentage | Integrated Cache memory insue percent |
| Shared Memory Util | `IBM_WAS_EDGE_LB_SHARED_MEMORY_UTIL` | Percentage | Shared memory insue percent |
| Shared Memory Alloc Failed | `IBM_WAS_EDGE_LB_SHARED_MEMORY_ALLOC_FAILED` | Count | Total shared memory allocation failed |
| Memory Alloc Failed | `IBM_WAS_EDGE_LB_MEMORY_ALLOC_FAILED` | Count | Total system memory allocation failed |
