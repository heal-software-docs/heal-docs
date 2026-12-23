---
title: "HPE Storage — Prerequisites"
description: "Accounts, API access and ports for HPE 3PAR, StoreOnce and XP8."
reading_time: 12
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:51.620Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "84bd419a-0fd3-470c-97d5-0df3c0a9f9d8"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

HEAL monitors HPE storage systems:

-   **HPE 3PAR:** hardware health (batteries, power, fans and nodes), capacity of the common provisioning groups and logical disks, cache, controller CPU, and I/O performance of physical disks, logical disks and virtual volumes.
-   **HPE StoreOnce:** capacity, deduplication efficiency, backup sessions (Catalyst, NAS and virtual tape library), health of the appliances, Catalyst stores, NAS shares and virtual tape libraries, replication jobs, and the CPU and memory of the appliance.
-   **HPE XP8:** availability of the hardware components, MP blade and cache partition use, pools, ports and port errors, and host I/O.

## Supported versions {#supported-versions}

HPE 3PAR, HPE StoreOnce and HPE XP8.

## How HEAL collects the data {#how-heal-collects-the-data}

HEAL uses two methods, depending on the storage system:

| Storage system | Collected by | Source of the data | HEAL component |
| --- | --- | --- | --- |
| HPE XP8 | HPE Storage Connector (a HEAL connector) | REST API of HPE XP Performance Advisor | HPE XP8 Storage |
| HPE 3PAR, HPE StoreOnce | Collection scripts run by the Component Agent | Management interface of each storage system | HPE Storage |

The HPE Storage Connector runs as a container on a HEAL server. It signs in to Performance Advisor, reads the performance, capacity and hardware status of each array, converts the values to HEAL KPIs and sends them to HEAL. It does not connect to the arrays, and nothing is installed on them.

The performance KPIs of HPE 3PAR report current, average and maximum values.

## Prerequisites {#prerequisites}

### HPE XP8 {#hpe-xp8}

-   HPE XP Performance Advisor, collecting data from every array that HEAL will monitor.
-   The address of the Performance Advisor server and the port of its REST API, for example `https://pa-server.example.com:443`.
-   A Performance Advisor user name and password for HEAL, with access to the REST API. The connector only reads data.
-   The serial number of each array in scope.
-   A network path from the HEAL server that runs the connector to the Performance Advisor server: 443/TCP for HTTPS, or the port that the REST API uses.
-   If Performance Advisor uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.
-   A HEAL server to run the connector, with 2 GB of memory and 2,000 MHz of CPU free.
-   Four exports from the Performance Advisor REST API, described below.

HEAL builds its list of arrays, hosts, ports, pools and MP blades from the four exports. Save the JSON response of each endpoint to a file:

| Export | REST API endpoint | What it contains |
| --- | --- | --- |
| Array details | `/pa/REST/api/data/arrayDetails` | Serial number, type, SVP IP address and microcode version of each array |
| Hosts | `/pa/REST/api/perf/hostview` | The hosts that use each array |
| LUNs | `/pa/REST/api/perf/lun` | Host, port, LDEV and host group of each LUN |
| LDEVs | `/pa/REST/api/conf/ldev` | RAID group, MP blade and cache partition (CLPR) of each LDEV |

To check the account and the network path, run this command from the HEAL server and enter the password when asked. The response contains a session token (`SESSIONTOKEN`).

```bash
curl -i -u <user name> https://<server>:<port>/pa/REST/api/auth
```

### HPE 3PAR and HPE StoreOnce {#hpe-3par-and-hpe-storeonce}

-   The storage systems in scope: name, model, management IP address and operating system or firmware version.
-   A read-only account on each system for HEAL, for example a user with the `browse` role on HPE 3PAR.
-   For command-line collection, as used for HPE 3PAR: SSH (22/TCP) from the HEAL server that runs the Component Agent to the management IP address, and the `sshpass` utility on that server.
-   For REST API collection: the API endpoint of each system, and HTTPS from the HEAL server to it (443/TCP, or the API port).
-   If the device uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.

## Setup {#setup}

### Set up HPE XP8 {#set-up-hpe-xp8}

1.  Create the Performance Advisor user for HEAL and open the network path.
2.  Save the four exports.
3.  In HEAL Control Center, create a component instance (HPE XP8 Storage) for each array.
4.  Give the HEAL team that installs the connector the exports, the address of Performance Advisor and the account. They load the list of arrays and start the connector, as described in [Setting Up HPE Storage Connector](setting-up-hpe-storage-connector.md).
5.  Check that the KPIs of each array appear in HEAL, then set thresholds, for example for pool usage, response time and hardware availability.

