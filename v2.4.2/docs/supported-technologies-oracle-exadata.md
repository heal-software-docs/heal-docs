---
title: "Oracle Exadata"
description: "Monitor Oracle Exadata storage servers: cells, flash, IORM."
reading_time: 18
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:44:52.093Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "76ecbdb2-dec6-4c64-80e3-7b2b41ee4ad5"
---

HEAL monitors the storage servers (cells) of Oracle Exadata Database Machine: cell CPU, memory and power consumption, cell disks, flash cache and flash log, grid disks, I/O Resource Management (IORM) per database, Smart I/O, the RDMA network, and the operating system's CPU, disk and network. In all, 200 KPIs in 14 groups.

The Exadata database servers are monitored as Linux hosts and Oracle databases. See [Red Hat Enterprise Linux](supported-technologies-rhel.md) and [Oracle Database Process Monitoring](oracle-database-process-monitoring.md).

## Supported versions {#supported-versions}

Oracle Exadata Database Machine storage servers with Exadata System Software 22.1 or later. HEAL reads the metric stream of Real-Time Insight, which earlier releases do not have. The KPIs available also depend on the hardware model; for example, the XRMEM cache KPIs need hardware and software with XRMEM.

The KPI set covers the metrics of the storage server software, and the cell power consumption. It does not include hardware sensor readings such as fan, power supply or temperature status.

## How HEAL collects the data {#how-heal-collects-the-data}

The Component Agent, installed on a HEAL server, runs a HEAL collection script at every collection interval. The script reads the metric stream of each storage server (the metrics that `LIST METRICSTREAM` shows) over HTTPS, with a read-only monitoring user. HEAL collects both cumulative values and per-second rates.

## Prerequisites {#prerequisites}

-   The storage servers in scope: host names and management IP addresses, the Exadata System Software version and the hardware model.
-   A monitoring user on each storage server that can only read the metric stream, created by your Exadata administrator, for example:

```text
CellCLI> CREATE ROLE heal_monitor
CellCLI> GRANT PRIVILEGE list ON METRICSTREAM ALL ATTRIBUTES WITH ALL OPTIONS TO ROLE heal_monitor
CellCLI> CREATE USER heal PASSWORD=*
CellCLI> GRANT ROLE heal_monitor TO USER heal
```

-   The metrics to monitor, enabled for the metric stream. Oracle enables a set of key performance metrics by default. The KPI identifiers on this page are the Exadata metric names. To list the enabled metrics, and to enable another one:

```text
CellCLI> LIST METRICDEFINITION WHERE streaming=enabled
CellCLI> ALTER METRICDEFINITION <metric name> streaming=enabled
```

-   The HTTPS port, open from the HEAL server to each storage server: 443/TCP by default.
-   If the storage servers use a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.

To check the user and the network path, run this command from the HEAL server and enter the password when asked. The response lists one metric value per line.

```bash
curl -u heal 'https://<storage server>/metricstream/list?stream=true'
```

If the certificate comes from a private certificate authority, add `--cacert <CA certificate file>`.

## Setup {#setup}

1.  Create the monitoring user on each storage server.
2.  Open the port from the HEAL server to each storage server, then run the check above.
3.  In HEAL Control Center, add each storage server as a component instance (Oracle Exadata) with its address, port, user name and password.
4.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
5.  Install the agent on the HEAL server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Remote Data Collection from Component Agent](ca-guide-remote-data-collection-from-component-agent.md).
6.  Check that the KPIs appear in HEAL, then set thresholds, for example for flash cache hit ratio, disk latency and RDMA errors.

**Note:** If Control Center does not list the component, ask your HEAL team to add it. They also provide the collection script, if the agent needs one.

## KPIs collected {#kpis-collected}

| KPI group | KPIs | Examples |
| --- | --- | --- |
| Cell | 5 | Cell CPU Utilization, Cell Memory Utilization |
| Cell Disk | 30 | Cell Disk IO Read MB (Large), Cell Disk IO Read Throughput MB/s (Large) |
| Cell Memory | 11 | Cell Memory Available (Cell GB), Cell Memory Available % |
| Grid Disk | 1 | Grid Disk Flash Cache Hit Ratio % |
| Flash Cache | 59 | Flash Cache KEEP Space Used MB, Flash Cache Allocated MB |
| Flash Log | 10 | Flash Log Write MB (Database), Flash Log Write MB/s (Database) |
| XRMEM Cache | 1 | XRMEM Cache Allocated MB |
| IORM Flash Cache | 13 | DB Flash Cache IO Requests (Large), DB Flash Cache IO Request Rate (Large) |
| IORM Flash Disk | 12 | DB Flash Disk IO Requests (Large), DB Flash Disk IO Request Rate (Large) |
| Smart I/O | 20 | Smart IO CPU Time (Background), Smart IO CPU Rate (Background) |
| OS CPU | 10 | Server CPU Utilization - GNICE %, Server CPU Utilization - Guest % |
| OS Disk | 10 | OS Disk Average Queue Size, OS Disk Read Throughput MB/s |
| OS Network | 2 | OS Network Receive Throughput MB/s, OS Network Transmit Throughput MB/s |
| RDMA Network | 16 | RDS Send Blocked Count, RDS Send Error Count |

