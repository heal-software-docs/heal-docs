---
title: "Azure VM"
description: "Azure VM monitoring via Azure Monitor metrics and the Azure connector."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.854Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "147618f1-fd43-4822-a535-04db75a24f63"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Cloud Platform | Azure VM | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Azure VMs are monitored using Azure Monitor metrics collected by HEAL’s Azure connector. This data includes performance metrics, operational statistics, and resource utilization for Azure virtual machines.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Azure VM | Available Memory Bytes | AZURE\_MEMORY\_AVAILABLE\_BYTES | ''Amount of physical memory, in bytes, immediately available for allocation to a process or for system use in the Virtual Machine'' | Bytes |
| Azure VM | CPU Credits Consumed | AZURE\_CPU\_CREDITS\_CONSUMED | Total number of credits consumed by the Virtual Machine. Only available on B-series burstable VMs | Count |
| Azure VM | CPU Credits Remaining | AZURE\_CPU\_CREDITS\_REMAINING | Total number of credits available to burst. Only available on B-series burstable VMs | Count |
| Azure VM | Data Disk Bandwidth Consumed Percentage | AZURE\_DATA\_DISK\_BANDWIDTH\_CONSUMED\_PERCENTAGE | Percentage of data disk bandwidth consumed per minute | Percentage |
| Azure VM | Data Disk IOPS Consumed Percentage | AZURE\_DATA\_DISK\_IOPS\_CONSUMED\_PERCENTAGE | Percentage of data disk I/Os consumed per minute | Percentage |
| Azure VM | Data Disk Max Burst Bandwidth | AZURE\_DATA\_DISK\_MAX\_BURST\_BANDWIDTH | Maximum bytes per second throughput Data Disk can achieve with bursting | Count |
| Azure VM | Data Disk Max Burst IOPS | AZURE\_DATA\_DISK\_MAX\_BURST\_IOPS | Maximum IOPS Data Disk can achieve with bursting | Count |
| Azure VM | Data Disk Queue Depth | AZURE\_DATA\_DISK\_QUEUE\_DEPTH | Data Disk Queue Depth for the data | Count |
| Azure VM | Data Disk Read Bytes/sec | AZURE\_DATA\_DISK\_READ\_BYTES\_PER\_SEC | Bytes/Sec read from a single disk during monitoring period | Bytes |
| Azure VM | Data Disk Read Operations/Sec | AZURE\_DATA\_DISK\_READ\_OPS\_PER\_SEC | Read IOPS from a single disk during monitoring period | Count |
| Azure VM | Data Disk Target Bandwidth | AZURE\_DATA\_DISK\_TARGET\_BANDWIDTH | Baseline bytes per second throughput Data Disk can achieve without bursting | Count |
| Azure VM | Data Disk Target IOPS | AZURE\_DATA\_DISK\_TARGET\_IOPS | Baseline IOPS Data Disk can achieve without bursting | Count |
| Azure VM | Data Disk Used Burst BPS Credits Percentage | AZURE\_DATA\_DISK\_USED\_BURST\_BPS\_CREDITS\_PERCENTAGE | Percentage of Data Disk burst bandwidth credits used so far | Percentage |
| Azure VM | Data Disk Used Burst IO Credits Percentage | AZURE\_DATA\_DISK\_USED\_BURST\_IO\_CREDITS\_PERCENTAGE | Percentage of Data Disk burst I/O credits used so far | Percentage |
| Azure VM | Data Disk Write Bytes/sec | AZURE\_DATA\_DISK\_WRITE\_BYTES\_PER\_SEC | Bytes/Sec written to a single disk during monitoring period | Bytes |
| Azure VM | Data Disk Write Operations/Sec | AZURE\_DATA\_DISK\_WRITE\_OPS\_PER\_SEC | Write IOPS from a single disk during monitoring period | Count |
| Azure VM | Disk Read Bytes | AZURE\_DISK\_READ\_BYTES | The number of bytes read from disk. | Bytes |
| Azure VM | Disk Read Operations/Sec | AZURE\_DISK\_READ\_OPS\_PER\_SEC | The number of read operations per second. | Count |
| Azure VM | Disk Write Bytes | AZURE\_DISK\_WRITE\_BYTES | The number of bytes written to disk. | Bytes |
| Azure VM | Disk Write Operations/Sec | AZURE\_DISK\_WRITE\_OPS\_PER\_SEC | The number of write operations per second. | Count |
| Azure VM | Inbound Flows | AZURE\_INBOUND\_FLOWS | Inbound Flows are number of current flows in the inbound direction (traffic going into the VM) | Count |
| Azure VM | Inbound Flows Maximum Creation Rate | AZURE\_INBOUND\_FLOWS\_MAX\_CREATION\_RATE | The maximum creation rate of inbound flows (traffic going into the VM) | Count |
| Azure VM | Network In Total | AZURE\_NETWORK\_IN\_TOT\_IN\_TOTAL | The number of bytes received on all network interfaces by the Virtual Machine(s) (Incoming Traffic) | Count |
| Azure VM | Network Out Total | AZURE\_NETWORK\_OUT\_TOTAL | The number of bytes out on all network interfaces by the Virtual Machine(s) (Outgoing Traffic) | Count |
| Azure VM | OS Disk Bandwidth Consumed Percentage | AZURE\_OS\_DISK\_BANDWIDTH\_CONSUMED\_PERCENTAGE | Percentage of operating system disk bandwidth consumed per minute | Percentage |
| Azure VM | OS Disk IOPS Consumed Percentage | AZURE\_OS\_DISK\_IO\_OPS\_CONSUMED\_PERCENTAGE | Percentage of operating system disk I/Os consumed per minute | Percentage |
| Azure VM | OS Disk Max Burst Bandwidth | AZURE\_OS\_DISK\_MAX\_BURST\_BANDWIDTH | Maximum bytes per second throughput OS Disk can achieve with bursting | Count |
| Azure VM | OS Disk Max Burst IOPS | AZURE\_OS\_DISK\_MAX\_BURST\_IOPS | Maximum IOPS OS Disk can achieve with bursting | Count |
| Azure VM | OS Disk Queue Depth | AZURE\_OS\_DISK\_QUEUE\_DEPTH | The number of disk requests waiting to be completed at a given point in time. | Count |
| Azure VM | OS Disk Read Bytes/sec | AZURE\_OS\_DISK\_READ\_BYTES\_SEC | Bytes/Sec read from a single disk during monitoring period for OS disk | Bytes |
| Azure VM | OS Disk Read Operations/Sec | AZURE\_OS\_DISK\_READ\_OPS\_SEC | Read IOPS from a single disk during monitoring period for OS disk | Count |
| Azure VM | OS Disk Target Bandwidth | AZURE\_OS\_DISK\_TARGET\_BANDWIDTH | Baseline bytes per second throughput OS Disk can achieve without bursting | Count |
| Azure VM | OS Disk Target IOPS | AZURE\_OS\_DISK\_TARGET\_IOPS | Baseline IOPS OS Disk can achieve without bursting | Count |
| Azure VM | OS Disk Used Burst BPS Credits Percentage | AZURE\_OS\_DISK\_USED\_BPS\_CREDITS\_PERCENTAGE | Percentage of OS Disk burst bandwidth credits used so far | Percentage |
| Azure VM | OS Disk Used Burst IO Credits Percentage | AZURE\_OS\_DISK\_USED\_IO\_CREDITS\_PERCENTAGE | Percentage of OS Disk burst I/O credits used so far | Percentage |
| Azure VM | OS Disk Write Bytes/sec | AZURE\_OS\_DISK\_WRITE\_BYTES\_SEC | Bytes/Sec written to a single disk during monitoring period for OS disk | Bytes |
| Azure VM | OS Disk Write Operations/Sec | AZURE\_OS\_DISK\_WRITE\_OPS\_SEC | Write IOPS from a single disk during monitoring period for OS disk | Count |
| Azure VM | Outbound Flows | AZURE\_OUTBOUND\_FLOWS | Outbound Flows are number of current flows in the outbound direction (traffic going out of the VM) | Count |
| Azure VM | Outbound Flows Maximum Creation Rate | AZURE\_OUTBOUND\_FLOWS\_MAX\_CREATION\_RATE | The maximum creation rate of outbound flows (traffic going out of the VM) | Count |
| Azure VM | Percentage CPU | AZURE\_PERCENTAGE\_CPU | The percentage of allocated compute units that are currently in use by the Virtual Machine(s) | Percentage |
| Azure VM | Premium Data Disk Cache Read Hit | AZURE\_PREMIUM\_DATA\_DISK\_CACHE\_READ\_HIT | Number of successful disk cache reads for premium data. | Count |
| Azure VM | Premium Data Disk Cache Read Miss | AZURE\_PREMIUM\_DATA\_DISK\_CACHE\_READ\_MISS | Number of unsuccessful disk cache reads for premium data. | Count |
| Azure VM | Premium OS Disk Cache Read Hit | AZURE\_PREMIUM\_OS\_DISK\_CACHE\_READ\_HIT | Number of successful disk cache reads for premium operating system (OS) data. | Count |
| Azure VM | Premium OS Disk Cache Read Miss | AZURE\_PREMIUM\_OS\_DISK\_CACHE\_READ\_MISS | Number of unsuccessful disk cache reads for premium OS data. | Count |
| Azure VM | VM Cached Bandwidth Consumed Percentage | AZURE\_VM\_CACHED\_BAN\_CONSUMED\_PERCENTAGE | Percentage of cached disk bandwidth consumed by the VM | Percentage |
| Azure VM | VM Cached IOPS Consumed Percentage | AZURE\_VM\_CACHED\_IO\_CONSUMED\_PERCENTAGE | Percentage of cached disk IOPS consumed by the VM | Percentage |
| Azure VM | VM Uncached Bandwidth Consumed Percentage | AZURE\_VM\_UNCACHED\_BAN\_CONSUMED\_PERCENTAGE | Percentage of uncached disk bandwidth consumed by the VM | Percentage |
| Azure VM | VM Uncached IOPS Consumed Percentage | AZURE\_VM\_UNCACHED\_IO\_CONSUMED\_PERCENTAGE | Percentage of uncached disk IOPS consumed by the VM | Percentage |
| Azure VM | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites](azure-connector-prerequisites.md)
-   [Installation and setup](setting-up-azure-connector.md)
-   [Supported technology](supported-technologies-azure-vm.md)
