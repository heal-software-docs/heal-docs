---
title: "HPE Storage"
description: "How HEAL monitors HPE 3PAR, StoreOnce and XP8 storage."
reading_time: 6
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:12:20.826Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5205a8e1-d7e9-4198-84c7-b3b7ebcc8f13"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Storage | HPE Storage | 3PAR, StoreOnce |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

HPE 3PAR and HPE StoreOnce systems are monitored using scripts. HEAL’s Component Agent gathers various performance metrics and operational statistics from these systems and pushes the data to the HEAL platform.

HPE XP8 arrays are a separate component, HPE XP8 Storage. The HPE Storage Connector, a HEAL connector, reads their KPIs from HPE XP Performance Advisor. See [HPE Storage — Prerequisites](prereq-storage-hpe.md) and [HPE XP8 Storage KPI reference](csv-kpi-reference-hpe-xp8-storage.md).

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| HPE Storage | Battery State | BATTERY\_STATE | State of the battery, for example charging, discharging or fully charged. | Count |
| HPE Storage | Battery Expired | BATTERY\_EXPIRED | Whether the battery has reached the end of its life and needs to be replaced. | Count |
| HPE Storage | Battery Testing | BATTERY\_TESTING | Result of the battery tests. | Count |
| HPE Storage | Virtual Volumes | VIRTUAL\_VOLUMES | Virtual volumes in the CPG. | Count |
| HPE Storage | Volume Thin Provision | VOLUME\_THIN\_PROVISION | Indicates whether thin provisioning is enabled on a particular volume. | Count |
| HPE Storage | Volume Thin Deduplicated | VOLUME\_THIN\_DEDUPLICATED | Indicates whether thin deduplication is enabled on a particular volume. | Count |
| HPE Storage | Usage User | USAGE\_USER | User space used in the CPG. | Count |
| HPE Storage | Usage Snapshot | USAGE\_SNAPSHOT | Snapshot space used in the CPG. | Count |
| HPE Storage | Total Space | TOTAL\_SPACE | Total space of the CPG. | Megabytes |
| HPE Storage | Free Space Percent | FREE\_SPACE\_PERCENT | Free space, as a percentage. | Percentage |
| HPE Storage | Used Space Percent | USED\_SPACE\_PERCENT | Used space, as a percentage. | Percentage |
| HPE Storage | Total Size | TOTAL\_SIZE | Total size of the logical disks. | Megabytes |
| HPE Storage | Used Size | USED\_SIZE | Used size of the logical disks. | Megabytes |
| HPE Storage | Free Size | FREE\_SIZE | Free size of the logical disks. | Megabytes |
| HPE Storage | Used Size Percent | USED\_SIZE\_PERCENT | Used size, as a percentage of the total size. | Percentage |
| HPE Storage | Power State | POWER\_STATE | Power status of the nodes. | Count |
| HPE Storage | Fan State | FAN\_STATE | State of the fans: normal or abnormal. | Count |
| HPE Storage | Node State | NODE\_STATE | Availability of the node. | Count |
| HPE Storage | Curr Access | CURR\_ACCESS | Current cache accesses of each node, for reads and writes. | Count |
| HPE Storage | Curr Hit | CURR\_HIT | Current cache hits of each node, for reads and writes. | Count |
| HPE Storage | Curr Hit Perc | CURR\_HIT\_PERC | Current cache hit percentage of each node, for reads and writes. | Percentage |
| HPE Storage | Total Access | TOTAL\_ACCESS | Total cache accesses of each node, for reads and writes. | Count |
| HPE Storage | Total Hit | TOTAL\_HIT | Total cache hits of each node, for reads and writes. | Count |
| HPE Storage | Total Hit Per | TOTAL\_HIT\_PER | Total cache hit percentage of each node, for reads and writes. | Percentage |
| HPE Storage | Lock Blk | LOCK\_BLK | Locked cache blocks of each node, for reads and writes. | Count |
| HPE Storage | Free Queue | FREE\_QUEUE | Requests in the free queue. | Count |
| HPE Storage | Clean Queue | CLEAN\_QUEUE | Requests in the clean queue. | Count |
| HPE Storage | User Proc Time Percent | USER\_PROC\_TIME\_PERCENT | The percentage of time spent on CPU processing user-level code. | Percentage |
| HPE Storage | Sys Proc Time Percent | SYS\_PROC\_TIME\_PERCENT | Percentage of system processing time used. | Percentage |
| HPE Storage | Idle Percent | IDLE\_PERCENT | Percentage of time that the CPU is idle. | Percentage |
| HPE Storage | Interrupts | INTERRUPTS | The number of interrupts handled by the operating system. | Count |
| HPE Storage | Cntxt Switches | CNTXT\_SWITCHES | Number of context switches per second. | Count |
| HPE Storage | Ld Iops Curr | LD\_IOPS\_CURR | Current I/O operations per second of the logical disk. | Per second |
| HPE Storage | Ld Iops Avg | LD\_IOPS\_AVG | Average I/O operations per second of the logical disk. | Per second |
| HPE Storage | Ld Iops Max | LD\_IOPS\_MAX | Maximum I/O operations per second of the logical disk. | Per second |
| HPE Storage | Ld Kbytes Curr | LD\_KBYTES\_CURR | Current data transfer rate of the logical disk. | Kilobytes |
| HPE Storage | Ld Kbytes Avg | LD\_KBYTES\_AVG | Average data transfer rate of the logical disk. | Kilobytes |
| HPE Storage | Ld Kbytes Max | LD\_KBYTES\_MAX | Maximum data transfer rate of the logical disk. | Kilobytes |
| HPE Storage | Ld Service Time Curr | LD\_SERVICE\_TIME\_CURR | Current service time of the I/O requests of the logical disk. | Milliseconds |
| HPE Storage | Ld Service Time Avg | LD\_SERVICE\_TIME\_AVG | Average service time of the I/O requests of the logical disk. | Milliseconds |
| HPE Storage | Ld Iops Size Curr | LD\_IOPS\_SIZE\_CURR | Current I/O size of the logical disk. | Kilobytes |
| HPE Storage | Ld Iops Size Avg | LD\_IOPS\_SIZE\_AVG | Average I/O size of the logical disk. | Kilobytes |
| HPE Storage | Ld Queue Len | LD\_QUEUE\_LEN | I/O queue length of the logical disk. | Count |
| HPE Storage | Pd Iops Curr | PD\_IOPS\_CURR | Current I/O operations per second of the physical disk. | Per second |
| HPE Storage | Pd Iops Avg | PD\_IOPS\_AVG | Average I/O operations per second of the physical disk. | Per second |
| HPE Storage | Pd Iops Max | PD\_IOPS\_MAX | Maximum I/O operations per second of the physical disk. | Per second |
| HPE Storage | Pd Kbytes Curr | PD\_KBYTES\_CURR | Current data transfer rate of the physical disk. | Kilobytes |
| HPE Storage | Pd Kbytes Avg | PD\_KBYTES\_AVG | Average data transfer rate of the physical disk. | Kilobytes |
| HPE Storage | Pd Kbytes Max | PD\_KBYTES\_MAX | Maximum data transfer rate of the physical disk. | Kilobytes |
| HPE Storage | Pd Service Time Curr | PD\_SERVICE\_TIME\_CURR | Current service time of the I/O requests of the physical disk. | Milliseconds |
| HPE Storage | Pd Service Time Avg | PD\_SERVICE\_TIME\_AVG | Average service time of the I/O requests of the physical disk. | Milliseconds |
| HPE Storage | Pd Iops Size Curr | PD\_IOPS\_SIZE\_CURR | Current I/O size of the physical disk. | Kilobytes |
| HPE Storage | Pd Iops Size Avg | PD\_IOPS\_SIZE\_AVG | Average I/O size of the physical disk. | Kilobytes |
| HPE Storage | Pd Queue Len | PD\_QUEUE\_LEN | I/O queue length of the physical disk. | Count |
| HPE Storage | Vv Iops Curr | VV\_IOPS\_CURR | Current I/O operations per second of the virtual volume. | Per second |
| HPE Storage | Vv Iops Avg | VV\_IOPS\_AVG | Average I/O operations per second of the virtual volume. | Per second |
| HPE Storage | Vv Iops Max | VV\_IOPS\_MAX | Maximum I/O operations per second of the virtual volume. | Per second |
| HPE Storage | Vv Kbytes Curr | VV\_KBYTES\_CURR | Current data transfer rate of the virtual volume. | Kilobytes |
| HPE Storage | Vv Kbytes Avg | VV\_KBYTES\_AVG | Average data transfer rate of the virtual volume. | Kilobytes |
| HPE Storage | Vv Kbytes Max | VV\_KBYTES\_MAX | Maximum data transfer rate of the virtual volume. | Kilobytes |
| HPE Storage | Vv Service Time Curr | VV\_SERVICE\_TIME\_CURR | Current service time of the I/O requests of the virtual volume. | Milliseconds |
| HPE Storage | Vv Service Time Avg | VV\_SERVICE\_TIME\_AVG | Average service time of the I/O requests of the virtual volume. | Milliseconds |
| HPE Storage | Vv Iops Size Curr | VV\_IOPS\_SIZE\_CURR | Current I/O size of the virtual volume. | Kilobytes |
| HPE Storage | Vv Iops Size Avg | VV\_IOPS\_SIZE\_AVG | Average I/O size of the virtual volume. | Kilobytes |
| HPE Storage | Vv Queue Len | VV\_QUEUE\_LEN | I/O queue length of the virtual volume. | Count |
| HPE Storage | Configured Storage Bytes | HPE\_SO\_LS\_O\_CONFIGURED\_STORAGE\_BYTES | Total configured storage capacity available in the appliance. | Bytes |
| HPE Storage | Used Bytes | HPE\_SO\_LS\_O\_USED\_BYTES | Total physical storage currently used in the appliance. | Bytes |
| HPE Storage | Free Bytes | HPE\_SO\_LS\_O\_FREE\_BYTES | Remaining free storage available in the appliance. | Bytes |
| HPE Storage | Max Capacity Bytes | HPE\_SO\_LS\_O\_MAX\_CAPACITY\_BYTES | Maximum storage capacity supported by the appliance. | Bytes |
| HPE Storage | Capacity Licensed Bytes | HPE\_SO\_LS\_O\_CAPACITY\_LICENSED\_BYTES | Storage capacity licensed for use on the appliance. | Bytes |
| HPE Storage | UnConfigured Storage Bytes | HPE\_SO\_LS\_O\_UNCONFIGURED\_STORAGE\_BYTES | Storage capacity installed but not configured for use. | Bytes |
| HPE Storage | Data DiskUtilisation Percent | HPS\_SO\_DS\_METRICS\_DATA\_DUP | Backend disk utilization percentage across the storage system. | Percentage |
| HPE Storage | Cpu Total | HPS\_SO\_DS\_METRICS\_CPU\_TOTAL | Total CPU utilization of the storage appliance. | Percentage |
| HPE Storage | Memory Used Percent | HPS\_SO\_DS\_METRICS\_MEMORY\_USED\_PER | Percentage of physical memory used by the appliance. | Percentage |
| HPE Storage | Memory Total Physical | HPS\_SO\_DS\_METRICS\_MEMRORY\_TOTAL\_PHYSICAL | Total physical memory available in the appliance. | Bytes |
| HPE Storage | Total Active Sessions | HPS\_SO\_DS\_TOTAL\_ACTIVE\_SESSIONS | Total number of active backup or data sessions currently running. | Count |
| HPE Storage | Catalyst Data Job Sessions | HPS\_SO\_DS\_CATALYST\_DJS | Number of active Catalyst backup sessions. | Count |
| HPE Storage | NAS Num Dedupe Sessions | HPS\_SO\_DS\_NAS\_NDS | Number of active NAS deduplication sessions. | Count |
| HPE Storage | VTL Num Active Sessions | HPS\_SO\_DS\_VTL\_NAS | Number of active virtual tape library sessions. | Count |
| HPE Storage | Catalyst Inbound Copy Job Sessions | HPS\_SO\_DS\_CATALYST\_ICJS | Number of active inbound Catalyst replication sessions. | Count |
| HPE Storage | Catalyst Outbound Copy Job Sessions | HPS\_SO\_DS\_CATALYST\_OCJS | Number of active outbound Catalyst replication sessions. | Count |
| HPE Storage | Max Streams Limit | HPS\_SO\_DS\_MAX\_STREAMS\_LIMIT | Maximum number of concurrent backup streams supported by the appliance. | Count |
| HPE Storage | Dedupe Ratio | HPS\_SO\_DS\_DEDUPE\_RATION | Data deduplication ratio achieved by the appliance. | Ratio |
| HPE Storage | Capacity Saved Bytes | HPS\_SO\_DS\_CAPACITY\_SAVED\_BYTES | Amount of storage capacity saved due to deduplication. | Bytes |
| HPE Storage | Capacity Saved Percent | HPS\_SO\_DS\_CAPACITY\_SAVED\_PER | Percentage of storage saved due to deduplication. | Percentage |
| HPE Storage | Overall Dedupe Ratio | HPS\_SO\_DS\_OVERALL\_DR | Overall deduplication ratio across the appliance federation. | Ratio |
| HPE Storage | Overall Capacity Saved Bytes | HPS\_SO\_DS\_OVERALL\_CSB | Total storage capacity saved across the federation due to deduplication. | Bytes |
| HPE Storage | Overall Capacity Saved Percent | HPS\_SO\_DS\_OVERALL\_CSP | Percentage of capacity saved across all appliances. | Percentage |
| HPE Storage | SystemHealthSummary Num Ok | HPS\_SO\_DS\_SHS\_NUM\_OK | Number of systems reporting healthy status in the storage federation. | Count |
| HPE Storage | SystemHealthSummary Num Warning | HPS\_SO\_DS\_SHS\_NUM\_WARNING | Number of systems reporting warning state in the storage federation. | Count |
| HPE Storage | SystemHealthSummary Num Critical | HPS\_SO\_DS\_SHS\_NUM\_CRITICAL | Number of systems reporting critical health state in the storage federation. | Count |
| HPE Storage | CatStoresSummary Num Ok | HPS\_SO\_DS\_CSS\_NUM\_OK | Number of Catalyst stores operating normally. | Count |
| HPE Storage | CatStoresSummary Num Warning | HPS\_SO\_DS\_CSS\_NUM\_WARNING | Number of Catalyst stores reporting warning status. | Count |
| HPE Storage | CatStoresSummary Num Critical | HPS\_SO\_DS\_CSS\_NUM\_CRITICAL | Number of Catalyst stores reporting critical issues. | Count |
| HPE Storage | NAS SharesSummary Num Ok | HPS\_SO\_DS\_NSS\_NUM\_OK | Number of NAS shares operating normally. | Count |
| HPE Storage | NAS SharesSummary Num Warning | HPS\_SO\_DS\_NSS\_NUM\_WARNING | Number of NAS shares reporting warning state. | Count |
| HPE Storage | NAS SharesSummary Num Critical | HPS\_SO\_DS\_NSS\_NUM\_CRITICAL | Number of NAS shares reporting critical issues. | Count |
| HPE Storage | Virtual LibrariesSummary Num Ok | HPS\_SO\_DS\_VLS\_NUM\_OK | Number of Virtual Tape Library instances operating normally. | Count |
| HPE Storage | Virtual LibrariesSummary Num Warning | HPS\_SO\_DS\_VLS\_NUM\_WARNING | Number of Virtual Tape Libraries reporting warning state. | Count |
| HPE Storage | Virtual LibrariesSummary Num Critical | HPS\_SO\_DS\_VLS\_NUM\_CRITICAL | Number of Virtual Tape Libraries reporting critical issues. | Count |
| HPE Storage | Overall DiskBytes | HPS\_SO\_DS\_OVERALL\_DISK\_BYTES | Total physical disk space consumed across the system. | Bytes |
| HPE Storage | Overall UserBytes | HPS\_SO\_DS\_OVERALL\_USER\_BYTES | Logical user data stored before deduplication. | Bytes |
| HPE Storage | Overall Local Capacity Bytes | HPS\_SO\_DS\_OVERALL\_LOCAL\_CAPACITY\_BYTES | Total local storage capacity across the appliance federation. | Bytes |
| HPE Storage | Overall Local Free Bytes | HPS\_SO\_DS\_OVERALL\_LOCAL\_FREE\_BYTES | Free storage capacity available across all appliances. | Bytes |
| HPE Storage | Overall Local Disk Bytes | HPS\_SO\_DS\_OVERALL\_LOCAL\_DISK\_BYTES | Total physical disk usage across appliances. | Bytes |
| HPE Storage | No. Source Jobs | HPS\_SO\_DS\_REP\_NO\_SOURCE\_JOBS | Number of replication jobs sending data to other appliances. | Count |
| HPE Storage | No. Target Jobs | HPS\_SO\_DS\_REP\_NO\_TARGET\_JOBS | Number of replication jobs receiving data from other appliances. | Count |
| HPE Storage | No. Connected Source Appliances | HPS\_SO\_DS\_REP\_NO\_CONN\_SRC\_APPLIANCES | Number of source appliances connected for replication. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-hpe-storage.md)
-   [HPE Storage — Prerequisites](prereq-storage-hpe.md)
-   [HPE XP8 Storage KPI reference](csv-kpi-reference-hpe-xp8-storage.md)
