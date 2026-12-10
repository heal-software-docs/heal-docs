---
title: "Oracle Exadata KPI reference"
description: "KPI names, identifiers, units and descriptions for Oracle Exadata in the HEAL component inventory."
reading_time: 28
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.685Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2fef9c49-060d-4077-b9fd-4340ad905236"
---

Component key: `Oracle Exadata`. Inventory type: Services.

## Cell {#cell}

Category identifier: `Oracle_Exadata_Cell`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell CPU Utilization | `CL_CPUT` | Percentage | CPU usage of the cell (percentage of total capacity). objectType=CELL metricType=Instantaneous. Sample: 0.36 % on mockexaceladm01. |
| Cell Memory Utilization | `CL_MEMUT` | Percentage | Memory utilization of the cell (percentage of total memory). objectType=CELL metricType=Instantaneous. Sample: 92 % on mockexaceladm01. |
| Cell Memory Utilization (CellSRV) | `CL_MEMUT_CS` | Percentage | Memory utilization of the cellsrv process on the cell. objectType=CELL metricType=Instantaneous. Sample: 84.23 % on mockexaceladm01. |
| Cell Memory Utilization (MS) | `CL_MEMUT_MS` | Percentage | Memory utilization of the Exadata management server (MS) on the cell. objectType=CELL metricType=Instantaneous. Sample: 0.09 % on mockexaceladm01. |
| Cell Power Consumption | `CL_POWER_CONSUMPTION` | Watt | Power consumption of the cell. objectType=CELL metricType=Instantaneous. Sample: 460 Watts on mockexaceladm01. |

## Cell Disk {#cell-disk}

