---
title: "Nomad KPI reference"
description: "KPI names, identifiers, units and descriptions for Nomad in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.843Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a197cf21-a9e6-442a-9d84-8dfa8664030a"
---

Component key: `Nomad`. Inventory type: Services.

See also: [Check Nomad Cluster Formation](nomad-issues-check-nomad-cluster-formation.md).

## Nomad Cluster Statistics {#nomad-cluster-statistics}

Category identifier: `Nomad_Cluster_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Nomad Runtime Allocation in Bytes | `NOMAD_RUNTIME_ALLOC_BYTES` | Count | Memory utilization |
| Nomad Runtime Heap Objects | `NOMAD_RUNTIME_HEAP_OBJECTS` | Count | Number of objects on the heap. General memory pressure indicator |
| Nomad Runtime Number of goroutines | `NOMAD_RUNTIME_NUM_GOROUTINES` | Count | Number of goroutines and general load pressure indicato |
| Nomad Total Pending Count | `NOMAD_BROKER_TOTAL_PENDING` | Count | Evaluations that are pending until an existing evaluation for the same job completes |
| Nomad Total Ready Count | `NOMAD_BROKER_TOTAL_READY` | Count | Number of evaluations ready to be processed |
| Nomad Total Process Dispatched | `NOMAD_BROKER_TOTAL_UNACKE` | Count | Evaluations dispatched for processing but incomplete |
| Number of active heartbeat timers. | `NOMAD_HEARTBEAT_ACTIVE` | Count | Number of active heartbeat timers. Each timer represents a Nomad Client connection |
| Nomad Queue Depath | `NOMAD_PLAN_QUEUE_DEPTH` | Count | Number of scheduler Plans waiting to be evaluated |

## Nomad Member Status {#nomad-member-status}

Category identifier: `Nomad_Member_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Nomad Server Member Status | `Nomad_Server_Member_Status` | Count | To determine the Nomad server member status |
