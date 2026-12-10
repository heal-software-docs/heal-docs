---
title: "Filebeat KPI reference"
description: "KPI names, identifiers, units and descriptions for Filebeat in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.792Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "056c7882-acbb-42cc-a113-9a9490d7a853"
---

Component key: `Filebeat`. Inventory type: Services.

See also: [Backend Configuration for OTEL Data Ingestion](backend-configuration-for-otel-data-ingestion.md).

## CPU {#cpu}

Category identifier: `Filebeat_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Total Time | `FB_CPU_TOTAL_TIME` | Milliseconds | Total CPU time consumed by Filebeat (user + system). |
| CPU User Time | `FB_CPU_USER_TIME` | Milliseconds | CPU time spent executing Filebeat user-level code. |
| CPU System Time | `FB_CPU_SYSTEM_TIME` | Milliseconds | CPU time spent by the kernel on behalf of Filebeat. |

## Harvester and File Handling KPIs {#harvester-and-file-handling-kpis}

Category identifier: `Filebeat_Harvester`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Active Harvesters | `FB_HARVESTER_RUNNING` | Count | Number of active harvester processes reading log files. |
| Open Log Files | `FB_HARVESTER_OPEN_FILES` | Count | Count of log files currently opened by Filebeat. |
| Harvesters Started | `FB_HARVESTER_STARTED` | Count | Total number of harvesters started since Filebeat launch. |
| Harvesters Closed | `FB_HARVESTER_CLOSED` | Count | Total number of harvesters stopped or closed. |
| Skipped Files | `FB_HARVERSTER_SKIPPED` | Count | Number of files skipped due to configuration or state conditions. |
| Files Renamed | `FB_HARVERSTER_FILES_RENAMED` | Count | Number of files detected as renamed during harvesting. |
| Files Truncated | `FB_HARVERSTER_FILES_TRUNCATE` | Count | Number of files detected as truncated (e.g., log rotation). |

## Health {#health}

Category identifier: `Filebeat_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `FB_FILE_DESCRIPTOR` | Count | Number of file descriptors currently opened by Filebeat. |

## Ingestion KPIs {#ingestion-kpis}

Category identifier: `Filebeat_Ingestion`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Events Read | `FB_EVENTS_ADDED` | Count | Total number of log events read from input sources. |
| Events Processed | `FB_EVENTS_DONE` | Count | Number of events successfully processed by Filebeat. |
| Active Events | `FB_EVENTS_ACTIVE` | Count | Number of events currently in processing. |

## Memory {#memory}

Category identifier: `Filebeat_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Resident Memory | `FB_MEMSTATS_RSS` | Bytes | Physical memory currently used by the Filebeat process. |
| Allocated Heap | `FB_MEMSTATS_MEM_ALLOC` | Bytes | Amount of heap memory allocated by the Filebeat runtime. |
| Next GC Threshold | `FB_MEMSTATS_GC_NEXT` | Bytes | Heap size threshold at which the next garbage collection will be triggered. |

## Output KPIs {#output-kpis}

Category identifier: `Filebeat_Output_KPIs`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Output Events Total | `FB_OUTPUT_EVENTS_TOTAL` | Count | Total number of events sent to output destinations. |
| Events Acknowledged | `FB_OUTPUT_EVENTS_ACKED` | Count | Number of events acknowledged by the output destination. |
| Output Failures | `FB_OUTPUT_EVENTS_FAILED` | Count | Number of failures while sending events to output. |
| Output Dropped | `FB_OUTPUT_EVENTS_DROPPED` | Count | Number of events dropped due to output issues. |
| Output Active Events | `FB_OUTPUT_EVENTS_ACTIVE` | Count | Number of events currently pending in the output queue. |
| Output Bytes Written | `FB_OUTPUT_WRITE_BYTES` | Bytes | Total number of bytes written to output destinations. |
| Output Write Errors | `FB_OUTPUT_WRITE_ERRORS` | Count | Number of errors encountered while writing output data. |

## Pipeline Processing KPIs {#pipeline-processing-kpis}

Category identifier: `Filebeat_Pipeline`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Pipeline Events Total | `FB_PIPELINE_EVENTS_TOTAL` | Count | Total number of events entering the processing pipeline. |
| Events Filtered | `FB_PIPELINE_EVENTS_FILTERED` | Count | Number of events dropped due to filtering rules. |
| Events Published | `FB_PIPELINE_EVENTS_PUBLISHED` | Count | Number of events successfully published to outputs. |
| Pipeline Retries | `FB_PIPELINE_EVENTS_RETRY` | Count | Number of retry attempts made by the processing pipeline. |
| Pipeline Failures | `FB_PIPELINE_EVENTS_FAILED` | Count | Number of pipeline processing failures. |
| Active Pipeline Events | `FB_PIPELINE_EVENTS_ACTIVE` | Count | Number of events currently being processed in the pipeline. |

## Registry KPIs {#registry-kpis}

Category identifier: `Filebeat_Registry_KPIs`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Registry States | `FB_REGISTAR_STATE_CURRENT` | Count | Number of file state entries maintained in the registry. |
| Registry Updates | `FB_REGISTAR_STATE_UPDATE` | Count | Total number of registry state updates (offset updates) |
| Registry Writes OK | `FB_REGISTAR_WRITE_SUCCESS` | Count | Number of successful writes of registry data to disk |
| Registry Write Failures | `FB_REGISTAR_WRITE_FAILE` | Count | Number of failed attempts to write registry to disk |

## Uptime {#uptime}

Category identifier: `Filebeat_Uptime`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Filebeat Uptime | `FB_UPTIME` | Milliseconds | Total time the Filebeat process has been running since last start. |