**Note:** The connector reports only the hosts, ports, pools and MP blades in its list. When they change, save the four exports again so that the list can be updated.

### Set up HPE 3PAR and HPE StoreOnce {#set-up-hpe-3par-and-hpe-storeonce}

1.  Create the read-only account on each storage system.
2.  Open the port from the HEAL server to each storage system.
3.  In HEAL Control Center, add each storage system as a component instance (HPE Storage) with its address, port, user name and password.
4.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
5.  Install the agent on the HEAL server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Remote Data Collection from Component Agent](ca-guide-remote-data-collection-from-component-agent.md).
6.  Check that the KPIs appear in HEAL, then set thresholds, for example for capacity, hardware state and service time.

## KPIs collected {#kpis-collected}

| KPI group | KPIs | Examples |
| --- | --- | --- |
| 3PAR: Batteries | 3 | Battery State, Battery Expired, Battery Testing |
| 3PAR: Power and fans | 2 | Power State, Fan State |
| 3PAR: Nodes | 1 | Node State |
| 3PAR: Common provisioning groups (CPGs) | 8 | Virtual Volumes, Volume Thin Provision, Volume Thin Deduplicated |
| 3PAR: Logical disk capacity | 4 | Total Size, Used Size, Free Size |
| 3PAR: Cache | 9 | Curr Access, Curr Hit, Curr Hit Perc |
| 3PAR: Controller CPU | 5 | User Proc Time Percent, Sys Proc Time Percent, Idle Percent |
| 3PAR: Logical disk I/O | 11 | Ld Iops Curr, Ld Iops Avg, Ld Iops Max |
| 3PAR: Physical disk I/O | 11 | Pd Iops Curr, Pd Iops Avg, Pd Iops Max |
| 3PAR: Virtual volume I/O | 11 | Vv Iops Curr, Vv Iops Avg, Vv Iops Max |
| StoreOnce: Capacity | 12 | Configured Storage Bytes, Used Bytes, Free Bytes |
| StoreOnce: Performance | 3 | Cpu Total, Memory Used Percent, Memory Total Physical |
| StoreOnce: Backup activity | 10 | Total Active Sessions, Catalyst Data Job Sessions, NAS Num Dedupe Sessions |
| StoreOnce: Efficiency | 6 | Dedupe Ratio, Capacity Saved Bytes, Capacity Saved Percent |
| StoreOnce: Health | 3 | SystemHealthSummary Num Ok, SystemHealthSummary Num Warning, SystemHealthSummary Num Critical |
| StoreOnce: Storage services | 6 | NAS SharesSummary Num Ok, NAS SharesSummary Num Warning, NAS SharesSummary Num Critical |
| StoreOnce: Replication | 3 | No. Source Jobs, No. Target Jobs, No. Connected Source Appliances |
| XP8: Availability | 13 | MP Blade Availability, CSW Availability, Cache Memory Availability |
| XP8: Host I/O | 11 | Read IOPS, Write IOPS, Total IOPS |
| XP8: MP blades and cache partitions | 5 | MP blade utilization, Avg CLPR Usage, Max CLPR Usage |
| XP8: Pools | 7 | Usage Rate, Free Capacity, Used Capacity |
| XP8: Ports | 9 | Average IOPs, Average MBPs, Read IOPs |
| XP8: Port errors | 10 | Bad CRC Count, Bad Received Character Count, Discarded Frame Count |

HPE Storage component, HPE 3PAR (65 KPIs):

### 3PAR: Batteries (3) {#3par-batteries-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Battery State | `BATTERY_STATE` | Count | State of the battery, for example charging, discharging or fully charged. |
| Battery Expired | `BATTERY_EXPIRED` | Count | Whether the battery has reached the end of its life and needs to be replaced. |
| Battery Testing | `BATTERY_TESTING` | Count | Result of the battery tests. |

### 3PAR: Power and fans (2) {#3par-power-and-fans-2}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Power State | `POWER_STATE` | Count | Power status of the nodes. |
| Fan State | `FAN_STATE` | Count | State of the fans: normal or abnormal. |

### 3PAR: Nodes (1) {#3par-nodes-1}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node State | `NODE_STATE` | Count | Availability of the node. |

