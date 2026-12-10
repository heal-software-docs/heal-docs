---
title: "Grafana KPI reference"
description: "KPI names, identifiers, units and descriptions for Grafana in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.989Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "89aa0b93-43bb-465c-9999-0f27ae5f2d4e"
---

Component key: `Grafana`. Inventory type: Other.

See also: [Grafana](grafana/index.md).

## Connections {#connections}

Category identifier: `grafana_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Connections Idle | `grafana_database_conn_idle` | Count | The number of idle connections |
| Connections In Use | `grafana_database_conn_in_use` | Count | The number of connections currently in use |
| Connections Max Used | `grafana_database_conn_max_open` | Count | Maximum number of open connections to the database |

## Datasources {#datasources}

Category identifier: `grafana_Datasources`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Datasources | `grafana_stat_totals_datasource` | Count | total number of defined datasources, labeled by pluginId |
| Datasource Request Total | `grafana_datasource_request_total` | Count | A counter for outgoing requests for a data source |
| Datasource Request Duration | `grafana_datasource_request_duration_seconds_count` | Count | histogram of durations of outgoing data source requests sent from Grafana |

## Others {#others}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU | `grafana_process_cpu_seconds_total` | Seconds | Total user and system CPU time spent in seconds. |
| Process Open FDS | `grafana_process_open_fds` | Count | Number of open file descriptors. |
| Bytes Received | `grafana_process_network_receive_bytes_total` | Count | Number of bytes received by the process over the network. |
| Bytes Sent | `grafana_process_network_transmit_bytes_total` | Count | Number of bytes sent by the process over the network. |
| Uptime | `grafana_process_start_time_seconds` | Seconds | Start time of the process since unix epoch in seconds. |
| Resident Memory | `grafana_process_resident_memory_bytes` | Bytes | Resident memory size in bytes. |
| Virtual Memory | `grafana_process_virtual_memory_bytes` | Bytes | Virtual memory size in bytes. |
| Number of Dashboard | `grafana_stat_totals_dashboard` | Count | total amount of dashboards |
| Memory Used | `go_memstats_alloc_bytes` | Bytes | Number of bytes allocated in heap and currently in use. Equals to /memory/classes/heap/objects:bytes. |
| Heap Memory Used | `go_memstats_heap_alloc_bytes` | Bytes | Number of heap bytes allocated and currently in use same as go\_memstats\_alloc\_bytes. Equals to /memory/classes/heap/objects:bytes. |
| Created Threads | `go_threads` | Count | Number of OS threads created. |

## PlugIns {#plugins}

Category identifier: `grafana_PlugIns`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Plugin Requests | `grafana_plugin_request_total` | Count | The total amount of plugin requests |

## Response Status {#response-status}

Category identifier: `grafana_Response_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Response Status | `grafana_page_response_status_total` | Count | grafana\_page\_response\_status\_total page http response status |

## Users {#users}

Category identifier: `grafana_Users`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Active Users | `grafana_stat_active_users` | Count | number of active users |
| Live Users | `grafana_live_node_num_users` | Count | Number of unique users connected. |
| Live Clients | `grafana_live_node_num_clients` | Count | Number of clients connected. |
| Total Viewers | `grafana_stat_totals_viewers` | Count | total amount of viewers. |
| Active viewers | `grafana_stat_totals_active_viewers` | Count | total amount of active viewers |
| Active Editors | `grafana_stat_totals_active_editors` | Count | total amount of active editors |
| Active Admins | `grafana_stat_totals_active_admins` | Count | total amount of active admins |
