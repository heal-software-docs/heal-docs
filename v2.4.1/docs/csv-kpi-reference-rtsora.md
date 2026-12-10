---
title: "RTSORA KPI reference"
description: "KPI names, identifiers, units and descriptions for RTSORA in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.114Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e92413ef-479b-452b-acd7-2fc94d1edaf3"
---

Component key: `RTSORA`. Inventory type: Application Server.

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Key Value | `KEY_VALUE` | Text | Modification status of the Key Value pairs in the configured file |
| File Watch | `FILE_WATCH` | Text | Monitors file changes in a directory or a specific file. |

## File Update Status {#file-update-status}

Category identifier: `File_Update_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| File Update Status | `FILE_UPDATE_STATUS` | Count | It indicates whether the configured file has been modified within the last 5 minutes |
| Folder Based File Update Status | `FOLDER_BASED_FILE_UPDATE_STATUS` | Count | It indicates whether the configured file has been modified within the last 5 minutes |

## Network Connections {#network-connections}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Outbound Established | `OUTBOUND_ESTABLISHED` | Count | The number of outbound network connections that are in the "ESTABLISHED" state |
| Outbound Close Wait | `OUTBOUND_CLOSE_WAIT` | Count | The number of outbound network connections that are in the "CLOSE\_WAIT" state |
| Outbound Syn Sent | `OUTBOUND_SYN_SENT` | Count | The number of outbound network connections that are in the "SYN\_WAIT" state |
| Outbound Syn Received | `OUTBOUND_SYN_RCVD` | Count | The number of outbound network connections that are in the "SYN\_RCVD" state |
| Outbound Time Wait | `OUTBOUND_TIME_WAIT` | Count | The number of outbound network connections that are in the "TIME\_WAIT" state |
| Outbound Fin Wait | `OUTBOUND_FIN_WAIT` | Count | The number of outbound network connections that are in the "FIN\_WAIT" state |

## Process {#process}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Util | `PROC_CPU_UTIL` | Percentage | Percentage of cpu utilizied by the process |
| Process Memory Util | `PROC_MEM_UTIL` | Percentage | Percentage of mem utilizied by the process |
| Process Thread Count | `PROC_THREAD_COUNT` | Count | Number of threads used by the process |
| Process File Handles | `PROC_FILE_HANDLES` | Count | Number of file handles opened by the process |
| Process Physical Memory | `PROC_PHYSICAL_MEM` | Megabytes | Physical memory used by the process |
| Process Count | `PROCESS_COUNT` | Count | Report the number of instanaces of a process running. |

## Process Availability {#process-availability}

Category identifier: `Process_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process Running | `PROCESS_RUNNING` | Count | The number of processes currently running in the system. |

## Process Restart {#process-restart}

Category identifier: `HP_UX_Fetch_Process_Restart`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process Restart | `PROCESS_RESTART` | Count | If the configured process has restarted in last 1 hour |