Category identifier: `Oracle_Exadata_Cell_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell Disk IO Read MB (Large) | `CD_IO_BY_R_LG` | Megabytes | Cumulative megabytes read from the cell disk in large-block I/O. objectType=CELLDISK metricType=Cumulative. Sample: 12,697,262.71 MB on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Throughput MB/s (Large) | `CD_IO_BY_R_LG_SEC` | Mega Bytes per Second | Per-second megabytes read from the cell disk in large-block I/O. objectType=CELLDISK metricType=Rate. Sample: 0 MB/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read MB (Scrubbing) | `CD_IO_BY_R_SCRUB` | Megabytes | Cumulative megabytes read from the cell disk for scrubbing purposes. objectType=CELLDISK metricType=Cumulative. Sample: 0 MB on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (8 objects). |
| Cell Disk IO Read Throughput MB/s (Scrubbing) | `CD_IO_BY_R_SCRUB_SEC` | Mega Bytes per Second | Per-second megabytes read from the cell disk for scrubbing purposes. objectType=CELLDISK metricType=Rate. Sample: 0 MB/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (8 objects). |
| Cell Disk IO Read MB (Small) | `CD_IO_BY_R_SM` | Megabytes | Cumulative megabytes read from the cell disk in small-block I/O. objectType=CELLDISK metricType=Cumulative. Sample: 162,538.73 MB on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Throughput MB/s (Small) | `CD_IO_BY_R_SM_SEC` | Mega Bytes per Second | Per-second megabytes read from the cell disk in small-block I/O. objectType=CELLDISK metricType=Rate. Sample: 0 MB/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write MB (Large) | `CD_IO_BY_W_LG` | Megabytes | Cumulative megabytes written to the cell disk in large-block I/O. objectType=CELLDISK metricType=Cumulative. Sample: 4,247,827.49 MB on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Throughput MB/s (Large) | `CD_IO_BY_W_LG_SEC` | Mega Bytes per Second | Per-second megabytes written to the cell disk in large-block I/O. objectType=CELLDISK metricType=Rate. Sample: 0 MB/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write MB (Small) | `CD_IO_BY_W_SM` | Megabytes | Cumulative megabytes written to the cell disk in small-block I/O. objectType=CELLDISK metricType=Cumulative. Sample: 278,291.05 MB on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Throughput MB/s (Small) | `CD_IO_BY_W_SM_SEC` | Mega Bytes per Second | Per-second megabytes written to the cell disk in small-block I/O. objectType=CELLDISK metricType=Rate. Sample: 0 MB/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Requests (Large) | `CD_IO_RQ_R_LG` | Count | Cumulative number of large-block read requests against the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 16,138,516 IO requests on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Request Rate (Large) | `CD_IO_RQ_R_LG_SEC` | PerSecond | Per-second number of large-block read requests against the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0 IO/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Requests (Scrubbing) | `CD_IO_RQ_R_SCRUB` | Count | Cumulative number of read requests against the cell disk for scrubbing purposes. objectType=CELLDISK metricType=Cumulative. Sample: 0 IO requests on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (8 objects). |
| Cell Disk IO Read Request Rate (Scrubbing) | `CD_IO_RQ_R_SCRUB_SEC` | PerSecond | Per-second number of read requests against the cell disk for scrubbing purposes. objectType=CELLDISK metricType=Rate. Sample: 0 IO/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (8 objects). |
| Cell Disk IO Read Requests (Small) | `CD_IO_RQ_R_SM` | Count | Cumulative number of small-block read requests against the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 3,518,573 IO requests on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Request Rate (Small) | `CD_IO_RQ_R_SM_SEC` | PerSecond | Per-second number of small-block read requests against the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0.53 IO/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Requests (Large) | `CD_IO_RQ_W_LG` | Count | Cumulative number of large-block write requests issued to the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 5,260,075 IO requests on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Request Rate (Large) | `CD_IO_RQ_W_LG_SEC` | PerSecond | Per-second number of large-block write requests issued to the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0 IO/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Requests (Small) | `CD_IO_RQ_W_SM` | Count | Cumulative number of small-block write requests issued to the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 16,341,248 IO requests on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Request Rate (Small) | `CD_IO_RQ_W_SM_SEC` | PerSecond | Per-second number of small-block write requests issued to the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0.67 IO/sec on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Time (Large) | `CD_IO_TM_R_LG` | Microseconds | Cumulative time (us) spent servicing large-block reads on the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 46,476,881,441 us on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Latency us/req (Large) | `CD_IO_TM_R_LG_RQ` | Microseconds | Average large-block read latency (us per request) on the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Time (Small) | `CD_IO_TM_R_SM` | Microseconds | Cumulative time (us) spent servicing small-block reads on the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 1,891,378,997 us on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Read Latency us/req (Small) | `CD_IO_TM_R_SM_RQ` | Microseconds | Average small-block read latency (us per request) on the cell disk. objectType=CELLDISK metricType=Rate. Sample: 29.28 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Time (Large) | `CD_IO_TM_W_LG` | Microseconds | Cumulative time (us) spent servicing large-block writes on the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 10,097,707,269 us on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Latency us/req (Large) | `CD_IO_TM_W_LG_RQ` | Microseconds | Average large-block write latency (us per request) on the cell disk. objectType=CELLDISK metricType=Rate. Sample: 0 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Time (Small) | `CD_IO_TM_W_SM` | Microseconds | Cumulative time (us) spent servicing small-block writes on the cell disk. objectType=CELLDISK metricType=Cumulative. Sample: 1,471,243,389 us on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |
| Cell Disk IO Write Latency us/req (Small, Client) | `CD_IO_TM_W_SM_CLIENT_RQ` | Microseconds | Average small-block write latency (us per request) for client I/O, excluding flash log writes. objectType=CELLDISK metricType=Rate. Sample: 162 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01, CF\_07\_mockexaceladm01 (6 objects). |
| Cell Disk IO Write Latency us/req (Small, Flash Log) | `CD_IO_TM_W_SM_LOG_RQ` | Microseconds | Average latency (us per request) of small writes made to the flash log. objectType=CELLDISK metricType=Rate. Sample: 407.38 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_03\_mockexaceladm01 (2 objects). |
| Cell Disk IO Write Latency us/req (Small) | `CD_IO_TM_W_SM_RQ` | Microseconds | Average small-block write latency (us per request) on the cell disk (all writes). objectType=CELLDISK metricType=Rate. Sample: 118.05 us/request on CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - CF\_00\_mockexaceladm01, CF\_01\_mockexaceladm01, CF\_02\_mockexaceladm01, CF\_03\_mockexaceladm01, CF\_04\_mockexaceladm01, CF\_05\_mockexaceladm01... (12 objects). |

## Cell Memory {#cell-memory}

Category identifier: `Oracle_Exadata_Cell_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cell Memory Available (Cell GB) | `EXW_CELLMEM_CELL_AVAIL` | Gigabytes | Memory (GB) available to the cell as reported by the cell. objectType=SERVER metricType=Instantaneous. Sample: 1,363 GB on SERVER. |
| Cell Memory Available % | `EXW_CELLMEM_CELL_AVAIL_PCT` | Percentage | Percentage of cell memory available. objectType=SERVER metricType=Instantaneous. Sample: 90.45 % on SERVER. |
| Cell Memory Used - CellSRV (GB) | `EXW_CELLMEM_CELL_CELLSRV` | Gigabytes | Memory (GB) used by the cellsrv process on the cell. objectType=SERVER metricType=Instantaneous. Sample: 133.8 GB on SERVER. |
| Cell Memory Used - Kernel (GB) | `EXW_CELLMEM_CELL_KNL` | Gigabytes | Memory (GB) used by the kernel on the cell. objectType=SERVER metricType=Instantaneous. Sample: 7.2 GB on SERVER. |
| Cell Memory Used - Offload (GB) | `EXW_CELLMEM_CELL_OFFLOAD` | Gigabytes | Memory (GB) used by offload processing on the cell. objectType=SERVER metricType=Instantaneous. Sample: 2.8 GB on SERVER. |
| OS Memory Available (GB) | `EXW_CELLMEM_OS_AVAIL` | Gigabytes | Memory (GB) available to the OS on the cell server. objectType=SERVER metricType=Instantaneous. Sample: 114.1 GB on SERVER. |
| OS Memory Available % | `EXW_CELLMEM_OS_AVAIL_PCT` | Percentage | Percentage of OS memory available on the cell server. objectType=SERVER metricType=Instantaneous. Sample: 7.54 % on SERVER. |
| OS Memory Used - Kernel (GB) | `EXW_CELLMEM_OS_KNL` | Gigabytes | Memory (GB) used by the kernel as reported by the OS. objectType=SERVER metricType=Instantaneous. Sample: 7.2 GB on SERVER. |
| OS Memory Total (GB) | `EXW_CELLMEM_OS_TOTAL` | Gigabytes | Total memory (GB) of the cell server. objectType=SERVER metricType=Instantaneous. Sample: 1,512.7 GB on SERVER. |
| OS Memory Used - User (GB) | `EXW_CELLMEM_OS_USR` | Gigabytes | Memory (GB) used in user space as reported by the OS. objectType=SERVER metricType=Instantaneous. Sample: 1,391.4 GB on SERVER. |
| Cell Memory Used - Other Services (GB) | `EXW_CELLMEM_OTHER_SERV` | Gigabytes | Memory (GB) used by other services on the cell. objectType=SERVER metricType=Instantaneous. Sample: 0 GB on SERVER. |

## Flash Cache {#flash-cache}

