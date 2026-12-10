---
title: "Microsoft IIS"
description: "Support details for IIS 5.x and above, monitored through WMI queries run by HEAL's Component Agent."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.414Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "168231c3-d51d-4b62-9054-ee4d7d6c4fba"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Web Server | IIS | 5.x and above |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Monitoring of IIS will be using WMI queries executed by HEAL’s Component Agent. These queries generate metrics, which are pushed to HEAL via HEAL’s ingestion API layer.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| IIS | Current Connections | CurrentConnections | Current number of connections established with the web service. | Count |
| IIS | Current Blocked Async IO Requests | CurrentBlockedAsyncIORequests | Current requests temporarily blocked due to bandwidth throttling settings. | Count |
| IIS | Total NotFound Errors | TotalNotFoundErrors | Rate (in seconds) at which requests were not satisfied by the server because the requested document was not found. | Count |
| IIS | Total GET Requests | TotalGetRequests | Total number of Get Requests/sec that are currently being processed simultaneously by the web service. | Count |
| IIS | Total HEAD Requests | TotalHeadRequests | Total number of Head Requests/sec that are currently being processed simultaneously by the webservice. | Count |
| IIS | Total POST Requests | TotalPostRequests | Total number of Post Requests/sec that are currently being processed simultaneously by the web service. | Count |
| IIS | Total PUT Requests | TotalPutRequests | Total number of Put Requests/sec that are currently being processed simultaneously by the web service | Count |
| IIS | Current ISAPI Extension Requests | CurrentISAPIExtensionRequests | Current number of Internet server API extension requests that are simultaneously processed by the web service. | Count |
| IIS | Bytes Received Per Second | BytesReceivedPerSec | Rate (in seconds) at which data bytes are received by the web service.. | Bytes |
| IIS | Bytes Sent Per Second | BytesSentPerSec | Rate (in seconds) at which data bytes are sent by the web service. | Bytes |
| IIS | Total Bytes Received | TotalBytesReceived | Total rate at which data bytes have been received by the web service. | Bytes |
| IIS | Total Bytes Sent | TotalBytesSent | Total rate at which data bytes have been sent by the web service. | Bytes |
| IIS | Established | ESTABLISHED | Number of established connections for a given port | Count |
| IIS | Close Wait | CLOSE\_WAIT | Number of close\_wait connections for a given port | Count |
| IIS | Sync Sent | SYN\_SENT | Number of sync sent connections for a given port | Count |
| IIS | Time Wait | TIME\_WAIT | Number of time\_wait connections for a given port | Count |
| IIS | Fin Wait 1 | FIN\_WAIT\_1 | The number of TCP connections currently in the FIN\_WAIT\_1 state. | Count |
| IIS | Sync Receive | SYN\_RCVD | Number of synchronously received messages. | Count |
| IIS | Component Properties | Component\_Properties | The properties of a component such as its version and configuration. | Text |
| IIS | Connection Attempts Per Sec | ConnectionAttemptsPerSec | Rate at which connections using the web service are attempted. | Count |
| IIS | Current CGI Requests | CurrentCGIRequests | Current number of CGI requests that are simultaneously processed by the web service. | Count |
| IIS | Service Uptime | ServiceUptime | The amount of time the service has been running. | Seconds |
| IIS | Total Anonymous Users | TotalAnonymousUsers | Total number of users who established an anonymous connection with the web service (counted after service startup). | Count |
| IIS | Total Allowed Async IO Requests | TotalAllowedAsyncIORequests | Total requests allowed by bandwidth throttling settings (counted after service startup). | Count |
| IIS | Total Connection Attempts All Instances | TotalConnectionAttemptsAllInstances | Number of connections that have been attempted using the web service (counted after service startup). This property is for all instances listed. | Count |
| IIS | Total Copy Requests | TotalCopyRequests | Number of HTTP requests using the COPY method (counted after service startup). COPY requests are used for copying files and directories. | Count |
| IIS | Total Delete Requests | TotalDeleteRequests | Number of HTTP requests using the DELETE method (counted after service startup). DELETE requests are generally used for file removal. | Count |
| IIS | Total Files Received | TotalFilesReceived | Total number of files received by the web service (counted after service startup). | Count |
| IIS | Total Files Sent | TotalFilesSent | Total number of files sent by the web service (counted after service startup). | Count |
| IIS | Total Locked Errors | TotalLockedErrors | Number of requests that cannot be satisfied by the server because the requested file was locked. These are generally reported as an HTTP 423 error code to the client. The count is the total after service startup. | Count |
| IIS | Total Lock Requests | TotalLockRequests | Number of HTTP requests using the LOCK method (counted after service startup). LOCK requests are used to lock a file for one user so that only that user can modify the file. | Count |
| IIS | Total Logon Attempts | TotalLogonAttempts | Number of logons that have been attempted using the web service (counted after service startup). | Count |
| IIS | Total Mk col Requests | TotalMkcolRequests | Number of HTTP requests using the MKCOL method (counted after service startup). MKCOL requests are used to create directories on the server. | Count |
| IIS | Total Non Anonymous Users | TotalNonAnonymousUsers | Total number of users who established a non-anonymous connection with the web service (counted after service startup). | Count |
| IIS | Total Options Requests | TotalOptionsRequests | Number of HTTP requests using the OPTIONS method (counted after service startup). | Count |
| IIS | Total Rejected Async IO Requests | TotalRejectedAsyncIORequests | Total requests rejected due to bandwidth throttling settings (counted after service startup). | Count |
| IIS | Total Search Requests | TotalSearchRequests | Number of HTTP requests using the MS-SEARCH method (counted after service startup) | Count |
| IIS | Total Trace Requests | TotalTraceRequests | Number of HTTP requests using the TRACE method (counted after service startup). TRACE requests allow the client to see what is received at the end of the request chain and use the information for diagnostic purposes. | Count |
| IIS | Total Unlock Requests | TotalUnlockRequests | Number of HTTP requests using the UNLOCK method (counted after service startup). UNLOCK requests are used to remove locks from files. | Count |
| IIS | ApplicationPool Status | APPLICATIONPOOL\_STATUS | refers to the current status of an application pool. | Count |
| IIS | ApplicationPool Request Per Sec | APPLICATIONPOOL\_REQUESTS\_PER\_SEC | Rate at which HTTP requests/sec being processed by the worker process | Count |
| IIS | ApplicationPool Elapsed Time | APPLICATIONPOOL\_ELAPSED\_TIME | refers to the time spent by the application pool to process a request. | Count |
| IIS | ApplicationPool CPU Util | APPLICATIONPOOL\_CPU\_UTIL | Percentage of CPU Utilized by the Application Pool | Percentage |
| IIS | ApplicationPool Memory Util | APPLICATIONPOOL\_MEM\_UTIL | Percentage of Memory Utilized by the Application Pool | Percentage |
| IIS | ApplicationPool Physical Memory | APPLICATIONPOOL\_PHYSICAL\_MEM | Physical memory used by the Application Pool | Megabytes |
| IIS | Method Requests Per Second | TotalMethodRequestsPerSec | Rate at which all HTTP requests are made per second. | Count |
| IIS | ApplicationPool Arrival Rate | APPLICATIONPOOL\_ARRIVAL\_RATE | Rate at which requests are arriving in the queue of Application Pool | Count |
| IIS | ApplicationPool Current Queue Size | APPLICATIONPOOL\_CURRENT\_QUEUE\_SIZE | refers to the current size of the queue for incoming requests in the application pool. | Count |
| IIS | ApplicationPool Rejected Request | APPLICATIONPOOL\_REJECTED\_REQUESTS | refers to the number of requests rejected by the application pool due to overloading. | Count |
| IIS | ApplicationPool Rejection Rate | APPLICATIONPOOL\_REJECTION\_RATE | Rate at which requests are rejected from the queue of Application Pool | Count |
| IIS | PB File Update Status | PATTERN\_BASED\_FILE\_UPDATE\_STATUS | It indicates whether the configured file has been modified within the last 5 minutes | Count |
| IIS | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-mq-iis-msmq.md)
-   [Supported technology](supported-technologies-microsoft-iis.md)
