---
title: "Batch Process KPI reference"
description: "KPI names, identifiers, units and descriptions for BatchProcess in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.696Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "30d103fd-cbcb-4bc0-a2d6-445a727f2061"
---

Component key: `BatchProcess`. Inventory type: Batch.

Related guide: [Batch Job Monitoring](batch-job-monitoring.md).

## Batch Job {#batch-job}

Category identifier: `BatchJob`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cpu Time | `BATCH_JOB_CPU_TIME` | Seconds | The amount of CPU time used by the process. |
| Not Started | `BATCH_JOB_NOT_STARTED` | Milliseconds | Indicates that a process thread or service has not started or is currently not running. |
| Duration | `BATCH_JOB_DURATION` | Seconds | The time taken for a particular process to complete. |
| Failed | `BATCH_FAILED_STATUS` | Milliseconds | The number of failures that occurred during a specific time period. |
| Unknown | `BATCH_UNKNOWN_STATUS` | Milliseconds | An unspecified or unknown status for a specific KPI. |
| Cpu Util | `BATCH_JOB_CPU_UTIL` | Percentage | The percentage of CPU usage. |
| Mem Util | `BATCH_JOB_MEM_UTIL` | Percentage | Batch Job Mem Util Details |
| Run Time | `BATCH_JOB_RUN_TIME` | Seconds | the total time taken for a program or process to run. |
| RPS | `BATCH_JOB_RPS` | Count | the number of requests per second processed by a system or application. |
| Relative Time | `BATCH_JOB_RELATIVE_TIME` | Seconds | the time elapsed since the start of a specific event or process. |
| Run Time Proactive | `BATCH_JOB_RUN_TIME_PROACTIVE` | Seconds | the amount of time the proactive mode was running in the HEAL Appnomic Software. |