Category identifier: `Oracle_Exadata_Flash_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Flash Cache KEEP Space Used MB | `FC_BYKEEP_USED` | Megabytes | Flash cache space (MB) used for KEEP objects. objectType=FLASHCACHE metricType=Instantaneous. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Allocated MB | `FC_BY_ALLOCATED` | Megabytes | Flash cache space (MB) allocated. objectType=FLASHCACHE metricType=Instantaneous. Sample: 25,865,009.88 MB on FLASHCACHE. |
| Flash Cache Dirty MB | `FC_BY_ALLOCATED_DIRTY` | Megabytes | Flash cache space (MB) holding dirty (not yet written to disk) data. objectType=FLASHCACHE metricType=Instantaneous. Sample: 5,445,861.25 MB on FLASHCACHE. |
| Flash Cache Allocated MB (OLTP) | `FC_BY_ALLOCATED_OLTP` | Megabytes | Flash cache space (MB) allocated for OLTP workloads. objectType=FLASHCACHE metricType=Instantaneous. Sample: 25,498,621 MB on FLASHCACHE. |
| Flash Cache Columnar Space Used MB | `FC_COL_BY_USED` | Megabytes | Flash cache space (MB) used by the columnar cache. objectType=FLASHCACHE metricType=Instantaneous. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Columnar Read MB | `FC_COL_IO_BY_R` | Megabytes | Cumulative megabytes of columnar reads satisfied from the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Columnar Read MB (Eligible) | `FC_COL_IO_BY_R_ELIGIBLE` | Megabytes | Cumulative megabytes of reads eligible for columnar cache access. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Columnar Read MB/s (Eligible) | `FC_COL_IO_BY_R_ELIGIBLE_SEC` | Mega Bytes per Second | Per-second megabytes of reads eligible for columnar cache access. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Columnar Read Throughput MB/s | `FC_COL_IO_BY_R_SEC` | Mega Bytes per Second | Per-second megabytes of columnar reads from the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Columnar Read MB (Saved) | `FC_COL_IO_BY_SAVED` | Megabytes | Cumulative megabytes of disk reads avoided due to columnar cache hits. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Columnar Saved MB/s | `FC_COL_IO_BY_SAVED_SEC` | Mega Bytes per Second | Per-second megabytes of disk reads avoided due to columnar cache hits. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Columnar Populate Write MB | `FC_COL_IO_BY_W_POPULATE` | Megabytes | Cumulative megabytes written to populate the columnar cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 MB on FLASHCACHE. |
| Flash Cache Columnar Populate MB/s | `FC_COL_IO_BY_W_POPULATE_SEC` | Mega Bytes per Second | Per-second megabytes written to populate the columnar cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Columnar Read Requests | `FC_COL_IO_RQ_R` | Count | Cumulative number of columnar cache read requests. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 IO requests on FLASHCACHE. |
| Flash Cache Columnar Read Request Rate | `FC_COL_IO_RQ_R_SEC` | PerSecond | Per-second number of columnar cache read requests. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Columnar Populate Requests | `FC_COL_IO_RQ_W_POPULATE` | Count | Cumulative number of columnar cache populate write requests. objectType=FLASHCACHE metricType=Cumulative. Sample: 0 IO requests on FLASHCACHE. |
| Flash Cache Columnar Populate Request Rate | `FC_COL_IO_RQ_W_POPULATE_SEC` | PerSecond | Per-second number of columnar cache populate write requests. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read MB | `FC_IO_BY_R` | Megabytes | Cumulative megabytes read from the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 52,509,743.6 MB on FLASHCACHE. |
| Flash Cache Read MB (Disk Writer) | `FC_IO_BY_R_DISK_WRITER` | Megabytes | Cumulative megabytes read from the flash cache by the disk writer. objectType=FLASHCACHE metricType=Cumulative. Sample: 28,078,251.62 MB on FLASHCACHE. |
| Flash Cache Read MB/s (Disk Writer) | `FC_IO_BY_R_DISK_WRITER_SEC` | Mega Bytes per Second | Per-second megabytes read from the flash cache by the disk writer. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Read MB (DW) | `FC_IO_BY_R_DW` | Megabytes | Cumulative megabytes read from the flash cache on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Cumulative. Sample: 17,431,452.96 MB on FLASHCACHE. |
| Flash Cache Read MB/s (DW) | `FC_IO_BY_R_DW_SEC` | Mega Bytes per Second | Per-second megabytes read from the flash cache on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Read MB (Miss) | `FC_IO_BY_R_MISS` | Megabytes | Cumulative megabytes of flash cache read requests that missed the cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 1,073,698.96 MB on FLASHCACHE. |
| Flash Cache Read MB/s (Miss) | `FC_IO_BY_R_MISS_SEC` | Mega Bytes per Second | Per-second megabytes of flash cache read requests that missed the cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Read Throughput MB/s | `FC_IO_BY_R_SEC` | Mega Bytes per Second | Per-second megabytes read from the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Read MB (Bypass) | `FC_IO_BY_R_SKIP` | Megabytes | Cumulative megabytes of I/O that bypassed (skipped) the flash cache for reads. objectType=FLASHCACHE metricType=Cumulative. Sample: 140,450,494.76 MB on FLASHCACHE. |
| Flash Cache Read MB/s (Bypass) | `FC_IO_BY_R_SKIP_SEC` | Mega Bytes per Second | Per-second megabytes of I/O that bypassed (skipped) the flash cache for reads. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Write MB | `FC_IO_BY_W` | Megabytes | Cumulative megabytes written to the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 59,595,829.97 MB on FLASHCACHE. |
| Flash Cache Write MB (Disk Writer) | `FC_IO_BY_W_DISK_WRITER` | Megabytes | Cumulative megabytes written to the flash cache by the disk writer. objectType=FLASHCACHE metricType=Cumulative. Sample: 20,488,884.51 MB on FLASHCACHE. |
| Flash Cache Write MB/s (Disk Writer) | `FC_IO_BY_W_DISK_WRITER_SEC` | Mega Bytes per Second | Per-second megabytes written to the flash cache by the disk writer. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Write MB (Metadata) | `FC_IO_BY_W_METADATA` | Megabytes | Cumulative megabytes of metadata written to the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 4,731,141.69 MB on FLASHCACHE. |
| Flash Cache Write MB/s (Metadata) | `FC_IO_BY_W_METADATA_SEC` | Mega Bytes per Second | Per-second megabytes of metadata written to the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Populate Write MB | `FC_IO_BY_W_POPULATE` | Megabytes | Cumulative megabytes written to populate the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 4,154,261.24 MB on FLASHCACHE. |
| Flash Cache Populate MB/s | `FC_IO_BY_W_POPULATE_SEC` | Mega Bytes per Second | Per-second megabytes written to populate the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Write Throughput MB/s | `FC_IO_BY_W_SEC` | Mega Bytes per Second | Per-second megabytes written to the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0.03 MB/sec on FLASHCACHE. |
| Flash Cache Write MB (Bypass) | `FC_IO_BY_W_SKIP` | Megabytes | Cumulative megabytes of I/O that bypassed (skipped) the flash cache for writes. objectType=FLASHCACHE metricType=Cumulative. Sample: 18,613,822.84 MB on FLASHCACHE. |
| Flash Cache Write MB/s (Bypass) | `FC_IO_BY_W_SKIP_SEC` | Mega Bytes per Second | Per-second megabytes of I/O that bypassed (skipped) the flash cache for writes. objectType=FLASHCACHE metricType=Rate. Sample: 0 MB/sec on FLASHCACHE. |
| Flash Cache Read Requests | `FC_IO_RQ_R` | Count | Cumulative number of read requests serviced by the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 260,815,381 IO requests on FLASHCACHE. |
| Flash Cache Read Requests (Disk Writer) | `FC_IO_RQ_R_DISK_WRITER` | Count | Cumulative number of flash cache read requests issued by the disk writer. objectType=FLASHCACHE metricType=Cumulative. Sample: 224,476,980 IO requests on FLASHCACHE. |
| Flash Cache Read Request Rate (Disk Writer) | `FC_IO_RQ_R_DISK_WRITER_SEC` | PerSecond | Per-second number of flash cache read requests issued by the disk writer. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read Requests (DW) | `FC_IO_RQ_R_DW` | Count | Cumulative number of flash cache read requests on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Cumulative. Sample: 19,498,216 IO requests on FLASHCACHE. |
| Flash Cache Read Request Rate (DW) | `FC_IO_RQ_R_DW_SEC` | PerSecond | Per-second number of flash cache read requests on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read Requests (Miss) | `FC_IO_RQ_R_MISS` | Count | Cumulative number of flash cache read requests that missed the cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 17,206,957 IO requests on FLASHCACHE. |
| Flash Cache Read Requests (Miss, DW) | `FC_IO_RQ_R_MISS_DW` | Count | Cumulative number of flash cache read requests that missed the cache on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Cumulative. Sample: 1,866,693 IO requests on FLASHCACHE. |
| Flash Cache Read Request Rate (Miss, DW) | `FC_IO_RQ_R_MISS_DW_SEC` | PerSecond | Per-second number of flash cache read requests that missed the cache on behalf of the disk writer (DW). objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read Request Rate (Miss) | `FC_IO_RQ_R_MISS_SEC` | PerSecond | Per-second number of flash cache read requests that missed the cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read Request Rate | `FC_IO_RQ_R_SEC` | PerSecond | Per-second number of read requests serviced by the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Read Requests (Bypass) | `FC_IO_RQ_R_SKIP` | Count | Cumulative number of read requests that bypassed (skipped) the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 162,878,434 IO requests on FLASHCACHE. |
| Flash Cache Read Request Rate (Bypass) | `FC_IO_RQ_R_SKIP_SEC` | PerSecond | Per-second number of read requests that bypassed (skipped) the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 8.53 IO/sec on FLASHCACHE. |
| Flash Cache Write Requests | `FC_IO_RQ_W` | Count | Cumulative number of write requests issued to the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 2,631,164,075 IO requests on FLASHCACHE. |
| Flash Cache Write Requests (Disk Writer) | `FC_IO_RQ_W_DISK_WRITER` | Count | Cumulative number of flash cache write requests issued by the disk writer. objectType=FLASHCACHE metricType=Cumulative. Sample: 129,838,966 IO requests on FLASHCACHE. |
| Flash Cache Write Request Rate (Disk Writer) | `FC_IO_RQ_W_DISK_WRITER_SEC` | PerSecond | Per-second number of flash cache write requests issued by the disk writer. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Write Requests (Metadata) | `FC_IO_RQ_W_METADATA` | Count | Cumulative number of metadata write requests issued to the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 605,586,136 IO requests on FLASHCACHE. |
| Flash Cache Write Request Rate (Metadata) | `FC_IO_RQ_W_METADATA_SEC` | PerSecond | Per-second number of metadata write requests issued to the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Populate Requests | `FC_IO_RQ_W_POPULATE` | Count | Cumulative number of populate write requests issued to the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 43,352,984 IO requests on FLASHCACHE. |
| Flash Cache Populate Request Rate | `FC_IO_RQ_W_POPULATE_SEC` | PerSecond | Per-second number of populate write requests issued to the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0 IO/sec on FLASHCACHE. |
| Flash Cache Write Request Rate | `FC_IO_RQ_W_SEC` | PerSecond | Per-second number of write requests issued to the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 4.62 IO/sec on FLASHCACHE. |
| Flash Cache Write Requests (Bypass) | `FC_IO_RQ_W_SKIP` | Count | Cumulative number of write requests that bypassed (skipped) the flash cache. objectType=FLASHCACHE metricType=Cumulative. Sample: 24,864,932 IO requests on FLASHCACHE. |
| Flash Cache Write Request Rate (Bypass) | `FC_IO_RQ_W_SKIP_SEC` | PerSecond | Per-second number of write requests that bypassed (skipped) the flash cache. objectType=FLASHCACHE metricType=Rate. Sample: 0.67 IO/sec on FLASHCACHE. |

## Flash Log {#flash-log}

Category identifier: `Oracle_Exadata_Flash_Log`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Flash Log Write MB (Database) | `FL_IO_DB_BY_W` | Megabytes | Cumulative megabytes written to the flash log on behalf of the database. objectType=FLASHLOG metricType=Cumulative. Sample: 15,343,759.6 MB on FLASHLOG. |
| Flash Log Write MB/s (Database) | `FL_IO_DB_BY_W_SEC` | Mega Bytes per Second | Per-second megabytes written to the flash log on behalf of the database. objectType=FLASHLOG metricType=Instantaneous. Sample: 0 MB/sec on FLASHLOG. |
| Flash Log Write MB (Flash Cache) | `FL_IO_FL_BY_W` | Megabytes | Cumulative megabytes written to the flash log on behalf of flash cache writes. objectType=FLASHLOG metricType=Cumulative. Sample: 15,961,271.02 MB on FLASHLOG. |
| Flash Log Write MB/s (Flash Cache) | `FL_IO_FL_BY_W_SEC` | Mega Bytes per Second | Per-second megabytes written to the flash log on behalf of flash cache writes. objectType=FLASHLOG metricType=Instantaneous. Sample: 0.01 MB/sec on FLASHLOG. |
| Flash Log Write Time | `FL_IO_TM_W` | Microseconds | Cumulative time (us) spent writing to the flash log. objectType=FLASHLOG metricType=Cumulative. Sample: 9,592,541,461 us on FLASHLOG. |
| Flash Log Write Latency us/req | `FL_IO_TM_W_RQ` | Microseconds | Average latency (us per request) of flash log writes. objectType=FLASHLOG metricType=Rate. Sample: 238.03 us/request on FLASHLOG. |
| Flash Log Write MB | `FL_IO_W` | Count | Cumulative megabytes written to the flash log. objectType=FLASHLOG metricType=Cumulative. Sample: 243,077,998 IO requests on FLASHLOG. |
| Flash Log Request Time | `FL_RQ_TM_W` | Microseconds | Cumulative time (us) spent servicing flash log write requests. objectType=FLASHLOG metricType=Cumulative. Sample: 25,099,910,564 us on FLASHLOG. |
| Flash Log Request Latency us/req | `FL_RQ_TM_W_RQ` | Microseconds | Average time (us per request) spent servicing flash log write requests. objectType=FLASHLOG metricType=Rate. Sample: 360.28 us/request on FLASHLOG. |
| Flash Log Write Requests | `FL_RQ_W` | Count | Cumulative number of write requests made to the flash log. objectType=FLASHLOG metricType=Cumulative. Sample: 243,135,783 IO requests on FLASHLOG. |

## Grid Disk {#grid-disk}

Category identifier: `Oracle_Exadata_Grid_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Grid Disk Flash Cache Hit Ratio % | `GD_FC_HIT_RATIO_PCT` | Percentage | Flash cache hit ratio percentage observed at the grid disk level. objectType=GRIDDISK metricType=Instantaneous. Sample: 0 % on DATAC1\_CF\_00\_mockexaceladm01. Group KPI: script emits one line per objectName - DATAC1\_CF\_00\_mockexaceladm01, DATAC1\_CF\_01\_mockexaceladm01, DATAC1\_CF\_02\_mockexaceladm01, DATAC1\_CF\_03\_mockexaceladm01, DATAC1\_CF\_04\_mockexaceladm01, DATAC1\_CF\_05\_mockexaceladm01... (24 objects). |