### Cell (5) {#cell-5}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell CPU Utilization | `CL_CPUT` | Percentage | CPU usage of the cell (percentage of total capacity). |
| Cell Memory Utilization | `CL_MEMUT` | Percentage | Memory utilization of the cell (percentage of total memory). |
| Cell Memory Utilization (CellSRV) | `CL_MEMUT_CS` | Percentage | Memory utilization of the cellsrv process on the cell. |
| Cell Memory Utilization (MS) | `CL_MEMUT_MS` | Percentage | Memory utilization of the Exadata management server (MS) on the cell. |
| Cell Power Consumption | `CL_POWER_CONSUMPTION` | Watts | Power consumption of the cell. |

### Cell Disk (30) {#cell-disk-30}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell Disk IO Read MB (Large) | `CD_IO_BY_R_LG` | Megabytes | Cumulative megabytes read from the cell disk in large-block I/O. |
| Cell Disk IO Read Throughput MB/s (Large) | `CD_IO_BY_R_LG_SEC` | Megabytes per second | Per-second megabytes read from the cell disk in large-block I/O. |
| Cell Disk IO Read MB (Scrubbing) | `CD_IO_BY_R_SCRUB` | Megabytes | Cumulative megabytes read from the cell disk for scrubbing purposes. |
| Cell Disk IO Read Throughput MB/s (Scrubbing) | `CD_IO_BY_R_SCRUB_SEC` | Megabytes per second | Per-second megabytes read from the cell disk for scrubbing purposes. |
| Cell Disk IO Read MB (Small) | `CD_IO_BY_R_SM` | Megabytes | Cumulative megabytes read from the cell disk in small-block I/O. |
| Cell Disk IO Read Throughput MB/s (Small) | `CD_IO_BY_R_SM_SEC` | Megabytes per second | Per-second megabytes read from the cell disk in small-block I/O. |
| Cell Disk IO Write MB (Large) | `CD_IO_BY_W_LG` | Megabytes | Cumulative megabytes written to the cell disk in large-block I/O. |
| Cell Disk IO Write Throughput MB/s (Large) | `CD_IO_BY_W_LG_SEC` | Megabytes per second | Per-second megabytes written to the cell disk in large-block I/O. |
| Cell Disk IO Write MB (Small) | `CD_IO_BY_W_SM` | Megabytes | Cumulative megabytes written to the cell disk in small-block I/O. |
| Cell Disk IO Write Throughput MB/s (Small) | `CD_IO_BY_W_SM_SEC` | Megabytes per second | Per-second megabytes written to the cell disk in small-block I/O. |
| Cell Disk IO Read Requests (Large) | `CD_IO_RQ_R_LG` | Count | Cumulative number of large-block read requests against the cell disk. |
| Cell Disk IO Read Request Rate (Large) | `CD_IO_RQ_R_LG_SEC` | Per second | Per-second number of large-block read requests against the cell disk. |
| Cell Disk IO Read Requests (Scrubbing) | `CD_IO_RQ_R_SCRUB` | Count | Cumulative number of read requests against the cell disk for scrubbing purposes. |
| Cell Disk IO Read Request Rate (Scrubbing) | `CD_IO_RQ_R_SCRUB_SEC` | Per second | Per-second number of read requests against the cell disk for scrubbing purposes. |
| Cell Disk IO Read Requests (Small) | `CD_IO_RQ_R_SM` | Count | Cumulative number of small-block read requests against the cell disk. |
| Cell Disk IO Read Request Rate (Small) | `CD_IO_RQ_R_SM_SEC` | Per second | Per-second number of small-block read requests against the cell disk. |
| Cell Disk IO Write Requests (Large) | `CD_IO_RQ_W_LG` | Count | Cumulative number of large-block write requests issued to the cell disk. |
| Cell Disk IO Write Request Rate (Large) | `CD_IO_RQ_W_LG_SEC` | Per second | Per-second number of large-block write requests issued to the cell disk. |
| Cell Disk IO Write Requests (Small) | `CD_IO_RQ_W_SM` | Count | Cumulative number of small-block write requests issued to the cell disk. |
| Cell Disk IO Write Request Rate (Small) | `CD_IO_RQ_W_SM_SEC` | Per second | Per-second number of small-block write requests issued to the cell disk. |
| Cell Disk IO Read Time (Large) | `CD_IO_TM_R_LG` | Microseconds | Cumulative time (us) spent servicing large-block reads on the cell disk. |
| Cell Disk IO Read Latency us/req (Large) | `CD_IO_TM_R_LG_RQ` | Microseconds | Average large-block read latency (us per request) on the cell disk. |
| Cell Disk IO Read Time (Small) | `CD_IO_TM_R_SM` | Microseconds | Cumulative time (us) spent servicing small-block reads on the cell disk. |
| Cell Disk IO Read Latency us/req (Small) | `CD_IO_TM_R_SM_RQ` | Microseconds | Average small-block read latency (us per request) on the cell disk. |
| Cell Disk IO Write Time (Large) | `CD_IO_TM_W_LG` | Microseconds | Cumulative time (us) spent servicing large-block writes on the cell disk. |
| Cell Disk IO Write Latency us/req (Large) | `CD_IO_TM_W_LG_RQ` | Microseconds | Average large-block write latency (us per request) on the cell disk. |
| Cell Disk IO Write Time (Small) | `CD_IO_TM_W_SM` | Microseconds | Cumulative time (us) spent servicing small-block writes on the cell disk. |
| Cell Disk IO Write Latency us/req (Small, Client) | `CD_IO_TM_W_SM_CLIENT_RQ` | Microseconds | Average small-block write latency (us per request) for client I/O, excluding flash log writes. |
| Cell Disk IO Write Latency us/req (Small, Flash Log) | `CD_IO_TM_W_SM_LOG_RQ` | Microseconds | Average latency (us per request) of small writes made to the flash log. |
| Cell Disk IO Write Latency us/req (Small) | `CD_IO_TM_W_SM_RQ` | Microseconds | Average small-block write latency (us per request) on the cell disk (all writes). |

