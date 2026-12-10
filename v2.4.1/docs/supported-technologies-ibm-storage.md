---
title: "IBM Storage"
description: "IBM Storage monitoring via IBM-provided scripts and the Component Agent."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.756Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dd5d2433-5bdd-4113-92b8-3e7f4c096e1d"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | IBM Storage | V7000 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of IBM Storage systems is done using custom scripts and tools provided by IBM. These scripts collect performance metrics and operational data, which are then gathered by HEAL’s Component Agent and sent to the HEAL platform for analysis.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| IBM Storage | Diskgroup Status | DISKGRP\_STATUS | Diskgroup status \[ online or offline \] | Number |
| IBM Storage | Total Capacity Of Disk Group | TOTAL\_CAPACITY | the total capacity of the disk group used by the system. | TerraBytes |
| IBM Storage | Used Capacity Of Disk Group | USED\_CAPACITY | Represents the amount of storage space in use in a particular disk group. | TerraBytes |
| IBM Storage | Free Capacity Of Disk Group | FREE\_CAPACITY | available space in the disk group for storage. | TerraBytes |
| IBM Storage | Used Percentage Of Disk Group | USED\_PERCENTAGE | Indicates the percentage of storage space used in a particular disk group. | Percentage |
| IBM Storage | Storage Mdisk Status | DRIVE\_STATUS | Status of the storage media disks in the system. | Number |
| IBM Storage | Storage Host Status | STORAGE\_HOST\_STATUS | Status of the storage host in the system. | Number |
| IBM Storage | Storage Node Status | STORAGE\_NODE\_STATUS | indicates the status of a storage node in the system. | Number |
| IBM Storage | Storage Total Drives | STORAGE\_TOTAL\_DRIVES | the total number of physical drives available for storage. | Number |
| IBM Storage | Storage Offline Drives | STORAGE\_OFFLINE\_DRIVES | the number of physical drives that are currently offline and not available for use. | Number |
| IBM Storage | Storage Online Drives | STORAGE\_ONLINE\_DRIVES | the number of physical drives that are currently online and available for use. | Number |
| IBM Storage | Storage Member Count | STORAGE\_MEMBER\_COUNT | the total number of storage members in the system. | Number |
| IBM Storage | Storage Spare Count | STORAGE\_SPARE\_COUNT | the number of spare drives available for use in case of drive failure. | Number |
| IBM Storage | Storage Battery Status | STORAGE\_BATTERY\_STATUS | the status of the battery backup system for the storage. | Number |
| IBM Storage | Storage Battery Eol Status | STORAGE\_BATTERY\_EOL\_STATUS | indicates whether the battery backup system has reached its end of life. | Number |
| IBM Storage | Storage Online Battery | STORAGE\_ONLINE\_BATTERY | the number of battery backup systems that are currently online and available for use. | Number |
| IBM Storage | Storage Total Battery | STORAGE\_TOTAL\_BATTERY | the total number of battery backup systems available for storage. | Number |
| IBM Storage | Storage Offline Battery | STORAGE\_OFFLINE\_BATTERY | the number of battery backup systems that are currently offline and not available for use. | Number |
| IBM Storage | Storage Pool Status | STORAGE\_POOL\_STATUS | indicates the status of a storage pool in the system. | Number |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-ibm-storage-component.md)
-   [Supported technology](supported-technologies-ibm-storage.md)
