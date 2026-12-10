---
title: "gRPC"
description: "Supported gRPC app server version with a link to its KPI catalog."
reading_time: 1
updated: "Sep 3, 2026"
updated_iso: "2026-09-03T07:44:29.224Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bb8c9d67-4631-57ca-9179-d6cec12eb6b2"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | GRPC | 5.8.15 |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| GRPC | Grpc jvm cpu usage | JVM\_CPU\_USAGE\_GRPC | the percentage of CPU used by the gRPC Java Virtual Machine. | Count |
| GRPC | Grpc Total Live Threads | TOTAL\_LIVE\_THREADS\_GRPC | the current number of live threads used by the gRPC server. | Count |
| GRPC | Grpc Total Started Threads | TOTAL\_STARTED\_THREADS\_GRPC | the total number of threads started by the gRPC server since it started. | Count |
| GRPC | Grpc Total Peak Threads | TOTAL\_PEAK\_THREADS\_GRPC | the highest number of threads used by the gRPC server at any point in time. | Count |
| GRPC | Grpc Total Daemon Threads | TOTAL\_DAEMON\_THREADS\_GRPC | the number of daemon threads used by the gRPC server. | Count |
| GRPC | Grpc jvm heap Size | JVM\_HEAPSIZE\_GRPC | the total amount of heap memory allocated to the gRPC Java Virtual Machine. | Count |
| GRPC | Grpc Heap Memory Usage In MB | HEAP\_MEMORY\_USAGE\_IN\_MB\_GRPC | the amount of heap memory used by the gRPC server in megabytes. | Count |
| GRPC | Grpc Non Heap Memory Usage In MB | NON\_HEAP\_MEMORY\_USAGE\_IN\_MB\_GRPC | the amount of non-heap memory used by the gRPC server in megabytes. | Count |
| GRPC | Certificate Expiry Days | CERTIFICATE\_EXPIRY\_DAYS | Indicates the number of days remaining until the server certificate expires. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-grpc.md)