### Cell Memory (11) {#cell-memory-11}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell Memory Available (Cell GB) | `EXW_CELLMEM_CELL_AVAIL` | Gigabytes | Memory (GB) available to the cell as reported by the cell. |
| Cell Memory Available % | `EXW_CELLMEM_CELL_AVAIL_PCT` | Percentage | Percentage of cell memory available. |
| Cell Memory Used - CellSRV (GB) | `EXW_CELLMEM_CELL_CELLSRV` | Gigabytes | Memory (GB) used by the cellsrv process on the cell. |
| Cell Memory Used - Kernel (GB) | `EXW_CELLMEM_CELL_KNL` | Gigabytes | Memory (GB) used by the kernel on the cell. |
| Cell Memory Used - Offload (GB) | `EXW_CELLMEM_CELL_OFFLOAD` | Gigabytes | Memory (GB) used by offload processing on the cell. |
| OS Memory Available (GB) | `EXW_CELLMEM_OS_AVAIL` | Gigabytes | Memory (GB) available to the OS on the cell server. |
| OS Memory Available % | `EXW_CELLMEM_OS_AVAIL_PCT` | Percentage | Percentage of OS memory available on the cell server. |
| OS Memory Used - Kernel (GB) | `EXW_CELLMEM_OS_KNL` | Gigabytes | Memory (GB) used by the kernel as reported by the OS. |
| OS Memory Total (GB) | `EXW_CELLMEM_OS_TOTAL` | Gigabytes | Total memory (GB) of the cell server. |
| OS Memory Used - User (GB) | `EXW_CELLMEM_OS_USR` | Gigabytes | Memory (GB) used in user space as reported by the OS. |
| Cell Memory Used - Other Services (GB) | `EXW_CELLMEM_OTHER_SERV` | Gigabytes | Memory (GB) used by other services on the cell. |

### Grid Disk (1) {#grid-disk-1}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Grid Disk Flash Cache Hit Ratio % | `GD_FC_HIT_RATIO_PCT` | Percentage | Flash cache hit ratio percentage observed at the grid disk level. |