### 3PAR: Common provisioning groups (CPGs) (8) {#3par-common-provisioning-groups-cpgs-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Virtual Volumes | `VIRTUAL_VOLUMES` | Count | Virtual volumes in the CPG. |
| Volume Thin Provision | `VOLUME_THIN_PROVISION` | Count | Indicates whether thin provisioning is enabled on a particular volume. |
| Volume Thin Deduplicated | `VOLUME_THIN_DEDUPLICATED` | Count | Indicates whether thin deduplication is enabled on a particular volume. |
| Usage User | `USAGE_USER` | Count | User space used in the CPG. |
| Usage Snapshot | `USAGE_SNAPSHOT` | Count | Snapshot space used in the CPG. |
| Total Space | `TOTAL_SPACE` | Megabytes | Total space of the CPG. |
| Free Space Percent | `FREE_SPACE_PERCENT` | Percentage | Free space, as a percentage. |
| Used Space Percent | `USED_SPACE_PERCENT` | Percentage | Used space, as a percentage. |

### 3PAR: Logical disk capacity (4) {#3par-logical-disk-capacity-4}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Size | `TOTAL_SIZE` | Megabytes | Total size of the logical disks. |
| Used Size | `USED_SIZE` | Megabytes | Used size of the logical disks. |
| Free Size | `FREE_SIZE` | Megabytes | Free size of the logical disks. |
| Used Size Percent | `USED_SIZE_PERCENT` | Percentage | Used size, as a percentage of the total size. |

### 3PAR: Cache (9) {#3par-cache-9}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Curr Access | `CURR_ACCESS` | Count | Current cache accesses of each node, for reads and writes. |
| Curr Hit | `CURR_HIT` | Count | Current cache hits of each node, for reads and writes. |
| Curr Hit Perc | `CURR_HIT_PERC` | Percentage | Current cache hit percentage of each node, for reads and writes. |
| Total Access | `TOTAL_ACCESS` | Count | Total cache accesses of each node, for reads and writes. |
| Total Hit | `TOTAL_HIT` | Count | Total cache hits of each node, for reads and writes. |
| Total Hit Per | `TOTAL_HIT_PER` | Percentage | Total cache hit percentage of each node, for reads and writes. |
| Lock Blk | `LOCK_BLK` | Count | Locked cache blocks of each node, for reads and writes. |
| Free Queue | `FREE_QUEUE` | Count | Requests in the free queue. |
| Clean Queue | `CLEAN_QUEUE` | Count | Requests in the clean queue. |

### 3PAR: Controller CPU (5) {#3par-controller-cpu-5}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| User Proc Time Percent | `USER_PROC_TIME_PERCENT` | Percentage | The percentage of time spent on CPU processing user-level code. |
| Sys Proc Time Percent | `SYS_PROC_TIME_PERCENT` | Percentage | Percentage of system processing time used. |
| Idle Percent | `IDLE_PERCENT` | Percentage | Percentage of time that the CPU is idle. |
| Interrupts | `INTERRUPTS` | Count | The number of interrupts handled by the operating system. |
| Cntxt Switches | `CNTXT_SWITCHES` | Count | Number of context switches per second. |

### 3PAR: Logical disk I/O (11) {#3par-logical-disk-i-o-11}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ld Iops Curr | `LD_IOPS_CURR` | Per second | Current I/O operations per second of the logical disk. |
| Ld Iops Avg | `LD_IOPS_AVG` | Per second | Average I/O operations per second of the logical disk. |
| Ld Iops Max | `LD_IOPS_MAX` | Per second | Maximum I/O operations per second of the logical disk. |
| Ld Kbytes Curr | `LD_KBYTES_CURR` | Kilobytes | Current data transfer rate of the logical disk. |
| Ld Kbytes Avg | `LD_KBYTES_AVG` | Kilobytes | Average data transfer rate of the logical disk. |
| Ld Kbytes Max | `LD_KBYTES_MAX` | Kilobytes | Maximum data transfer rate of the logical disk. |
| Ld Service Time Curr | `LD_SERVICE_TIME_CURR` | Milliseconds | Current service time of the I/O requests of the logical disk. |
| Ld Service Time Avg | `LD_SERVICE_TIME_AVG` | Milliseconds | Average service time of the I/O requests of the logical disk. |
| Ld Iops Size Curr | `LD_IOPS_SIZE_CURR` | Kilobytes | Current I/O size of the logical disk. |
| Ld Iops Size Avg | `LD_IOPS_SIZE_AVG` | Kilobytes | Average I/O size of the logical disk. |
| Ld Queue Len | `LD_QUEUE_LEN` | Count | I/O queue length of the logical disk. |

