---
title: "Logstash"
description: "Script-based monitoring of Logstash event processing and pipeline metrics."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.731Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "48873dbb-0ea4-4b6b-bb47-7bb32d9262ea"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | Logstash | 7.2.0 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Logstash is monitored by using custom scripts to collect metrics. These scripts gather performance data and operational statistics from Logstash, including event processing rates, pipeline performance, and resource usage. HEAL’s Component Agent then pushes the collected metrics to HEAL’s Ingestion API layer for further analysis and monitoring.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Logstash | Heap Init In Bytes | LOGSTASH\_HEAP\_INIT\_IN\_BYTES | Initial size of heap memory specified in bytes. | Count |
| Logstash | Heap Max In Bytes | LOGSTASH\_HEAP\_MAX\_IN\_BYTES | Maximum size of heap memory specified in bytes. | Megabytes |
| Logstash | Non Heap Init In Bytes | LOGSTASH\_NON\_HEAP\_INIT\_IN\_BYTES | Initial size of non-heap memory allocated by the JVM. | Count |
| Logstash | Non Heap Max In Bytes | LOGSTASH\_NON\_HEAP\_MAX\_IN\_BYTES | Maximum size of non-heap memory allocated by the JVM. | Count |
| Logstash | Open File Descriptors | LOGSTASH\_OPEN\_FILE\_DESCRIPTORS | Number of open file descriptors | Milliseconds |
| Logstash | Peak Open File Descriptors | LOGSTASH\_PEAK\_OPEN\_FILE\_DESCRIPTORS | Maximum Number of file descriptors | Count |
| Logstash | Max File Descriptors | LOGSTASH\_MAX\_FILE\_DESCRIPTORS | Maximum Number of open file descriptors | Count |
| Logstash | Total Virtual In Bytes | LOGSTASH\_TOTAL\_VIRTUAL\_IN\_BYTES | Size in bytes of virtual memory that is guaranteed to be available to the running process. | Percentage |
| Logstash | Events In | LOGSTASH\_EVENTS\_IN | The total number of events received by the system. | Count |
| Logstash | Events Out | LOGSTASH\_EVENTS\_OUT | The total number of events sent out by the system. | Percentage |
| Logstash | Queue Push Duration In Millis | LOGSTASH\_QUEUE\_PUSH\_DURATION\_IN\_MILLIS | Logstash Duration of Queue push | Percentage |
| Logstash | Number Of Times Throttled | LOGSTASH\_NUMBER\_OF\_TIMES\_THROTTLED | The number of times all tasks in the same cgroup as the Logstash process have been throttled | Bytes |
| Logstash | Number OF Elapsed Periods | LOGSTASH\_NUMBER\_OF\_ELAPSED\_PERIODS | The number of reporting periods that have elapsed. | Count |
| Logstash | Time Throttled Nanos | LOGSTASH\_TIME\_THROTTLED\_NANOS | The total amount of time (in nanoseconds) for which all tasks in the same cgroup as the Logstash process have been throttled. | Megabytes |
| Logstash | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-db-logstash.md)
-   [Control Center configuration](supporting-logstash-component.md)
-   [Supported technology](supported-technologies-logstash.md)
