---
title: "VA KPI reference"
description: "KPI names, identifiers, units and descriptions for VA in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.070Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c913bafe-8390-4171-9f85-db8108b9adc7"
---

Component key: `VA`. Inventory type: Other.

## Capacity {#capacity}

Category identifier: `VA_Capacity`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Peak Throughput | `WAF_VA_PeakThroughputUsage` | PerSecond | Peak throughput of ports in bits per second. |
| Current Throughput | `WAF_VA_curThroughputUsage` | PerSecond | Current Throughput Usage |
| Peak Compression Capacity | `WAF_VA_PeakComprsnCapUsage` | Bytes | Peak compression capacity usage in Mbps. |
| Current Compression Capacity | `WAF_VA_CurComprsnCapUsage` | Bytes | Current compression capacity usage in Mbps |

## Cpu {#cpu}

Category identifier: `VA_Cpu`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cpu Util | `WAF_VA_spStatsCpuUtil64Seconds` | Percentage | SP CPU utilization over 64 sec |
| MP CPU Utilization (4 Seconds) | `WAF_VA_mpCpuStatsUtil4Seconds` | Percentage | CPU utilization percentage averaged over the last 4-second interval on the Management Processor (MP). |
| MP CPU Utilization (64 Seconds) | `WAF_VA_mpCpuStatsUtil64Seconds` | Percentage | Average CPU utilization of the Management Processor (MP) over the last 64 seconds for long-term trend monitoring. |

## Hardware {#hardware}

Category identifier: `VA_Hardware_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Temperature Status | `WAF_VA_hwTemperatureStatus` | Count | The status of the temperature sensor |
| Fan Status | `WAF_VA_hwFanStatus` | Count | Fan Status |
| Power Supply Status | `WAF_VA_hwPowerSupplyStatus` | Count | The status of the power supply for the dual PS ready platforms, only the values 1,4 and 7 are relevant where value 7 refers the case where the platform defined as dual OS while only one PS unit is operational |

## Memory {#memory}

Category identifier: `VA_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory Util | `WAF_VA_spMemUseStatsMemUseFrom1stMargin` | Count | The SP memory statistics (0% to 100%) |
| MP Total Memory | `WAF_VA_MpMemStatsTotal` | Bytes | Total memory capacity available in the Management Processor (MP). |
| MP Free Memory | `WAF_VA_MpMemStatsFree` | Bytes | Free memory currently available in the Management Processor (MP). |

## Network {#network}

Category identifier: `VA_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Rx Bytes | `WAF_VA_portStatsPhyIfInOctet` | Count | The total number of octets received on the interface, including framing characters. |
| Total Tx Bytes | `WAF_VA_portStatsPhyIfOutOctet` | Count | The total number of octets transmitted out of the interface, including framing characters |
| Rx Byte Rate | `WAF_VA_portStatsInOctetsPerSec` | Count | Port input octets Per second |
| Tx Byte Rate | `WAF_VA_portStatsOutOctetsPerSec` | Count | Port output octets per second |
| Rx Packet Rate | `WAF_VA_portStatsInPktsPerSec` | Count | Amount of port input data in packets in the last sec |
| Tx Packet Rate | `WAF_VA_portStatsOutPktsPerSec` | Count | Amount of port output data in packets in the last sec |

## System {#system}

Category identifier: `VA_System`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Switch UpTime | `WAF_VA_agSwitchUpTime` | Seconds | Time since the switch is up |

## System {#system-2}

Category identifier: `WAF_VA_System`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP CPU Utilization (1 Second) | `WAF_VA_mpCpuStatsUtil1Second` | Percentage | CPU utilization percentage averaged over the last 1-second interval on the Management Processor (MP). |