### 3PAR: Physical disk I/O (11) {#3par-physical-disk-i-o-11}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Pd Iops Curr | `PD_IOPS_CURR` | Per second | Current I/O operations per second of the physical disk. |
| Pd Iops Avg | `PD_IOPS_AVG` | Per second | Average I/O operations per second of the physical disk. |
| Pd Iops Max | `PD_IOPS_MAX` | Per second | Maximum I/O operations per second of the physical disk. |
| Pd Kbytes Curr | `PD_KBYTES_CURR` | Kilobytes | Current data transfer rate of the physical disk. |
| Pd Kbytes Avg | `PD_KBYTES_AVG` | Kilobytes | Average data transfer rate of the physical disk. |
| Pd Kbytes Max | `PD_KBYTES_MAX` | Kilobytes | Maximum data transfer rate of the physical disk. |
| Pd Service Time Curr | `PD_SERVICE_TIME_CURR` | Milliseconds | Current service time of the I/O requests of the physical disk. |
| Pd Service Time Avg | `PD_SERVICE_TIME_AVG` | Milliseconds | Average service time of the I/O requests of the physical disk. |
| Pd Iops Size Curr | `PD_IOPS_SIZE_CURR` | Kilobytes | Current I/O size of the physical disk. |
| Pd Iops Size Avg | `PD_IOPS_SIZE_AVG` | Kilobytes | Average I/O size of the physical disk. |
| Pd Queue Len | `PD_QUEUE_LEN` | Count | I/O queue length of the physical disk. |

### 3PAR: Virtual volume I/O (11) {#3par-virtual-volume-i-o-11}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Vv Iops Curr | `VV_IOPS_CURR` | Per second | Current I/O operations per second of the virtual volume. |
| Vv Iops Avg | `VV_IOPS_AVG` | Per second | Average I/O operations per second of the virtual volume. |
| Vv Iops Max | `VV_IOPS_MAX` | Per second | Maximum I/O operations per second of the virtual volume. |
| Vv Kbytes Curr | `VV_KBYTES_CURR` | Kilobytes | Current data transfer rate of the virtual volume. |
| Vv Kbytes Avg | `VV_KBYTES_AVG` | Kilobytes | Average data transfer rate of the virtual volume. |
| Vv Kbytes Max | `VV_KBYTES_MAX` | Kilobytes | Maximum data transfer rate of the virtual volume. |
| Vv Service Time Curr | `VV_SERVICE_TIME_CURR` | Milliseconds | Current service time of the I/O requests of the virtual volume. |
| Vv Service Time Avg | `VV_SERVICE_TIME_AVG` | Milliseconds | Average service time of the I/O requests of the virtual volume. |
| Vv Iops Size Curr | `VV_IOPS_SIZE_CURR` | Kilobytes | Current I/O size of the virtual volume. |
| Vv Iops Size Avg | `VV_IOPS_SIZE_AVG` | Kilobytes | Average I/O size of the virtual volume. |
| Vv Queue Len | `VV_QUEUE_LEN` | Count | I/O queue length of the virtual volume. |

HPE Storage component, HPE StoreOnce (43 KPIs):

