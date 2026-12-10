---
title: "Azure SQL Database KPI reference"
description: "KPI names, identifiers, units and descriptions for Azure SQL Database in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.110Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dbe431be-7d13-4008-b647-5eacacbafa8e"
---

Component key: `Azure SQL Database`. Inventory type: Database Server.

## Compute {#compute}

Category identifier: `ASD_Compute`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| dtu\_consumption\_percent | `ASD_dtu_consumption_percent` | Percentage | DTU consumption percentage |

## Concurrency {#concurrency}

Category identifier: `ASD_Concurrency`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| deadlock | `ASD_deadlock` | Count | Deadlock occurrences |

## Connections {#connections}

Category identifier: `ASD_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| connection\_successful | `ASD_connection_successful` | Count | Successful connections |
| connection\_failed | `ASD_connection_failed` | Count | Failed connections |

## CPU {#cpu}

Category identifier: `ASD_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| cpu\_percent | `ASD_cpu_percent` | Percentage | CPU utilization of SQL database |
| cpu\_limit | `ASD_cpu_limit` | Percentage | CPU limit threshold |

## IO {#io}

Category identifier: `ASD_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| log\_write\_percent | `ASD_log_write_percent` | Percentage | Log write utilization |
| physical\_data\_read\_percent | `ASD_physical_data_read_percent` | Percentage | Physical data read utilization |

## Paging {#paging}

Category identifier: `Kuebrnetes_Cluster_Paging`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| system paging faults major | `system_paging_faults_major` | Count | Number of major paging faults requiring disk access. |
| system paging faults minor | `system_paging_faults_minor` | Count | Number of minor paging faults handled without disk access. |

## Processess {#processess}

Category identifier: `Kuebrnetes_Cluster_Processess`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| system processes count | `system_processes_count` | Count | Total number of running processes in the system. |
| system processes created | `system_processes_created` | Count | Number of processes created over time. |

## Resource Utilization {#resource-utilization}

Category identifier: `ASD_Resource_Utilization`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| sessions\_percent | `ASD_sessions_percent` | Percentage | Session usage |
| workers\_percent | `ASD_workers_percent` | Percentage | Worker thread usage |

## Security {#security}

Category identifier: `ASD_Security`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| blocked\_by\_firewall | `ASD_blocked_by_firewall` | Count | Connections blocked by firewall |

## Storage {#storage}

Category identifier: `ASD_Storage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| storage\_percent | `ASD_storage_percent` | Percentage | Database storage utilization |
| storage | `ASD_storage` | Bytes | Database storage usage |
