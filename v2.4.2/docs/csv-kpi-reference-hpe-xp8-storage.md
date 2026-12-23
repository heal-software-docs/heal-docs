---
title: "HPE XP8 Storage KPI reference"
description: "KPI names, identifiers, units and descriptions for HPE XP8 Storage in the HEAL component inventory."
reading_time: 2
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:12:20.839Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "81d6f5a3-47e5-4727-82d3-4380b8fcdde5"
---

Component key: `HPE XP8 Storage`. Inventory type: Host.

The HPE Storage Connector, a HEAL connector, reads these KPIs from the REST API of HPE XP Performance Advisor. For what you need to provide, see [HPE Storage — Prerequisites](prereq-storage-hpe.md).

## Hpe Availability {#hpe-availability}

Category identifier: `HPE_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP Blade Availability | `hpes_avail_mpblade` | Count | Availability of HPE Storage MP blades |
| CSW Availability | `hpes_avail_csw` | Count | Availability of HPE Storage CSW |
| Cache Memory Availability | `hpes_avail_cachemem` | Count | Availability of HPE Storage cache memory |
| Shared Memory Availability | `hpes_avail_sharedmem` | Count | Availability of HPE Storage shared memory |
| LDEV Availability | `hpes_avail_ldev` | Count | Availability of HPE Storage LDEVs |
| RAID Group Availability | `hpes_avail_rg` | Count | Availability of HPE Storage RAID groups |
| Port Availability | `hpes_avail_port` | Count | Availability of HPE Storage ports |
| CHA Availability | `hpes_avail_cha` | Count | Availability of HPE Storage channel adapters (CHA) |
| DKA Availability | `hpes_avail_dka` | Count | Availability of HPE Storage disk adapters (DKA) |
| SSW Availability | `hpes_avail_ssw` | Count | Availability of HPE Storage system switches (SSW) |
| Drive Availability | `hpes_avail_drive` | Count | Availability of HPE Storage drives |
| MP Availability | `hpes_avail_mp` | Count | Availability of HPE Storage MP units |
| SFP Availability | `hpes_avail_sfp` | Count | Availability of HPE Storage SFP modules |

## Hpes mpBlade {#hpes-mpblade}

Category identifier: `hpes_mpBlade`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP blade utilization | `hpes_mpblade_mpUtil` | Percentage | Processor average utilization |
| Avg CLPR Usage | `hpes_mpblade_avgMpbClprUsageUtil` | Percentage | Average CLPR usage per MPB |
| Max CLPR Usage | `hpes_mpblade_maxMpbClprUsageUtil` | Percentage | Maximum CLPR usage per MPB |
| Avg CLPR Write Pending | `hpes_mpblade_avgMpbClprWritePendingUtil` | Percentage | Average CLPR write pending per MPB |
| Max CLPR Write Pending | `hpes_mpblade_maxMpbClprWritePendingUtil` | Percentage | Maximum CLPR write pending per MPB |

## Hpes Pool {#hpes-pool}

Category identifier: `hpes_pool`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Usage Rate | `hpes_pool_usageRate` | Percentage | Usage rate |
| Free Capacity | `hpes_pool_freeCapacity` | Gigabytes | Free capacity |
| Used Capacity | `hpes_pool_usedCapacity` | Gigabytes | Used capacity |
| Total Managed Capacity | `hpes_pool_totalMngdCapacity` | Gigabytes | Total managed capacity |
| Pool Total IOPS | `hpes_pool_poolIops` | Count | Pool Total IOPS |
| Pool Total MBPS | `hpes_pool_poolMbps` | BitsPerSecond | Pool Total MBPS |
| Response Time | `hpes_pool_avgResponseTime` | Milliseconds | Response Time (overall) |

## Hpes Port {#hpes-port}

Category identifier: `hpes_port`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average IOPs | `hpes_port_avgIops` | Count | Average IOPS |
| Average MBPs | `hpes_port_avgMbps` | BitsPerSecond | Average MBPS |
| Read IOPs | `hpes_port_readIops` | Count | Read MBPS |
| Write IOPs | `hpes_port_writeIops` | Count | Write IOPS |
| Read MBPs | `hpes_port_readMbps` | BitsPerSecond | Read MBPS |
| Write MBPS | `hpes_port_writeMbps` | BitsPerSecond | Write MBPS |
| Average Response Time | `hpes_port_avgResponseTime` | Milliseconds | Average Response time |
| Average Read Response Time | `hpes_port_avgReadResponseTime` | Milliseconds | Average read response time |
| Average Write Respone Time | `hpes_port_avgWriteResponseTime` | Milliseconds | Average Write response time |

## Hpes Port Errors {#hpes-port-errors}

Category identifier: `hpes_port_errors`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Bad CRC Count | `hpes_port_badCrcCount` | Count | Bad CRC Count |
| Bad Received Character Count | `hpes_port_badRcvedCharCount` | Count | Bad Received Character Count |
| Discarded Frame Count | `hpes_port_discardedFrameCount` | Count | Discarded Frame Count |
| Expired Frame Count | `hpes_port_expiredFrameCount` | Count | Expired Frame Count |
| Link Failure Count | `hpes_port_linkFailureCount` | Count | Link Failure Count |
| Loss of Signal Count | `hpes_port_signalCountLoss` | Count | Loss of Signal Count |
| Loss of Synchronization Count | `hpes_port_syncCountLoss` | Count | Loss of Synchronization Count |
| Protocol Error Count | `hpes_port_protocolErrorCount` | Count | Protocol Error Count |
| Received EOFa Count | `hpes_port_rcvedEoFCount` | Count | Received EOFa Count |
| Uncorrectable FEC errors Count | `hpes_port_uncorrectableFecErrorCount` | Count | Uncorrectable FEC errors Count |

## Storage {#storage}

Category identifier: `HPE_Storage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read IOPS | `hpes_host_readIops` | Count | Total read IOPS for the host. Helps in identifying read imbalance. |
| Write IOPS | `hpes_host_writeIops` | Count | Total write IOPS for the host. Helps in identifying write imbalance. |
| Total IOPS | `hpes_host_iops` | Count | Total host IOPS |
| Read Throughput MBPS | `hpes_host_readMbps` | BitsPerSecond | Total read throughput.Helps in identifying read imbalance. |
| Write Throughput MBPS | `hpes_host_writeMbps` | BitsPerSecond | Total write throughput. Helps in identifying write imbalance. |
| Total Throughput | `hpes_host_mbps` | BitsPerSecond | Total throughput |
| Random Throughput MBPS | `hpes_host_randomMbps` | BitsPerSecond | Total random throughput |
| Sequential Throughput MBPS | `hpes_host_seqMbps` | BitsPerSecond | Total sequential throughput |
| Random IOPS | `hpes_host_randomIops` | Count | Total random IOPS |
| Sequential Throughput | `hpes_host_seqIops` | Count | Total sequential IOPS |
| Total Response Time | `hpes_host_responseTime` | Milliseconds | Overall response time |
