---
title: "Oracle GoldenGate KPI reference"
description: "KPI names, identifiers, units and descriptions for Oracle GoldenGate in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.928Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "094fbf0f-bcbd-47ee-8c77-62095a96606f"
---

Component key: `Oracle GoldenGate`. Inventory type: Services.

## Distribution {#distribution}

Category identifier: `OGG_Distribution`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Distribution Paths | `OGG_DISTRIBUTION_LAG` | Number | Current status of the Distribution Path responsible for transferring trail data between GoldenGate deployments. |
| Distribution Status | `OGG_DISTRIBUTION_STATUS` | Number | Indicates the current status of each GoldenGate Distribution process. |

## Extracts {#extracts}

Category identifier: `OGG_Extracts`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Extract Status | `OGG_EXTRACT_STATUS` | Number | Current operational status of the Extract process such as RUNNING STOPPED ABENDED or other available states. |
| Extract Lag | `OGG_EXTRACT_LAG` | Number | Measures the delay between the source trail and the data being applied by the Replicat. |
| Response Position | `OGG_EXTRACT_RESPONSE_POSITION` | Number | Indicates the current replication response position/offset being reported by GoldenGate. |
| Extract Input Timestamp | `OGG_EXTRACT_INPUT_TIMESTAMP` | Number | Timestamp of the transaction/change currently being read by the GoldenGate Extract process from the source. |
| Extract Input Sequence | `OGG_EXTRACT_INPUT_SEQUENCE` | Number | Trail or transaction log sequence number currently being read by the Extract process. |
| Extract Input Thread Count | `OGG_EXTRACT_INPUT_THREAD_COUNT` | Number | Number of source database threads being processed or monitored by the Extract process. |
| Extract Output Timestamp | `OGG_EXTRACT_OUTPUT_TIMESTAMP` | Number | Timestamp associated with the transaction/change last written by the Extract process to the GoldenGate trail. |
| Extract Output Sequence | `OGG_EXTRACT_OUTPUT_SEQUENCE` | Number | GoldenGate trail sequence number corresponding to the output position written by the Extract process. |
| Extract Output Offset | `OGG_EXTRACT_OUTPUT_OFFSET` | Number | Byte offset/position within the GoldenGate trail file at the Extract output position. |

## Replicats Status {#replicats-status}

Category identifier: `OGG_Replicats`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Replicat Status | `OGG_REPLICAT_STATUS` | Number | Current operational status of the Replicat process, such as RUNNING, STOPPED, ABENDED, or other available states. |
| Replicat Lag | `OGG_REPLICAT_LAG` | Seconds | Replication lag between the source trail data and the data being applied by the Replicat. |
| Replicat Sequence | `OGG_REPLICAT_SEQUENCE` | Number | Current trail file sequence number being processed by the Replicat. |
| Replicat Offset | `OGG_REPLICAT_OFFSET` | Bytes | Current byte/position offset within the trail file being processed by the Replicat. |
| Replicat Input Timestamp | `OGG_REPLICAT_INPUT_TIMESTAMP` | Number | Timestamp associated with the transaction/change currently being read by the Replicat from the GoldenGate trail. |
| Replicat Input Sequence | `OGG_REPLICAT_INPUT_SEQUENCE` | Number | GoldenGate trail sequence number currently being read by the Replicat process. |