### StoreOnce: Capacity (12) {#storeonce-capacity-12}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Configured Storage Bytes | `HPE_SO_LS_O_CONFIGURED_STORAGE_BYTES` | Bytes | Total configured storage capacity available in the appliance. |
| Used Bytes | `HPE_SO_LS_O_USED_BYTES` | Bytes | Total physical storage currently used in the appliance. |
| Free Bytes | `HPE_SO_LS_O_FREE_BYTES` | Bytes | Remaining free storage available in the appliance. |
| Max Capacity Bytes | `HPE_SO_LS_O_MAX_CAPACITY_BYTES` | Bytes | Maximum storage capacity supported by the appliance. |
| Capacity Licensed Bytes | `HPE_SO_LS_O_CAPACITY_LICENSED_BYTES` | Bytes | Storage capacity licensed for use on the appliance. |
| UnConfigured Storage Bytes | `HPE_SO_LS_O_UNCONFIGURED_STORAGE_BYTES` | Bytes | Storage capacity installed but not configured for use. |
| Data DiskUtilisation Percent | `HPS_SO_DS_METRICS_DATA_DUP` | Percentage | Backend disk utilization percentage across the storage system. |
| Overall DiskBytes | `HPS_SO_DS_OVERALL_DISK_BYTES` | Bytes | Total physical disk space consumed across the system. |
| Overall UserBytes | `HPS_SO_DS_OVERALL_USER_BYTES` | Bytes | Logical user data stored before deduplication. |
| Overall Local Capacity Bytes | `HPS_SO_DS_OVERALL_LOCAL_CAPACITY_BYTES` | Bytes | Total local storage capacity across the appliance federation. |
| Overall Local Free Bytes | `HPS_SO_DS_OVERALL_LOCAL_FREE_BYTES` | Bytes | Free storage capacity available across all appliances. |
| Overall Local Disk Bytes | `HPS_SO_DS_OVERALL_LOCAL_DISK_BYTES` | Bytes | Total physical disk usage across appliances. |

### StoreOnce: Performance (3) {#storeonce-performance-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cpu Total | `HPS_SO_DS_METRICS_CPU_TOTAL` | Percentage | Total CPU utilization of the storage appliance. |
| Memory Used Percent | `HPS_SO_DS_METRICS_MEMORY_USED_PER` | Percentage | Percentage of physical memory used by the appliance. |
| Memory Total Physical | `HPS_SO_DS_METRICS_MEMRORY_TOTAL_PHYSICAL` | Bytes | Total physical memory available in the appliance. |

### StoreOnce: Backup activity (10) {#storeonce-backup-activity-10}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Active Sessions | `HPS_SO_DS_TOTAL_ACTIVE_SESSIONS` | Count | Total number of active backup or data sessions currently running. |
| Catalyst Data Job Sessions | `HPS_SO_DS_CATALYST_DJS` | Count | Number of active Catalyst backup sessions. |
| NAS Num Dedupe Sessions | `HPS_SO_DS_NAS_NDS` | Count | Number of active NAS deduplication sessions. |
| VTL Num Active Sessions | `HPS_SO_DS_VTL_NAS` | Count | Number of active virtual tape library sessions. |
| Catalyst Inbound Copy Job Sessions | `HPS_SO_DS_CATALYST_ICJS` | Count | Number of active inbound Catalyst replication sessions. |
| Catalyst Outbound Copy Job Sessions | `HPS_SO_DS_CATALYST_OCJS` | Count | Number of active outbound Catalyst replication sessions. |
| Max Streams Limit | `HPS_SO_DS_MAX_STREAMS_LIMIT` | Count | Maximum number of concurrent backup streams supported by the appliance. |
| CatStoresSummary Num Ok | `HPS_SO_DS_CSS_NUM_OK` | Count | Number of Catalyst stores operating normally. |
| CatStoresSummary Num Warning | `HPS_SO_DS_CSS_NUM_WARNING` | Count | Number of Catalyst stores reporting warning status. |
| CatStoresSummary Num Critical | `HPS_SO_DS_CSS_NUM_CRITICAL` | Count | Number of Catalyst stores reporting critical issues. |

### StoreOnce: Efficiency (6) {#storeonce-efficiency-6}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Dedupe Ratio | `HPS_SO_DS_DEDUPE_RATION` | Ratio | Data deduplication ratio achieved by the appliance. |
| Capacity Saved Bytes | `HPS_SO_DS_CAPACITY_SAVED_BYTES` | Bytes | Amount of storage capacity saved due to deduplication. |
| Capacity Saved Percent | `HPS_SO_DS_CAPACITY_SAVED_PER` | Percentage | Percentage of storage saved due to deduplication. |
| Overall Dedupe Ratio | `HPS_SO_DS_OVERALL_DR` | Ratio | Overall deduplication ratio across the appliance federation. |
| Overall Capacity Saved Bytes | `HPS_SO_DS_OVERALL_CSB` | Bytes | Total storage capacity saved across the federation due to deduplication. |
| Overall Capacity Saved Percent | `HPS_SO_DS_OVERALL_CSP` | Percentage | Percentage of capacity saved across all appliances. |