## IORM Flash Cache {#iorm-flash-cache}

Category identifier: `Oracle_Exadata_IORM_Flash_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Flash Cache IO Requests (Large) | `DB_CF_IO_RQ_LG` | Count | Cumulative number of large-block flash cache I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 130,204 IO requests on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Request Rate (Large) | `DB_CF_IO_RQ_LG_SEC` | PerSecond | Per-second number of large-block flash cache I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 IO/sec on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Requests (Small) | `DB_CF_IO_RQ_SM` | Count | Cumulative number of small-block flash cache I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 8,328,457 IO requests on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Request Rate (Small) | `DB_CF_IO_RQ_SM_SEC` | PerSecond | Per-second number of small-block flash cache I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 4.93 IO/sec on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Time (Large) | `DB_CF_IO_TM_LG` | Microseconds | Cumulative time (us) the database spent on large-block flash cache I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 us on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Latency us/req (Large) | `DB_CF_IO_TM_LG_RQ` | Microseconds | Average large-block flash cache I/O latency (us per request) for the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 us/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Time (Small) | `DB_CF_IO_TM_SM` | Microseconds | Cumulative time (us) the database spent on small-block flash cache I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 us on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Latency us/req (Small) | `DB_CF_IO_TM_SM_RQ` | Microseconds | Average small-block flash cache I/O latency (us per request) for the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 us/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Wait Time ms (Large) | `DB_CF_IO_WT_LG` | Milliseconds | Cumulative wait time (ms) of the database for large-block flash cache I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 ms on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Wait ms/req (Large) | `DB_CF_IO_WT_LG_RQ` | Milliseconds | Average wait time (ms per request) of the database for large-block flash cache I/O. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 ms/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Wait Time ms (Small) | `DB_CF_IO_WT_SM` | Milliseconds | Cumulative wait time (ms) of the database for small-block flash cache I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 ms on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache IO Wait ms/req (Small) | `DB_CF_IO_WT_SM_RQ` | Milliseconds | Average wait time (ms per request) of the database for small-block flash cache I/O. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 ms/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Cache Allocated MB | `DB_FC_BY_ALLOCATED` | Megabytes | Flash cache space (MB) allocated to the database. objectType=IORM\_DATABASE metricType=Instantaneous. Sample: 0 MB on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |

## IORM Flash Disk {#iorm-flash-disk}

Category identifier: `Oracle_Exadata_IORM_Flash_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Flash Disk IO Requests (Large) | `DB_FD_IO_RQ_LG` | Count | Cumulative number of large-block flash disk I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 2,152,885 IO requests on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Request Rate (Large) | `DB_FD_IO_RQ_LG_SEC` | PerSecond | Per-second number of large-block flash disk I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 IO/sec on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Requests (Small) | `DB_FD_IO_RQ_SM` | Count | Cumulative number of small-block flash disk I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 2,589,130 IO requests on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Request Rate (Small) | `DB_FD_IO_RQ_SM_SEC` | PerSecond | Per-second number of small-block flash disk I/O requests issued by the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 IO/sec on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Time (Large) | `DB_FD_IO_TM_LG` | Microseconds | Cumulative time (us) the database spent on large-block flash disk I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 1,650 us on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Latency us/req (Large) | `DB_FD_IO_TM_LG_RQ` | Microseconds | Average large-block flash disk I/O latency (us per request) for the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 us/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Time (Small) | `DB_FD_IO_TM_SM` | Microseconds | Cumulative time (us) the database spent on small-block flash disk I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 us on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Latency us/req (Small) | `DB_FD_IO_TM_SM_RQ` | Microseconds | Average small-block flash disk I/O latency (us per request) for the database. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 us/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Wait Time ms (Large) | `DB_FD_IO_WT_LG` | Milliseconds | Cumulative wait time (ms) of the database for large-block flash disk I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 ms on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Wait ms/req (Large) | `DB_FD_IO_WT_LG_RQ` | Milliseconds | Average wait time (ms per request) of the database for large-block flash disk I/O. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 ms/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Wait Time ms (Small) | `DB_FD_IO_WT_SM` | Milliseconds | Cumulative wait time (ms) of the database for small-block flash disk I/O. objectType=IORM\_DATABASE metricType=Cumulative. Sample: 0 ms on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |
| DB Flash Disk IO Wait ms/req (Small) | `DB_FD_IO_WT_SM_RQ` | Milliseconds | Average wait time (ms per request) of the database for small-block flash disk I/O. objectType=IORM\_DATABASE metricType=Rate. Sample: 0 ms/request on ASM. Group KPI: script emits one line per objectName - ASM, I012BAND, I013BANS, \_OTHER\_DATABASE\_ (4 objects). |