### Flash Cache (59) {#flash-cache-59}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Flash Cache KEEP Space Used MB | `FC_BYKEEP_USED` | Megabytes | Flash cache space (MB) used for KEEP objects. |
| Flash Cache Allocated MB | `FC_BY_ALLOCATED` | Megabytes | Flash cache space (MB) allocated. |
| Flash Cache Dirty MB | `FC_BY_ALLOCATED_DIRTY` | Megabytes | Flash cache space (MB) holding dirty (not yet written to disk) data. |
| Flash Cache Allocated MB (OLTP) | `FC_BY_ALLOCATED_OLTP` | Megabytes | Flash cache space (MB) allocated for OLTP workloads. |
| Flash Cache Columnar Space Used MB | `FC_COL_BY_USED` | Megabytes | Flash cache space (MB) used by the columnar cache. |
| Flash Cache Columnar Read MB | `FC_COL_IO_BY_R` | Megabytes | Cumulative megabytes of columnar reads satisfied from the flash cache. |
| Flash Cache Columnar Read MB (Eligible) | `FC_COL_IO_BY_R_ELIGIBLE` | Megabytes | Cumulative megabytes of reads eligible for columnar cache access. |
| Flash Cache Columnar Read MB/s (Eligible) | `FC_COL_IO_BY_R_ELIGIBLE_SEC` | Megabytes per second | Per-second megabytes of reads eligible for columnar cache access. |
| Flash Cache Columnar Read Throughput MB/s | `FC_COL_IO_BY_R_SEC` | Megabytes per second | Per-second megabytes of columnar reads from the flash cache. |
| Flash Cache Columnar Read MB (Saved) | `FC_COL_IO_BY_SAVED` | Megabytes | Cumulative megabytes of disk reads avoided due to columnar cache hits. |
| Flash Cache Columnar Saved MB/s | `FC_COL_IO_BY_SAVED_SEC` | Megabytes per second | Per-second megabytes of disk reads avoided due to columnar cache hits. |
| Flash Cache Columnar Populate Write MB | `FC_COL_IO_BY_W_POPULATE` | Megabytes | Cumulative megabytes written to populate the columnar cache. |
| Flash Cache Columnar Populate MB/s | `FC_COL_IO_BY_W_POPULATE_SEC` | Megabytes per second | Per-second megabytes written to populate the columnar cache. |
| Flash Cache Columnar Read Requests | `FC_COL_IO_RQ_R` | Count | Cumulative number of columnar cache read requests. |
| Flash Cache Columnar Read Request Rate | `FC_COL_IO_RQ_R_SEC` | Per second | Per-second number of columnar cache read requests. |
| Flash Cache Columnar Populate Requests | `FC_COL_IO_RQ_W_POPULATE` | Count | Cumulative number of columnar cache populate write requests. |
| Flash Cache Columnar Populate Request Rate | `FC_COL_IO_RQ_W_POPULATE_SEC` | Per second | Per-second number of columnar cache populate write requests. |
| Flash Cache Read MB | `FC_IO_BY_R` | Megabytes | Cumulative megabytes read from the flash cache. |
| Flash Cache Read MB (Disk Writer) | `FC_IO_BY_R_DISK_WRITER` | Megabytes | Cumulative megabytes read from the flash cache by the disk writer. |
| Flash Cache Read MB/s (Disk Writer) | `FC_IO_BY_R_DISK_WRITER_SEC` | Megabytes per second | Per-second megabytes read from the flash cache by the disk writer. |
| Flash Cache Read MB (DW) | `FC_IO_BY_R_DW` | Megabytes | Cumulative megabytes read from the flash cache on behalf of the disk writer (DW). |
| Flash Cache Read MB/s (DW) | `FC_IO_BY_R_DW_SEC` | Megabytes per second | Per-second megabytes read from the flash cache on behalf of the disk writer (DW). |
| Flash Cache Read MB (Miss) | `FC_IO_BY_R_MISS` | Megabytes | Cumulative megabytes of flash cache read requests that missed the cache. |
| Flash Cache Read MB/s (Miss) | `FC_IO_BY_R_MISS_SEC` | Megabytes per second | Per-second megabytes of flash cache read requests that missed the cache. |
| Flash Cache Read Throughput MB/s | `FC_IO_BY_R_SEC` | Megabytes per second | Per-second megabytes read from the flash cache. |
| Flash Cache Read MB (Bypass) | `FC_IO_BY_R_SKIP` | Megabytes | Cumulative megabytes of I/O that bypassed (skipped) the flash cache for reads. |
| Flash Cache Read MB/s (Bypass) | `FC_IO_BY_R_SKIP_SEC` | Megabytes per second | Per-second megabytes of I/O that bypassed (skipped) the flash cache for reads. |
| Flash Cache Write MB | `FC_IO_BY_W` | Megabytes | Cumulative megabytes written to the flash cache. |
| Flash Cache Write MB (Disk Writer) | `FC_IO_BY_W_DISK_WRITER` | Megabytes | Cumulative megabytes written to the flash cache by the disk writer. |
| Flash Cache Write MB/s (Disk Writer) | `FC_IO_BY_W_DISK_WRITER_SEC` | Megabytes per second | Per-second megabytes written to the flash cache by the disk writer. |
| Flash Cache Write MB (Metadata) | `FC_IO_BY_W_METADATA` | Megabytes | Cumulative megabytes of metadata written to the flash cache. |
| Flash Cache Write MB/s (Metadata) | `FC_IO_BY_W_METADATA_SEC` | Megabytes per second | Per-second megabytes of metadata written to the flash cache. |
| Flash Cache Populate Write MB | `FC_IO_BY_W_POPULATE` | Megabytes | Cumulative megabytes written to populate the flash cache. |
| Flash Cache Populate MB/s | `FC_IO_BY_W_POPULATE_SEC` | Megabytes per second | Per-second megabytes written to populate the flash cache. |
| Flash Cache Write Throughput MB/s | `FC_IO_BY_W_SEC` | Megabytes per second | Per-second megabytes written to the flash cache. |
| Flash Cache Write MB (Bypass) | `FC_IO_BY_W_SKIP` | Megabytes | Cumulative megabytes of I/O that bypassed (skipped) the flash cache for writes. |
| Flash Cache Write MB/s (Bypass) | `FC_IO_BY_W_SKIP_SEC` | Megabytes per second | Per-second megabytes of I/O that bypassed (skipped) the flash cache for writes. |
| Flash Cache Read Requests | `FC_IO_RQ_R` | Count | Cumulative number of read requests serviced by the flash cache. |
| Flash Cache Read Requests (Disk Writer) | `FC_IO_RQ_R_DISK_WRITER` | Count | Cumulative number of flash cache read requests issued by the disk writer. |
| Flash Cache Read Request Rate (Disk Writer) | `FC_IO_RQ_R_DISK_WRITER_SEC` | Per second | Per-second number of flash cache read requests issued by the disk writer. |
| Flash Cache Read Requests (DW) | `FC_IO_RQ_R_DW` | Count | Cumulative number of flash cache read requests on behalf of the disk writer (DW). |
| Flash Cache Read Request Rate (DW) | `FC_IO_RQ_R_DW_SEC` | Per second | Per-second number of flash cache read requests on behalf of the disk writer (DW). |
| Flash Cache Read Requests (Miss) | `FC_IO_RQ_R_MISS` | Count | Cumulative number of flash cache read requests that missed the cache. |
| Flash Cache Read Requests (Miss, DW) | `FC_IO_RQ_R_MISS_DW` | Count | Cumulative number of flash cache read requests that missed the cache on behalf of the disk writer (DW). |
| Flash Cache Read Request Rate (Miss, DW) | `FC_IO_RQ_R_MISS_DW_SEC` | Per second | Per-second number of flash cache read requests that missed the cache on behalf of the disk writer (DW). |
| Flash Cache Read Request Rate (Miss) | `FC_IO_RQ_R_MISS_SEC` | Per second | Per-second number of flash cache read requests that missed the cache. |
| Flash Cache Read Request Rate | `FC_IO_RQ_R_SEC` | Per second | Per-second number of read requests serviced by the flash cache. |
| Flash Cache Read Requests (Bypass) | `FC_IO_RQ_R_SKIP` | Count | Cumulative number of read requests that bypassed (skipped) the flash cache. |
| Flash Cache Read Request Rate (Bypass) | `FC_IO_RQ_R_SKIP_SEC` | Per second | Per-second number of read requests that bypassed (skipped) the flash cache. |
| Flash Cache Write Requests | `FC_IO_RQ_W` | Count | Cumulative number of write requests issued to the flash cache. |
| Flash Cache Write Requests (Disk Writer) | `FC_IO_RQ_W_DISK_WRITER` | Count | Cumulative number of flash cache write requests issued by the disk writer. |
| Flash Cache Write Request Rate (Disk Writer) | `FC_IO_RQ_W_DISK_WRITER_SEC` | Per second | Per-second number of flash cache write requests issued by the disk writer. |
| Flash Cache Write Requests (Metadata) | `FC_IO_RQ_W_METADATA` | Count | Cumulative number of metadata write requests issued to the flash cache. |
| Flash Cache Write Request Rate (Metadata) | `FC_IO_RQ_W_METADATA_SEC` | Per second | Per-second number of metadata write requests issued to the flash cache. |
| Flash Cache Populate Requests | `FC_IO_RQ_W_POPULATE` | Count | Cumulative number of populate write requests issued to the flash cache. |
| Flash Cache Populate Request Rate | `FC_IO_RQ_W_POPULATE_SEC` | Per second | Per-second number of populate write requests issued to the flash cache. |
| Flash Cache Write Request Rate | `FC_IO_RQ_W_SEC` | Per second | Per-second number of write requests issued to the flash cache. |
| Flash Cache Write Requests (Bypass) | `FC_IO_RQ_W_SKIP` | Count | Cumulative number of write requests that bypassed (skipped) the flash cache. |
| Flash Cache Write Request Rate (Bypass) | `FC_IO_RQ_W_SKIP_SEC` | Per second | Per-second number of write requests that bypassed (skipped) the flash cache. |