### StoreOnce: Health (3) {#storeonce-health-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| SystemHealthSummary Num Ok | `HPS_SO_DS_SHS_NUM_OK` | Count | Number of systems reporting healthy status in the storage federation. |
| SystemHealthSummary Num Warning | `HPS_SO_DS_SHS_NUM_WARNING` | Count | Number of systems reporting warning state in the storage federation. |
| SystemHealthSummary Num Critical | `HPS_SO_DS_SHS_NUM_CRITICAL` | Count | Number of systems reporting critical health state in the storage federation. |

### StoreOnce: Storage services (6) {#storeonce-storage-services-6}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| NAS SharesSummary Num Ok | `HPS_SO_DS_NSS_NUM_OK` | Count | Number of NAS shares operating normally. |
| NAS SharesSummary Num Warning | `HPS_SO_DS_NSS_NUM_WARNING` | Count | Number of NAS shares reporting warning state. |
| NAS SharesSummary Num Critical | `HPS_SO_DS_NSS_NUM_CRITICAL` | Count | Number of NAS shares reporting critical issues. |
| Virtual LibrariesSummary Num Ok | `HPS_SO_DS_VLS_NUM_OK` | Count | Number of Virtual Tape Library instances operating normally. |
| Virtual LibrariesSummary Num Warning | `HPS_SO_DS_VLS_NUM_WARNING` | Count | Number of Virtual Tape Libraries reporting warning state. |
| Virtual LibrariesSummary Num Critical | `HPS_SO_DS_VLS_NUM_CRITICAL` | Count | Number of Virtual Tape Libraries reporting critical issues. |

### StoreOnce: Replication (3) {#storeonce-replication-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| No. Source Jobs | `HPS_SO_DS_REP_NO_SOURCE_JOBS` | Count | Number of replication jobs sending data to other appliances. |
| No. Target Jobs | `HPS_SO_DS_REP_NO_TARGET_JOBS` | Count | Number of replication jobs receiving data from other appliances. |
| No. Connected Source Appliances | `HPS_SO_DS_REP_NO_CONN_SRC_APPLIANCES` | Count | Number of source appliances connected for replication. |

HPE XP8 Storage component (55 KPIs):

### XP8: Availability (13) {#xp8-availability-13}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP Blade Availability | `hpes_avail_mpblade` | Count | Availability of HPE Storage MP blades. |
| CSW Availability | `hpes_avail_csw` | Count | Availability of HPE Storage CSW. |
| Cache Memory Availability | `hpes_avail_cachemem` | Count | Availability of HPE Storage cache memory. |
| Shared Memory Availability | `hpes_avail_sharedmem` | Count | Availability of HPE Storage shared memory. |
| LDEV Availability | `hpes_avail_ldev` | Count | Availability of HPE Storage LDEVs. |
| RAID Group Availability | `hpes_avail_rg` | Count | Availability of HPE Storage RAID groups. |
| Port Availability | `hpes_avail_port` | Count | Availability of HPE Storage ports. |
| CHA Availability | `hpes_avail_cha` | Count | Availability of HPE Storage channel adapters (CHA). |
| DKA Availability | `hpes_avail_dka` | Count | Availability of HPE Storage disk adapters (DKA). |
| SSW Availability | `hpes_avail_ssw` | Count | Availability of HPE Storage system switches (SSW). |
| Drive Availability | `hpes_avail_drive` | Count | Availability of HPE Storage drives. |
| MP Availability | `hpes_avail_mp` | Count | Availability of HPE Storage MP units. |
| SFP Availability | `hpes_avail_sfp` | Count | Availability of HPE Storage SFP modules. |

### XP8: Host I/O (11) {#xp8-host-i-o-11}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read IOPS | `hpes_host_readIops` | Count | Total read IOPS for the host. Helps in identifying read imbalance. |
| Write IOPS | `hpes_host_writeIops` | Count | Total write IOPS for the host. Helps in identifying write imbalance. |
| Total IOPS | `hpes_host_iops` | Count | Total host IOPS. |
| Read Throughput MBPS | `hpes_host_readMbps` | BitsPerSecond | Total read throughput. Helps in identifying read imbalance. |
| Write Throughput MBPS | `hpes_host_writeMbps` | BitsPerSecond | Total write throughput. Helps in identifying write imbalance. |
| Total Throughput | `hpes_host_mbps` | BitsPerSecond | Total throughput. |
| Random Throughput MBPS | `hpes_host_randomMbps` | BitsPerSecond | Total random throughput. |
| Sequential Throughput MBPS | `hpes_host_seqMbps` | BitsPerSecond | Total sequential throughput. |
| Random IOPS | `hpes_host_randomIops` | Count | Total random IOPS. |
| Sequential Throughput | `hpes_host_seqIops` | Count | Total sequential IOPS. |
| Total Response Time | `hpes_host_responseTime` | Milliseconds | Overall response time. |

