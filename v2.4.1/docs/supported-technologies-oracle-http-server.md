---
title: "Oracle HTTP Server (OHS)"
description: "Supported OHS versions, monitored using the Apache HTTPD strategy."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.555Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8f8dd272-57de-453e-b1e0-11c5432520a2"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Web Server | OHS - Oracle Http Server | 11.1.x, 12.1.x |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Refer to the section on Apache HTTPD for monitoring Oracle HTTP Server.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| OHS - Oracle Http Server | Total Accesses | Total Accesses | Total number of accesses and count of the accesses served. | Count |
| OHS - Oracle Http Server | Busy Workers | BusyWorkers | Number of workers that are currently busy processing requests. | Count |
| OHS - Oracle Http Server | Idle Workers | IdleWorkers | the number of worker threads in a system that are not currently processing any requests. | Count |
| OHS - Oracle Http Server | CPU Load | CPULoad | CPU utilization (in percentage) by the current users and total load utilized by Apache. | Percentage |
| OHS - Oracle Http Server | Total Requests per Seconds | ReqPerSec | Total number of requests received per minute/hour/day. | ReqPerSec |
| OHS - Oracle Http Server | Total Bytes Per Request | BytesPerReq | Average number of requests per second bytes served per second and bytes per request. | Bytes |
| OHS - Oracle Http Server | Total KBytes Served | Total kBytes | Total number of requests and bytes processed per minute/hour/day. | Kilobytes |
| OHS - Oracle Http Server | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| OHS - Oracle Http Server | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| OHS - Oracle Http Server | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| OHS - Oracle Http Server | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| OHS - Oracle Http Server | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| OHS - Oracle Http Server | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| OHS - Oracle Http Server | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| OHS - Oracle Http Server | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| OHS - Oracle Http Server | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| OHS - Oracle Http Server | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| OHS - Oracle Http Server | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| OHS - Oracle Http Server | Established | ESTABLISHED | Number of established connections for a given port | Count |
| OHS - Oracle Http Server | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| OHS - Oracle Http Server | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| OHS - Oracle Http Server | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| OHS - Oracle Http Server | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| OHS - Oracle Http Server | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| OHS - Oracle Http Server | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| OHS - Oracle Http Server | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| OHS - Oracle Http Server | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| OHS - Oracle Http Server | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Apache HTTPD monitoring strategy](supported-technologies-apache-http-server.md)
-   [Supported technology](supported-technologies-oracle-http-server.md)