### Flash Log (10) {#flash-log-10}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Flash Log Write MB (Database) | `FL_IO_DB_BY_W` | Megabytes | Cumulative megabytes written to the flash log on behalf of the database. |
| Flash Log Write MB/s (Database) | `FL_IO_DB_BY_W_SEC` | Megabytes per second | Per-second megabytes written to the flash log on behalf of the database. |
| Flash Log Write MB (Flash Cache) | `FL_IO_FL_BY_W` | Megabytes | Cumulative megabytes written to the flash log on behalf of flash cache writes. |
| Flash Log Write MB/s (Flash Cache) | `FL_IO_FL_BY_W_SEC` | Megabytes per second | Per-second megabytes written to the flash log on behalf of flash cache writes. |
| Flash Log Write Time | `FL_IO_TM_W` | Microseconds | Cumulative time (us) spent writing to the flash log. |
| Flash Log Write Latency us/req | `FL_IO_TM_W_RQ` | Microseconds | Average latency (us per request) of flash log writes. |
| Flash Log Write MB | `FL_IO_W` | Count | Cumulative megabytes written to the flash log. |
| Flash Log Request Time | `FL_RQ_TM_W` | Microseconds | Cumulative time (us) spent servicing flash log write requests. |
| Flash Log Request Latency us/req | `FL_RQ_TM_W_RQ` | Microseconds | Average time (us per request) spent servicing flash log write requests. |
| Flash Log Write Requests | `FL_RQ_W` | Count | Cumulative number of write requests made to the flash log. |