## OS CPU {#os-cpu}

Category identifier: `Oracle_Exadata_OS_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Server CPU Utilization - GNICE % | `OS_CPU_GNICE_PCT` | Percentage | Average CPU time spent running nice guest processes (percent). objectType=SERVER metricType=Rate. Sample: 0 % on SERVER. |
| Server CPU Utilization - Guest % | `OS_CPU_GUEST_PCT` | Percentage | Average CPU time spent running guest virtual machines (percent). objectType=SERVER metricType=Rate. Sample: 0 % on SERVER. |
| Server CPU Utilization - IOWait % | `OS_CPU_IOWAIT_PCT` | Percentage | Average CPU time waiting for I/O (percent). objectType=SERVER metricType=Rate. Sample: 0 % on SERVER. |
| Server CPU Utilization - Hardware IRQ % | `OS_CPU_IRQ_PCT` | Percentage | Average CPU time servicing hardware interrupts (percent). objectType=SERVER metricType=Rate. Sample: 0.09 % on SERVER. |
| Server CPU Utilization - Nice % | `OS_CPU_NICE_PCT` | Percentage | Average CPU time spent on nice (low-priority) user processes (percent). objectType=SERVER metricType=Rate. Sample: 0 % on SERVER. |
| Server CPU Utilization - Total % | `OS_CPU_PCT` | Percentage | Average total CPU utilization (user+sys, percent). objectType=SERVER metricType=Rate. Sample: 0.39 % on SERVER. |
| Server CPU Utilization - Soft IRQ % | `OS_CPU_SOFT_PCT` | Percentage | Average CPU time servicing software interrupts (percent). objectType=SERVER metricType=Rate. Sample: 0.02 % on SERVER. |
| Server CPU Utilization - Steal % | `OS_CPU_STEAL_PCT` | Percentage | Average CPU time stolen by other virtualized workloads (percent). objectType=SERVER metricType=Rate. Sample: 0 % on SERVER. |
| Server CPU Utilization - System % | `OS_CPU_SYS_PCT` | Percentage | Average CPU time in system (kernel) mode (percent). objectType=SERVER metricType=Rate. Sample: 0.1 % on SERVER. |
| Server CPU Utilization - User % | `OS_CPU_USR_PCT` | Percentage | Average CPU time in user mode (percent). objectType=SERVER metricType=Rate. Sample: 0.17 % on SERVER. |

## OS Disk {#os-disk}

Category identifier: `Oracle_Exadata_OS_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OS Disk Average Queue Size | `OS_IO_AQU_SZ` | Number | Average I/O queue size per disk. objectType=DISK metricType=Instantaneous. Sample: 0.27 on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Read Throughput MB/s | `OS_IO_BY_R_SEC` | Mega Bytes per Second | Per-second megabytes read from the disk. objectType=DISK metricType=Rate. Sample: 0 MB/sec on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Write Throughput MB/s | `OS_IO_BY_W_SEC` | Mega Bytes per Second | Per-second megabytes written to the disk. objectType=DISK metricType=Rate. Sample: 0.13 MB/sec on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Read Request Rate | `OS_IO_RQ_R_SEC` | PerSecond | Per-second number of read requests issued to the disk. objectType=DISK metricType=Rate. Sample: 0 IO/sec on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Average Read Request Size KB | `OS_IO_RQ_R_SZ` | Kilobytes | Average size (KB) of read requests issued to the disk. objectType=DISK metricType=Rate. Sample: 0 KB on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Write Request Rate | `OS_IO_RQ_W_SEC` | PerSecond | Per-second number of write requests issued to the disk. objectType=DISK metricType=Rate. Sample: 8.52 IO/sec on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Average Write Request Size KB | `OS_IO_RQ_W_SZ` | Kilobytes | Average size (KB) of write requests issued to the disk. objectType=DISK metricType=Rate. Sample: 963.01 KB on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Utilization % | `OS_IO_UTIL_PCT` | Percentage | Disk utilization (percent of time the device was busy). objectType=DISK metricType=Rate. Sample: 0.03 % on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Read Wait ms/req | `OS_IO_WT_R_RQ` | Milliseconds | Average wait time (ms per request) for read requests on the disk. objectType=DISK metricType=Rate. Sample: 0 ms/request on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |
| OS Disk Write Wait ms/req | `OS_IO_WT_W_RQ` | Milliseconds | Average wait time (ms per request) for write requests on the disk. objectType=DISK metricType=Rate. Sample: 0.24 ms/request on nvme0n1. Group KPI: script emits one line per objectName - nvme0n1, nvme0n2, nvme10n1, nvme11n1, nvme12n1, nvme13n1... (20 objects). |

