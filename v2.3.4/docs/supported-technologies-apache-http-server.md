---
title: "Apache HTTP Server"
description: "Monitor Apache httpd 2.2 and 2.4 via the mod_status module."
reading_time: 2
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.100Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2394d42e-d7cb-4d70-94c4-b2d4188b91cd"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Web Server | Apache httpd - Apache | 2.2, 2.4 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Apache Httpd is monitored by enabling the mod status module and extended status within HTTPD. Once restarted, HEAL’s component agent module will be able to pull required telemetry data.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Apache httpd - Apache | Total Accesses | Total Accesses | Total number of accesses and count of the accesses served. | Count |
| Apache httpd - Apache | Busy Workers | BusyWorkers | Number of workers that are currently busy processing requests. | Count |
| Apache httpd - Apache | Idle Workers | IdleWorkers | the number of worker threads in a system that are not currently processing any requests. | Count |
| Apache httpd - Apache | CPU Load | CPULoad | CPU utilization (in percentage) by the current users and total load utilized by Apache. | Percentage |
| Apache httpd - Apache | Total Requests per Seconds | ReqPerSec | Total number of requests received per minute/hour/day. | ReqPerSec |
| Apache httpd - Apache | Total Bytes Per Request | BytesPerReq | Average number of requests per second bytes served per second and bytes per request. | Bytes |
| Apache httpd - Apache | Total KBytes Served | Total kBytes | Total number of requests and bytes processed per minute/hour/day. | Kilobytes |
| Apache httpd - Apache | Communication Status | COMM\_STATUS | The status of communication between nodes in a cluster. | Count |
| Apache httpd - Apache | Modified Status | MODIFIED\_STATUS | File modified status in last interval | Count |
| Apache httpd - Apache | Exists | EXISTS | indicates whether a particular object exists or not. | Count |
| Apache httpd - Apache | Pattern Found | PATTERN\_FOUND | Pattern availability in the given file | Count |
| Apache httpd - Apache | Process Running | PROCESS\_RUNNING | The number of processes currently running in the system. | Count |
| Apache httpd - Apache | Cluster Status | CLUSTER\_STATUS | the current state of the cluster (e.g. up down syncing). | Count |
| Apache httpd - Apache | Established Status | ESTABLISHED\_STATUS | It indicates the current status of established connections. | Count |
| Apache httpd - Apache | Listen Status | LISTEN\_STATUS | Listen status of a port | Count |
| Apache httpd - Apache | URL Status | URL\_STATUS | The HTTP status code for a specific URL indicating if its reachable or not. | Count |
| Apache httpd - Apache | Key Value | KEY\_VALUE | Modification status of the Key Value pairs in the configured file | Text |
| Apache httpd - Apache | File Watch | FILE\_WATCH | Monitors file changes in a directory or a specific file. | Text |
| Apache httpd - Apache | Established | ESTABLISHED | Number of established connections for a given port | Count |
| Apache httpd - Apache | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| Apache httpd - Apache | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| Apache httpd - Apache | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| Apache httpd - Apache | Fin Wait | FIN\_WAIT | Number of fin\_wait connections for a given port | Count |
| Apache httpd - Apache | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| Apache httpd - Apache | Ping Status | PING\_STATUS | IP availability based on ping | Count |
| Apache httpd - Apache | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| Apache httpd - Apache | Last Ack | LAST\_ACK | Total number of TCP connections in the LAST\_ACK state | Count |
| Apache httpd - Apache | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-web-apache-ihs.md)
-   [Supported technology](supported-technologies-apache-http-server.md)