### XRMEM Cache (1) {#xrmem-cache-1}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| XRMEM Cache Allocated MB | `XRM_BY_ALLOCATED` | Megabytes | XRMEM cache space (MB) allocated. |

### IORM Flash Cache (13) {#iorm-flash-cache-13}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Flash Cache IO Requests (Large) | `DB_CF_IO_RQ_LG` | Count | Cumulative number of large-block flash cache I/O requests issued by the database. |
| DB Flash Cache IO Request Rate (Large) | `DB_CF_IO_RQ_LG_SEC` | Per second | Per-second number of large-block flash cache I/O requests issued by the database. |
| DB Flash Cache IO Requests (Small) | `DB_CF_IO_RQ_SM` | Count | Cumulative number of small-block flash cache I/O requests issued by the database. |
| DB Flash Cache IO Request Rate (Small) | `DB_CF_IO_RQ_SM_SEC` | Per second | Per-second number of small-block flash cache I/O requests issued by the database. |
| DB Flash Cache IO Time (Large) | `DB_CF_IO_TM_LG` | Microseconds | Cumulative time (us) the database spent on large-block flash cache I/O. |
| DB Flash Cache IO Latency us/req (Large) | `DB_CF_IO_TM_LG_RQ` | Microseconds | Average large-block flash cache I/O latency (us per request) for the database. |
| DB Flash Cache IO Time (Small) | `DB_CF_IO_TM_SM` | Microseconds | Cumulative time (us) the database spent on small-block flash cache I/O. |
| DB Flash Cache IO Latency us/req (Small) | `DB_CF_IO_TM_SM_RQ` | Microseconds | Average small-block flash cache I/O latency (us per request) for the database. |
| DB Flash Cache IO Wait Time ms (Large) | `DB_CF_IO_WT_LG` | Milliseconds | Cumulative wait time (ms) of the database for large-block flash cache I/O. |
| DB Flash Cache IO Wait ms/req (Large) | `DB_CF_IO_WT_LG_RQ` | Milliseconds | Average wait time (ms per request) of the database for large-block flash cache I/O. |
| DB Flash Cache IO Wait Time ms (Small) | `DB_CF_IO_WT_SM` | Milliseconds | Cumulative wait time (ms) of the database for small-block flash cache I/O. |
| DB Flash Cache IO Wait ms/req (Small) | `DB_CF_IO_WT_SM_RQ` | Milliseconds | Average wait time (ms per request) of the database for small-block flash cache I/O. |
| DB Flash Cache Allocated MB | `DB_FC_BY_ALLOCATED` | Megabytes | Flash cache space (MB) allocated to the database. |

### IORM Flash Disk (12) {#iorm-flash-disk-12}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Flash Disk IO Requests (Large) | `DB_FD_IO_RQ_LG` | Count | Cumulative number of large-block flash disk I/O requests issued by the database. |
| DB Flash Disk IO Request Rate (Large) | `DB_FD_IO_RQ_LG_SEC` | Per second | Per-second number of large-block flash disk I/O requests issued by the database. |
| DB Flash Disk IO Requests (Small) | `DB_FD_IO_RQ_SM` | Count | Cumulative number of small-block flash disk I/O requests issued by the database. |
| DB Flash Disk IO Request Rate (Small) | `DB_FD_IO_RQ_SM_SEC` | Per second | Per-second number of small-block flash disk I/O requests issued by the database. |
| DB Flash Disk IO Time (Large) | `DB_FD_IO_TM_LG` | Microseconds | Cumulative time (us) the database spent on large-block flash disk I/O. |
| DB Flash Disk IO Latency us/req (Large) | `DB_FD_IO_TM_LG_RQ` | Microseconds | Average large-block flash disk I/O latency (us per request) for the database. |
| DB Flash Disk IO Time (Small) | `DB_FD_IO_TM_SM` | Microseconds | Cumulative time (us) the database spent on small-block flash disk I/O. |
| DB Flash Disk IO Latency us/req (Small) | `DB_FD_IO_TM_SM_RQ` | Microseconds | Average small-block flash disk I/O latency (us per request) for the database. |
| DB Flash Disk IO Wait Time ms (Large) | `DB_FD_IO_WT_LG` | Milliseconds | Cumulative wait time (ms) of the database for large-block flash disk I/O. |
| DB Flash Disk IO Wait ms/req (Large) | `DB_FD_IO_WT_LG_RQ` | Milliseconds | Average wait time (ms per request) of the database for large-block flash disk I/O. |
| DB Flash Disk IO Wait Time ms (Small) | `DB_FD_IO_WT_SM` | Milliseconds | Cumulative wait time (ms) of the database for small-block flash disk I/O. |
| DB Flash Disk IO Wait ms/req (Small) | `DB_FD_IO_WT_SM_RQ` | Milliseconds | Average wait time (ms per request) of the database for small-block flash disk I/O. |