### XP8: MP blades and cache partitions (5) {#xp8-mp-blades-and-cache-partitions-5}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP blade utilization | `hpes_mpblade_mpUtil` | Percentage | Processor average utilization. |
| Avg CLPR Usage | `hpes_mpblade_avgMpbClprUsageUtil` | Percentage | Average cache logical partition (CLPR) usage per MPB. |
| Max CLPR Usage | `hpes_mpblade_maxMpbClprUsageUtil` | Percentage | Maximum cache logical partition (CLPR) usage per MPB. |
| Avg CLPR Write Pending | `hpes_mpblade_avgMpbClprWritePendingUtil` | Percentage | Average cache logical partition (CLPR) write pending per MPB. |
| Max CLPR Write Pending | `hpes_mpblade_maxMpbClprWritePendingUtil` | Percentage | Maximum cache logical partition (CLPR) write pending per MPB. |

### XP8: Pools (7) {#xp8-pools-7}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Usage Rate | `hpes_pool_usageRate` | Percentage | Usage rate. |
| Free Capacity | `hpes_pool_freeCapacity` | Gigabytes | Free capacity. |
| Used Capacity | `hpes_pool_usedCapacity` | Gigabytes | Used capacity. |
| Total Managed Capacity | `hpes_pool_totalMngdCapacity` | Gigabytes | Total managed capacity. |
| Pool Total IOPS | `hpes_pool_poolIops` | Count | Pool Total IOPS. |
| Pool Total MBPS | `hpes_pool_poolMbps` | BitsPerSecond | Pool Total MBPS. |
| Response Time | `hpes_pool_avgResponseTime` | Milliseconds | Response Time (overall). |

### XP8: Ports (9) {#xp8-ports-9}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average IOPs | `hpes_port_avgIops` | Count | Average IOPS. |
| Average MBPs | `hpes_port_avgMbps` | BitsPerSecond | Average MBPS. |
| Read IOPs | `hpes_port_readIops` | Count | Read IOPS. |
| Write IOPs | `hpes_port_writeIops` | Count | Write IOPS. |
| Read MBPs | `hpes_port_readMbps` | BitsPerSecond | Read MBPS. |
| Write MBPS | `hpes_port_writeMbps` | BitsPerSecond | Write MBPS. |
| Average Response Time | `hpes_port_avgResponseTime` | Milliseconds | Average Response time. |
| Average Read Response Time | `hpes_port_avgReadResponseTime` | Milliseconds | Average read response time. |
| Average Write Response Time | `hpes_port_avgWriteResponseTime` | Milliseconds | Average Write response time. |

### XP8: Port errors (10) {#xp8-port-errors-10}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Bad CRC Count | `hpes_port_badCrcCount` | Count | Bad CRC Count. |
| Bad Received Character Count | `hpes_port_badRcvedCharCount` | Count | Bad Received Character Count. |
| Discarded Frame Count | `hpes_port_discardedFrameCount` | Count | Discarded Frame Count. |
| Expired Frame Count | `hpes_port_expiredFrameCount` | Count | Expired Frame Count. |
| Link Failure Count | `hpes_port_linkFailureCount` | Count | Link Failure Count. |
| Loss of Signal Count | `hpes_port_signalCountLoss` | Count | Loss of Signal Count. |
| Loss of Synchronization Count | `hpes_port_syncCountLoss` | Count | Loss of Synchronization Count. |
| Protocol Error Count | `hpes_port_protocolErrorCount` | Count | Protocol Error Count. |
| Received EOFa Count | `hpes_port_rcvedEoFCount` | Count | Received EOFa Count. |
| Uncorrectable FEC errors Count | `hpes_port_uncorrectableFecErrorCount` | Count | Uncorrectable FEC errors Count. |

## See also {#see-also}

-   [HPE Storage](supported-technologies-hpe-storage.md)
-   [HPE XP8 Storage KPI reference](csv-kpi-reference-hpe-xp8-storage.md)
-   [Types of HEAL Connectors](heal-connectors-sop-types-of-heal-connectors.md)
