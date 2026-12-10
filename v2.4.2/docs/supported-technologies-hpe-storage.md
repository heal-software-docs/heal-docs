---
title: "HPE Storage"
description: "HPE 3PAR storage support and script-based monitoring in HEAL."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.964Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5205a8e1-d7e9-4198-84c7-b3b7ebcc8f13"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | HPE Storage | 3PAR, StoreOnce |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

HPE Storage systems are monitored using scripts. HEAL’s Component Agent gathers various performance metrics and operational statistics from these systems and pushes the data to the HEAL platform.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| HPE Storage | Battery State | BATTERY\_STATE | indicates the current state of the device battery such as charging discharging or fully charged. | Count |
| HPE Storage | Battery Expired | BATTERY\_EXPIRED | indicates that the battery has reached the end of its useful life and needs to be replaced. | Count |
| HPE Storage | Battery Testing | BATTERY\_TESTING | measures the results of any battery tests performed on the device to ensure it is functioning correctly. | Count |
| HPE Storage | Virtual Volumes | VIRTUAL\_VOLUMES | Refers to logical volumes that are created by combining multiple physical volumes. | Count |
| HPE Storage | Volume Thin Provision | VOLUME\_THIN\_PROVISION | Indicates whether thin provisioning is enabled on a particular volume. | Count |
| HPE Storage | Volume Thin Deduplicated | VOLUME\_THIN\_DEDUPLICATED | Indicates whether thin deduplication is enabled on a particular volume. | Count |
| HPE Storage | Usage User | USAGE\_USER | The resource usage by a specific user. | Count |
| HPE Storage | Usage Snapshot | USAGE\_SNAPSHOT | A snapshot of resource usage at a particular point in time. | Count |
| HPE Storage | Total Space | TOTAL\_SPACE | The total amount of storage space used by the system. | Megabytes |
| HPE Storage | Free Space Percent | FREE\_SPACE\_PERCENT | the percentage of free space available on a disk. | Percentage |
| HPE Storage | Used Space Percent | USED\_SPACE\_PERCENT | The percentage of used space in a specific storage location. | Percentage |
| HPE Storage | Total Size | TOTAL\_SIZE | The total size of the system including all components. | Megabytes |
| HPE Storage | Used Size | USED\_SIZE | The amount of space used in a specific storage location. | Megabytes |
| HPE Storage | Free Size | FREE\_SIZE | amount of free storage space on a disk. | Megabytes |
| HPE Storage | Used Size Percent | USED\_SIZE\_PERCENT | The percentage of used disk space on the system. | Percentage |
| HPE Storage | Power State | POWER\_STATE | Shows Power status of nodes | Count |
| HPE Storage | Fan State | FAN\_STATE | The state of the server fan which can be normal or abnormal. | Count |
| HPE Storage | Node State | NODE\_STATE | Shows Availability of the Node | Count |
| HPE Storage | Curr Access | CURR\_ACCESS | Shows Current Accesses of each node in Read/write Mode | Count |
| HPE Storage | Curr Hit | CURR\_HIT | Shows Current Hits of each node in Read/write Mode | Count |
| HPE Storage | Curr Hit Perc | CURR\_HIT\_PERC | Shows Current Hit Percentage of each node in Read/write Mode | Percentage |
| HPE Storage | Total Access | TOTAL\_ACCESS | Shows Total Accesses of each node in Read/write Mode | Count |
| HPE Storage | Total Hit | TOTAL\_HIT | Shows Total Hits of each node in Read/write Mode | Count |
| HPE Storage | Total Hit Per | TOTAL\_HIT\_PER | Shows Total Hit Percentage of each node in Read/write Mode | Percentage |
| HPE Storage | Lock Blk | LOCK\_BLK | Shows Lock Blocks of each node in Read/write Mode | Count |
| HPE Storage | Free Queue | FREE\_QUEUE | the number of requests in the queue waiting to be processed. | Count |
| HPE Storage | Clean Queue | CLEAN\_QUEUE | number of clean requests in the queue. | Count |
| HPE Storage | User Proc Time Percent | USER\_PROC\_TIME\_PERCENT | The percentage of time spent on CPU processing user-level code. | Percentage |
| HPE Storage | Sys Proc Time Percent | SYS\_PROC\_TIME\_PERCENT | Percentage of system processing time used. | Percentage |
| HPE Storage | Idle Percent | IDLE\_PERCENT | Percentage of time that the CPU is idle. | Percentage |
| HPE Storage | Interrupts | INTERRUPTS | the number of interrupts handled by the operating system. | Count |
| HPE Storage | Cntxt Switches | CNTXT\_SWITCHES | number of context switches per second. | Count |
| HPE Storage | Ld Iops Curr | LD\_IOPS\_CURR | Shows Current IOPS of Logical Disk | PerSecond |
| HPE Storage | Ld Iops Avg | LD\_IOPS\_AVG | Shows Average IOPS of Logical Disk | PerSecond |
| HPE Storage | Ld Iops Max | LD\_IOPS\_MAX | Shows Maximum IOPS of Logical Disk | PerSecond |
| HPE Storage | Ld Kbytes Curr | LD\_KBYTES\_CURR | Shows Current Read/Write Rate in KB of LD | Kilobytes |
| HPE Storage | Ld Kbytes Avg | LD\_KBYTES\_AVG | Shows Average Read/Write Rate in KB of LD | Kilobytes |
| HPE Storage | Ld Kbytes Max | LD\_KBYTES\_MAX | Shows Maximum Read/Write Rate in KB of LD | Kilobytes |
| HPE Storage | Ld Service Time Curr | LD\_SERVICE\_TIME\_CURR | Shows Current Service Time of LD in ms | Milliseconds |
| HPE Storage | Ld Service Time Avg | LD\_SERVICE\_TIME\_AVG | Shows Average Service Time of LD in ms | Milliseconds |
| HPE Storage | Ld Iops Size Curr | LD\_IOPS\_SIZE\_CURR | Shows Current IOPS Size in KB of LD | Kilobytes |
| HPE Storage | Ld Iops Size Avg | LD\_IOPS\_SIZE\_AVG | Shows Average IOPS Size in KB of LD | Kilobytes |
| HPE Storage | Ld Queue Len | LD\_QUEUE\_LEN | Shows Logical Disks Queue Length | Count |
| HPE Storage | Pd Iops Curr | PD\_IOPS\_CURR | Shows Current IOPS of Physical Disk | PerSecond |
| HPE Storage | Pd Iops Avg | PD\_IOPS\_AVG | Shows Average IOPS of Physical Disk | PerSecond |
| HPE Storage | Pd Iops Max | PD\_IOPS\_MAX | Shows Maximum IOPS of Physical Disk | PerSecond |
| HPE Storage | Pd Kbytes Curr | PD\_KBYTES\_CURR | Shows Current Read/Write Rate in KB of PD | Kilobytes |
| HPE Storage | Pd Kbytes Avg | PD\_KBYTES\_AVG | Shows Average Read/Write Rate in KB of PD | Kilobytes |
| HPE Storage | Pd Kbytes Max | PD\_KBYTES\_MAX | Shows Maximum Read/Write Rate in KB of PD | Kilobytes |
| HPE Storage | Pd Service Time Curr | PD\_SERVICE\_TIME\_CURR | Shows Current Service Time of PD in ms | Milliseconds |
| HPE Storage | Pd Service Time Avg | PD\_SERVICE\_TIME\_AVG | Shows Average Service Time of PD in ms | Milliseconds |
| HPE Storage | Pd Iops Size Curr | PD\_IOPS\_SIZE\_CURR | Shows Current IOPS Size in KB of PD | Kilobytes |
| HPE Storage | Pd Iops Size Avg | PD\_IOPS\_SIZE\_AVG | Shows Average IOPS Size in KB of PD | Kilobytes |
| HPE Storage | Pd Queue Len | PD\_QUEUE\_LEN | Shows Physical Disks Queue Length | Count |
| HPE Storage | Vv Iops Curr | VV\_IOPS\_CURR | Shows the current number of I/O operations per second on a virtual volume. | PerSecond |
| HPE Storage | Vv Iops Avg | VV\_IOPS\_AVG | Represents the average number of I/O operations per second on a virtual volume. | PerSecond |
| HPE Storage | Vv Iops Max | VV\_IOPS\_MAX | Indicates the maximum number of I/O operations per second on a virtual volume. | PerSecond |
| HPE Storage | Vv Kbytes Curr | VV\_KBYTES\_CURR | Shows the current data transfer rate in kilobytes per second on a virtual volume. | Kilobytes |
| HPE Storage | Vv Kbytes Avg | VV\_KBYTES\_AVG | Represents the average data transfer rate in kilobytes per second on a virtual volume. | Kilobytes |
| HPE Storage | Vv Kbytes Max | VV\_KBYTES\_MAX | Indicates the maximum data transfer rate in kilobytes per second on a virtual volume. | Kilobytes |
| HPE Storage | Vv Service Time Curr | VV\_SERVICE\_TIME\_CURR | Shows the current service time in milliseconds for I/O operations on a virtual volume. | Milliseconds |
| HPE Storage | Vv Service Time Avg | VV\_SERVICE\_TIME\_AVG | Represents the average service time in milliseconds for I/O operations on a virtual volume. | Milliseconds |
| HPE Storage | Vv Iops Size Curr | VV\_IOPS\_SIZE\_CURR | Shows the current I/O size in kilobytes on a virtual volume. | Kilobytes |
| HPE Storage | Vv Iops Size Avg | VV\_IOPS\_SIZE\_AVG | Represents the average I/O size in kilobytes on a virtual volume. | Kilobytes |
| HPE Storage | Vv Queue Len | VV\_QUEUE\_LEN | Indicates the current length of the I/O queue on a virtual volume. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-hpe-storage.md)