### Smart I/O (20) {#smart-i-o-20}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Smart IO CPU Time (Background) | `SIO_BG_CPU` | Microseconds | Cumulative CPU time (us) consumed by smart IO background processing. |
| Smart IO CPU Rate (Background) | `SIO_BG_CPU_SEC` | Microseconds | CPU time per second (us/sec) consumed by smart IO background processing. |
| Smart IO CPU Time (Foreground) | `SIO_FG_CPU` | Microseconds | Cumulative CPU time (us) consumed by smart IO foreground processing. |
| Smart IO CPU Rate (Foreground) | `SIO_FG_CPU_SEC` | Microseconds | CPU time per second (us/sec) consumed by smart IO foreground processing. |
| Smart IO Offload Eligible MB | `SIO_IO_EL_OF` | Megabytes | Cumulative megabytes of I/O eligible for smart IO offload processing. |
| Smart IO Offload Eligible MB/s | `SIO_IO_EL_OF_SEC` | Megabytes per second | Per-second megabytes of I/O eligible for smart IO offload processing. |
| Smart IO Offload Return MB | `SIO_IO_OF_RE` | Megabytes | Cumulative megabytes of smart IO offload results returned to the database. |
| Smart IO Offload Return MB/s | `SIO_IO_OF_RE_SEC` | Megabytes per second | Per-second megabytes of smart IO offload results returned to the database. |
| Smart IO Pass-Through MB | `SIO_IO_PA_TH` | Megabytes | Cumulative megabytes of I/O processed in pass-through mode (offload not applicable). |
| Smart IO Pass-Through MB/s | `SIO_IO_PA_TH_SEC` | Megabytes per second | Per-second megabytes of I/O processed in pass-through mode. |
| Smart IO Read from Flash Cache MB | `SIO_IO_RD_FC` | Megabytes | Cumulative megabytes read from the flash cache for smart IO processing. |
| Smart IO Read from Flash Cache + Disk MB | `SIO_IO_RD_FC_HD` | Megabytes | Cumulative megabytes read from the flash cache in combination with hard disk for smart IO processing. |
| Smart IO Read from Flash Cache + Disk MB/s | `SIO_IO_RD_FC_HD_SEC` | Megabytes per second | Per-second megabytes read from the flash cache in combination with hard disk for smart IO processing. |
| Smart IO Read from Flash Cache MB/s | `SIO_IO_RD_FC_SEC` | Megabytes per second | Per-second megabytes read from the flash cache for smart IO processing. |
| Smart IO Read from Hard Disk MB | `SIO_IO_RD_HD` | Megabytes | Cumulative megabytes read from the hard disk for smart IO processing. |
| Smart IO Read from Hard Disk MB/s | `SIO_IO_RD_HD_SEC` | Megabytes per second | Per-second megabytes read from the hard disk for smart IO processing. |
| Smart IO Offload Archive MB | `SIO_IO_RV_OF` | Megabytes | Cumulative megabytes of archive (cold) data processed by smart IO offload. |
| Smart IO Offload Archive MB/s | `SIO_IO_RV_OF_SEC` | Megabytes per second | Per-second megabytes of archive (cold) data processed by smart IO offload. |
| Smart IO Storage Index Saved MB | `SIO_IO_SI_SV` | Megabytes | Cumulative megabytes of I/O avoided due to storage index (SI) checks in smart IO. |
| Smart IO Storage Index Saved MB/s | `SIO_IO_SI_SV_SEC` | Megabytes per second | Per-second megabytes of I/O avoided due to storage index (SI) checks in smart IO. |

### OS CPU (10) {#os-cpu-10}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Server CPU Utilization - GNICE % | `OS_CPU_GNICE_PCT` | Percentage | Average CPU time spent running nice guest processes (percent). |
| Server CPU Utilization - Guest % | `OS_CPU_GUEST_PCT` | Percentage | Average CPU time spent running guest virtual machines (percent). |
| Server CPU Utilization - IOWait % | `OS_CPU_IOWAIT_PCT` | Percentage | Average CPU time waiting for I/O (percent). |
| Server CPU Utilization - Hardware IRQ % | `OS_CPU_IRQ_PCT` | Percentage | Average CPU time servicing hardware interrupts (percent). |
| Server CPU Utilization - Nice % | `OS_CPU_NICE_PCT` | Percentage | Average CPU time spent on nice (low-priority) user processes (percent). |
| Server CPU Utilization - Total % | `OS_CPU_PCT` | Percentage | Average total CPU utilization (user+sys, percent). |
| Server CPU Utilization - Soft IRQ % | `OS_CPU_SOFT_PCT` | Percentage | Average CPU time servicing software interrupts (percent). |
| Server CPU Utilization - Steal % | `OS_CPU_STEAL_PCT` | Percentage | Average CPU time stolen by other virtualized workloads (percent). |
| Server CPU Utilization - System % | `OS_CPU_SYS_PCT` | Percentage | Average CPU time in system (kernel) mode (percent). |
| Server CPU Utilization - User % | `OS_CPU_USR_PCT` | Percentage | Average CPU time in user mode (percent). |