## OS Network {#os-network}

Category identifier: `Oracle_Exadata_OS_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| OS Network Receive Throughput MB/s | `OS_NET_RX_BY_SEC` | Mega Bytes per Second | Per-second megabytes received on the network interface. objectType=NET\_INTERFACE metricType=Rate. Sample: 0 MB/sec on eth0. |
| OS Network Transmit Throughput MB/s | `OS_NET_TX_BY_SEC` | Mega Bytes per Second | Per-second megabytes transmitted on the network interface. objectType=NET\_INTERFACE metricType=Rate. Sample: 0 MB/sec on eth0. |

## RDMA Network {#rdma-network}

Category identifier: `Oracle_Exadata_RDMA_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RDS Send Blocked Count | `EXW_RDS_CONG_SEND_BLOCKED` | Count | Cumulative count of RDS (Reliable Datagram Sockets) sends blocked due to congestion. objectType=SERVER metricType=Cumulative. Sample: 0 on SERVER. |
| RDS Send Error Count | `EXW_RDS_CONG_SEND_ERROR` | Count | Cumulative count of RDS send errors due to congestion. objectType=SERVER metricType=Cumulative. Sample: 0 on SERVER. |
| RDS MR 1M Pool Depleted Count | `EXW_RDS_IB_MR_1M_POOL_DEPLETED` | Count | Cumulative count of RDS InfiniBand 1M memory-region pool depletion events. objectType=SERVER metricType=Cumulative. Sample: 0 on SERVER. |
| RDS RDMA MR 8K Pool Depleted Count | `EXW_RDS_IB_RDMA_MR_8K_POOL_DEPLETED` | Count | Cumulative count of RDS RDMA 8K memory-region pool depletion events. objectType=SERVER metricType=Cumulative. Sample: 0 on SERVER. |
| RDS TX Stalled Count | `EXW_RDS_IB_TX_STALLED` | Count | Cumulative count of RDS InfiniBand transmit stalls (congestion indicator). objectType=SERVER metricType=Cumulative. Sample: 4,854 on SERVER. |
| RoCE Local ACK Timeout Errors | `EXW_ROCE_LOCAL_ACK_TIMEOUT_ERR` | Count | Cumulative count of RoCE local ACK timeout errors on the device. objectType=DEVICE metricType=Cumulative. Sample: 0 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE CNP Packets Sent | `EXW_ROCE_NP_CNP_SENT` | Count | Cumulative count of RoCE congestion notification packets (CNP) sent. objectType=DEVICE metricType=Cumulative. Sample: 194,390 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE ECN Marked Packets | `EXW_ROCE_NP_ECN_MARKED_ROCE_PACKETS` | Count | Cumulative count of RoCE packets marked with ECN (explicit congestion notification). objectType=DEVICE metricType=Cumulative. Sample: 357,171 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE Pause Frames | `EXW_ROCE_PAUSE` | Count | Cumulative count of RoCE link-level pause frames observed. objectType=NETDEV\_QUEUE metricType=Cumulative. Sample: 0 on re0:0:Default(TCP). Group KPI: script emits one line per objectName - re0:0:Default(TCP), re0:1:Normal\_Large, re0:2:VIP\_Small, re0:3:VIP\_Large, re0:4:Normal\_Small, re0:5:VIP\_Small... (16 objects). |
| RoCE RNR NAK Retry Errors | `EXW_ROCE_RNR_NAK_RETRY_ERR` | Count | Cumulative count of RoCE receiver-not-ready (RNR) NAK retry errors. objectType=DEVICE metricType=Cumulative. Sample: 0 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE CNP Packets Handled | `EXW_ROCE_RP_CNP_HANDLED` | Count | Cumulative count of RoCE congestion notification packets handled on the response path. objectType=DEVICE metricType=Cumulative. Sample: 64,525,914 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE CNP Packets Ignored | `EXW_ROCE_RP_CNP_IGNORED` | Count | Cumulative count of RoCE congestion notification packets ignored on the response path. objectType=DEVICE metricType=Cumulative. Sample: 0 on mlx5\_0\_1. Group KPI: script emits one line per objectName - mlx5\_0\_1, mlx5\_0\_2 (2 objects). |
| RoCE Received MB | `EXW_ROCE_RX_BY` | Megabytes | Cumulative megabytes received on the RoCE network device/queue. objectType=NETDEV\_QUEUE metricType=Cumulative. Sample: 541,797.78 MB on re0:0:Default(TCP). Group KPI: script emits one line per objectName - re0:0:Default(TCP), re0:1:Normal\_Large, re0:2:VIP\_Small, re0:3:VIP\_Large, re0:4:Normal\_Small, re0:5:VIP\_Small... (16 objects). |
| RoCE Receive Throughput MB/s | `EXW_ROCE_RX_BY_SEC` | Mega Bytes per Second | Per-second megabytes received on the RoCE network device. objectType=DEVICE metricType=Rate. Sample: 0.07 MB/sec on re0:0:Default(TCP). Group KPI: script emits one line per objectName - re0:0:Default(TCP), re0:1:Normal\_Large, re0:2:VIP\_Small, re0:3:VIP\_Large, re0:4:Normal\_Small, re0:5:VIP\_Small... (16 objects). |
| RoCE Transmitted MB | `EXW_ROCE_TX_BY` | Megabytes | Cumulative megabytes transmitted on the RoCE network device/queue. objectType=NETDEV\_QUEUE metricType=Cumulative. Sample: 541,492.89 MB on re0:0:Default(TCP). Group KPI: script emits one line per objectName - re0:0:Default(TCP), re0:1:Normal\_Large, re0:2:VIP\_Small, re0:3:VIP\_Large, re0:4:Normal\_Small, re0:5:VIP\_Small... (16 objects). |
| RoCE Transmit Throughput MB/s | `EXW_ROCE_TX_BY_SEC` | Mega Bytes per Second | Per-second megabytes transmitted on the RoCE network device. objectType=DEVICE metricType=Rate. Sample: 0.07 MB/sec on re0:0:Default(TCP). Group KPI: script emits one line per objectName - re0:0:Default(TCP), re0:1:Normal\_Large, re0:2:VIP\_Small, re0:3:VIP\_Large, re0:4:Normal\_Small, re0:5:VIP\_Small... (16 objects). |

