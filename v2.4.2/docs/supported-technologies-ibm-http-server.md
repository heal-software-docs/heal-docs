---
title: "IBM HTTP Server (IHS)"
description: "IBM HTTP Server support, monitored via the Apache HTTPD strategy."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.660Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bd66bf61-95d9-46db-984e-70f128155bf0"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Web Server | IHS - IBM Http Server | 7.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Refer to the section on Apache HTTPD for monitoring IBM HTTP Server.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| IHS - IBM Http Server | Total Accesses | Total Accesses | Total number of accesses and count of the accesses served. | Count |
| IHS - IBM Http Server | Busy Workers | BusyWorkers | Number of workers that are currently busy processing requests. | Count |
| IHS - IBM Http Server | Idle Workers | IdleWorkers | the number of worker threads in a system that are not currently processing any requests. | Count |
| IHS - IBM Http Server | Total Requests per Seconds | ReqPerSec | Total number of requests received per minute/hour/day. | ReqPerSec |
| IHS - IBM Http Server | Total Bytes Per Request | BytesPerReq | Average number of requests per second bytes served per second and bytes per request. | Bytes |
| IHS - IBM Http Server | Total KBytes Served | Total kBytes | Total number of requests and bytes processed per minute/hour/day. | Kilobytes |
| IHS - IBM Http Server | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| IHS - IBM Http Server | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| IHS - IBM Http Server | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| IHS - IBM Http Server | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| IHS - IBM Http Server | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| IHS - IBM Http Server | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| IHS - IBM Http Server | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| IHS - IBM Http Server | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| IHS - IBM Http Server | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| IHS - IBM Http Server | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| IHS - IBM Http Server | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| IHS - IBM Http Server | Established | ESTABLISHED | Number of established connections for a given port | Count |
| IHS - IBM Http Server | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| IHS - IBM Http Server | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| IHS - IBM Http Server | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| IHS - IBM Http Server | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| IHS - IBM Http Server | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| IHS - IBM Http Server | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| IHS - IBM Http Server | CPU Load | CPULoad | CPU utilization (in percentage) by the current users and total load utilized by Apache. | Percentage |
| IHS - IBM Http Server | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| IHS - IBM Http Server | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| IHS - IBM Http Server | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-web-apache-ihs.md)
-   [Control Center configuration](supporting-ibm-http-server-component.md)
-   [Apache HTTPD monitoring strategy](supported-technologies-apache-http-server.md)
-   [Supported technology](supported-technologies-ibm-http-server.md)