### OS Disk (10) {#os-disk-10}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OS Disk Average Queue Size | `OS_IO_AQU_SZ` | Number | Average I/O queue size per disk. |
| OS Disk Read Throughput MB/s | `OS_IO_BY_R_SEC` | Megabytes per second | Per-second megabytes read from the disk. |
| OS Disk Write Throughput MB/s | `OS_IO_BY_W_SEC` | Megabytes per second | Per-second megabytes written to the disk. |
| OS Disk Read Request Rate | `OS_IO_RQ_R_SEC` | Per second | Per-second number of read requests issued to the disk. |
| OS Disk Average Read Request Size KB | `OS_IO_RQ_R_SZ` | Kilobytes | Average size (KB) of read requests issued to the disk. |
| OS Disk Write Request Rate | `OS_IO_RQ_W_SEC` | Per second | Per-second number of write requests issued to the disk. |
| OS Disk Average Write Request Size KB | `OS_IO_RQ_W_SZ` | Kilobytes | Average size (KB) of write requests issued to the disk. |
| OS Disk Utilization % | `OS_IO_UTIL_PCT` | Percentage | Disk utilization (percent of time the device was busy). |
| OS Disk Read Wait ms/req | `OS_IO_WT_R_RQ` | Milliseconds | Average wait time (ms per request) for read requests on the disk. |
| OS Disk Write Wait ms/req | `OS_IO_WT_W_RQ` | Milliseconds | Average wait time (ms per request) for write requests on the disk. |

### OS Network (2) {#os-network-2}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OS Network Receive Throughput MB/s | `OS_NET_RX_BY_SEC` | Megabytes per second | Per-second megabytes received on the network interface. |
| OS Network Transmit Throughput MB/s | `OS_NET_TX_BY_SEC` | Megabytes per second | Per-second megabytes transmitted on the network interface. |

### RDMA Network (16) {#rdma-network-16}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RDS Send Blocked Count | `EXW_RDS_CONG_SEND_BLOCKED` | Count | Cumulative count of RDS (Reliable Datagram Sockets) sends blocked due to congestion. |
| RDS Send Error Count | `EXW_RDS_CONG_SEND_ERROR` | Count | Cumulative count of RDS send errors due to congestion. |
| RDS MR 1M Pool Depleted Count | `EXW_RDS_IB_MR_1M_POOL_DEPLETED` | Count | Cumulative count of RDS InfiniBand 1M memory-region pool depletion events. |
| RDS RDMA MR 8K Pool Depleted Count | `EXW_RDS_IB_RDMA_MR_8K_POOL_DEPLETED` | Count | Cumulative count of RDS RDMA 8K memory-region pool depletion events. |
| RDS TX Stalled Count | `EXW_RDS_IB_TX_STALLED` | Count | Cumulative count of RDS InfiniBand transmit stalls (congestion indicator). |
| RoCE Local ACK Timeout Errors | `EXW_ROCE_LOCAL_ACK_TIMEOUT_ERR` | Count | Cumulative count of RoCE local ACK timeout errors on the device. |
| RoCE CNP Packets Sent | `EXW_ROCE_NP_CNP_SENT` | Count | Cumulative count of RoCE congestion notification packets (CNP) sent. |
| RoCE ECN Marked Packets | `EXW_ROCE_NP_ECN_MARKED_ROCE_PACKETS` | Count | Cumulative count of RoCE packets marked with ECN (explicit congestion notification). |
| RoCE Pause Frames | `EXW_ROCE_PAUSE` | Count | Cumulative count of RoCE link-level pause frames observed. |
| RoCE RNR NAK Retry Errors | `EXW_ROCE_RNR_NAK_RETRY_ERR` | Count | Cumulative count of RoCE receiver-not-ready (RNR) NAK retry errors. |
| RoCE CNP Packets Handled | `EXW_ROCE_RP_CNP_HANDLED` | Count | Cumulative count of RoCE congestion notification packets handled on the response path. |
| RoCE CNP Packets Ignored | `EXW_ROCE_RP_CNP_IGNORED` | Count | Cumulative count of RoCE congestion notification packets ignored on the response path. |
| RoCE Received MB | `EXW_ROCE_RX_BY` | Megabytes | Cumulative megabytes received on the RoCE network device/queue. |
| RoCE Receive Throughput MB/s | `EXW_ROCE_RX_BY_SEC` | Megabytes per second | Per-second megabytes received on the RoCE network device. |
| RoCE Transmitted MB | `EXW_ROCE_TX_BY` | Megabytes | Cumulative megabytes transmitted on the RoCE network device/queue. |
| RoCE Transmit Throughput MB/s | `EXW_ROCE_TX_BY_SEC` | Megabytes per second | Per-second megabytes transmitted on the RoCE network device. |

## Related documentation {#related-documentation}

-   [Oracle Exadata KPI reference](csv-kpi-reference-oracle-exadata.md)
