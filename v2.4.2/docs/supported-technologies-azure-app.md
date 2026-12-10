---
title: "Azure App"
description: "Azure App Services monitoring via Azure Monitor and the Azure connector."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.942Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cd7d4d75-7c66-427b-ba21-c99d953c6b29"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Cloud Platform | Azure App | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Azure App Services are monitored using Azure Monitor metrics collected by HEAL’s Azure connector. This data includes performance metrics, operational statistics, and resource utilization for Azure App Services.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Azure App | Availability Percentage | AZURE\_AVAILABILITY\_PERCENTAGE | indicates the percentage of time that a system or component is available and functioning correctly. | Percentage |
| Azure App | Availability Count | AZURE\_COUNT | measures the number of times that a system or component is available and functioning correctly over a given period. | Count |
| Azure App | Availability Duration | AZURE\_DURATION | measures the total duration of time that a system or component is available and functioning correctly over a given period. | Seconds |
| Azure App | Browser Timings Total Duration | AZURE\_BT\_TOTAL\_DURATION | ''Time from user request until DOM, stylesheets, scripts and images are loaded.'' | Seconds |
| Azure App | Browser Timings Processing Duration | AZURE\_BT\_PROCESSING\_DURATION | Time between receiving the last byte of a document until the DOM is loaded. Async requests may still be processing. | Seconds |
| Azure App | Browser Timings Network Duration | AZURE\_BT\_NETWORK\_DURATION | Time between user request and network connection. Includes DNS lookup and transport connection. | Seconds |
| Azure App | Browser Timings Receive Duration | AZURE\_BT\_RECEIVE\_DURATION | ''Time between the first and last bytes, or until disconnection.'' | Seconds |
| Azure App | Browser Timings Send Duration | AZURE\_BT\_SEND\_DURATION | Time between network connection and receiving the first byte. | Seconds |
| Azure App | Exception Browser | AZURE\_EXCEPTION\_BROWSER | provides a browser to view exceptions. | Count |
| Azure App | Dependencies Failed | AZURE\_DEPENDENCY\_FAILED | Count of failed dependency calls made by the application to external resources. | Count |
| Azure App | Exceptions Count | AZURE\_EXCEPTION\_COUNT | indicates the number of exceptions that occurred. | Count |
| Azure App | Requests Failed | AZURE\_REQUEST\_FAILED | shows the number of exceptions that occurred on the server. | Count |
| Azure App | Exceptions Server | AZURE\_EXCEPTION\_SERVER | shows the number of exceptions that occurred on the server. | Count |
| Azure App | Request Execution Time | AZURE\_REQUEST\_EXECUTION\_TIME | Execution time of the most recent request. | Seconds |
| Azure App | Requests Per Second | AZURE\_REQUESTS\_PER\_SECOND | Rate of all requests to the application per second from ASP.NET. | Count |
| Azure App | Requests In Queue | AZURE\_REQUESTS\_IN\_QUEUE | Length of the application request queue. | Count |
| Azure App | Exceptions Per Second | AZURE\_EXCEPTIONS\_PER\_SECOND | ''Count of handled and unhandled exceptions reported to windows, including .NET exceptions and unmanaged exceptions that are converted into .NET exceptions.'' | Count |
| Azure App | Process CPU Percentage | AZURE\_PROCESS\_CPU\_PERCENTAGE | The percentage of elapsed time that all process threads used the processor to execute instructions. This can vary between 0 to 100. This metric indicates the performance of w3wp process alone. | Percentage |
| Azure App | Process IO Bytes Per Second | AZURE\_PROCESS\_IO\_BYTES\_PER\_SECOND | ''Total bytes per second read and written to files, network and devices.'' | Count |
| Azure App | Process Private Bytes | AZURE\_PROCESS\_PRIVATE\_BYTES | Memory exclusively assigned to the monitored application processes. | Bytes |
| Azure App | Processor CPU Percentage | AZURE\_PROCESSOR\_CPU\_PERCENTAGE | The percentage of time that the processor spends in non-idle threads. | Percentage |
| Azure App | Dependency Duration | AZURE\_DEPENDENCY\_DURATION | Duration of calls made by the application to external resources. | Seconds |
| Azure App | Dependency Count | AZURE\_DEPENDENCY\_COUNT | Count of calls made by the application to external resources. | Count |
| Azure App | Request Duration | AZURE\_REQUESTS\_DURATION | Time between receiving an HTTP request and finishing sending the response. | Seconds |
| Azure App | Request Rate | AZURE\_REQUESTS\_RATE | Rate of server requests per second | Count |
| Azure App | Requests Count | AZURE\_REQUESTS\_COUNT | Count of HTTP requests completed. | Count |
| Azure App | Page Views Duration | AZURE\_PAGEVIEWS\_DURATION | The average time it takes to view a page in the HEAL Appnomic Software. | Seconds |
| Azure App | Page Views Count | AZURE\_PAGEVIEWS\_COUNT | The number of pages viewed in the HEAL Appnomic Software. | Count |
| Azure App | Traces Count | AZURE\_TRACES\_COUNT | The number of traces (debugging information) generated by the system. | Count |
| Azure App | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites](azure-connector-prerequisites.md)
-   [Installation and setup](setting-up-azure-connector.md)
-   [Supported technology](supported-technologies-azure-app.md)