## Smart IO {#smart-io}

Category identifier: `Oracle_Exadata_Smart_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Smart IO CPU Time (Background) | `SIO_BG_CPU` | Microseconds | Cumulative CPU time (us) consumed by smart IO background processing. objectType=SMARTIO metricType=Cumulative. Sample: 0 us on SMARTIO. |
| Smart IO CPU Rate (Background) | `SIO_BG_CPU_SEC` | Microseconds | CPU time per second (us/sec) consumed by smart IO background processing. objectType=SMARTIO metricType=Rate. Sample: 0 us/sec on SMARTIO. |
| Smart IO CPU Time (Foreground) | `SIO_FG_CPU` | Microseconds | Cumulative CPU time (us) consumed by smart IO foreground processing. objectType=SMARTIO metricType=Cumulative. Sample: 883,830,667 us on SMARTIO. |
| Smart IO CPU Rate (Foreground) | `SIO_FG_CPU_SEC` | Microseconds | CPU time per second (us/sec) consumed by smart IO foreground processing. objectType=SMARTIO metricType=Rate. Sample: 0 us/sec on SMARTIO. |
| Smart IO Offload Eligible MB | `SIO_IO_EL_OF` | Megabytes | Cumulative megabytes of I/O eligible for smart IO offload processing. objectType=SMARTIO metricType=Cumulative. Sample: 103,723,247.26 MB on SMARTIO. |
| Smart IO Offload Eligible MB/s | `SIO_IO_EL_OF_SEC` | Mega Bytes per Second | Per-second megabytes of I/O eligible for smart IO offload processing. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Offload Return MB | `SIO_IO_OF_RE` | Megabytes | Cumulative megabytes of smart IO offload results returned to the database. objectType=SMARTIO metricType=Cumulative. Sample: 527,745.51 MB on SMARTIO. |
| Smart IO Offload Return MB/s | `SIO_IO_OF_RE_SEC` | Mega Bytes per Second | Per-second megabytes of smart IO offload results returned to the database. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Pass-Through MB | `SIO_IO_PA_TH` | Megabytes | Cumulative megabytes of I/O processed in pass-through mode (offload not applicable). objectType=SMARTIO metricType=Cumulative. Sample: 0 MB on SMARTIO. |
| Smart IO Pass-Through MB/s | `SIO_IO_PA_TH_SEC` | Mega Bytes per Second | Per-second megabytes of I/O processed in pass-through mode. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Read from Flash Cache MB | `SIO_IO_RD_FC` | Megabytes | Cumulative megabytes read from the flash cache for smart IO processing. objectType=SMARTIO metricType=Cumulative. Sample: 30,070,974.88 MB on SMARTIO. |
| Smart IO Read from Flash Cache + Disk MB | `SIO_IO_RD_FC_HD` | Megabytes | Cumulative megabytes read from the flash cache in combination with hard disk for smart IO processing. objectType=SMARTIO metricType=Cumulative. Sample: 1,777,128.68 MB on SMARTIO. |
| Smart IO Read from Flash Cache + Disk MB/s | `SIO_IO_RD_FC_HD_SEC` | Mega Bytes per Second | Per-second megabytes read from the flash cache in combination with hard disk for smart IO processing. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Read from Flash Cache MB/s | `SIO_IO_RD_FC_SEC` | Mega Bytes per Second | Per-second megabytes read from the flash cache for smart IO processing. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Read from Hard Disk MB | `SIO_IO_RD_HD` | Megabytes | Cumulative megabytes read from the hard disk for smart IO processing. objectType=SMARTIO metricType=Cumulative. Sample: 64,933,632.4 MB on SMARTIO. |
| Smart IO Read from Hard Disk MB/s | `SIO_IO_RD_HD_SEC` | Mega Bytes per Second | Per-second megabytes read from the hard disk for smart IO processing. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Offload Archive MB | `SIO_IO_RV_OF` | Megabytes | Cumulative megabytes of archive (cold) data processed by smart IO offload. objectType=SMARTIO metricType=Cumulative. Sample: 0 MB on SMARTIO. |
| Smart IO Offload Archive MB/s | `SIO_IO_RV_OF_SEC` | Mega Bytes per Second | Per-second megabytes of archive (cold) data processed by smart IO offload. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |
| Smart IO Storage Index Saved MB | `SIO_IO_SI_SV` | Megabytes | Cumulative megabytes of I/O avoided due to storage index (SI) checks in smart IO. objectType=SMARTIO metricType=Cumulative. Sample: 5,376,426.35 MB on SMARTIO. |
| Smart IO Storage Index Saved MB/s | `SIO_IO_SI_SV_SEC` | Mega Bytes per Second | Per-second megabytes of I/O avoided due to storage index (SI) checks in smart IO. objectType=SMARTIO metricType=Rate. Sample: 0 MB/sec on SMARTIO. |

## XRMEM Cache {#xrmem-cache}

Category identifier: `Oracle_Exadata_XRMEM_Cache`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| XRMEM Cache Allocated MB | `XRM_BY_ALLOCATED` | Megabytes | XRMEM cache space (MB) allocated. objectType=XRMEMCACHE metricType=Instantaneous. Sample: 1,279,661 MB on XRMEMCACHE. |
