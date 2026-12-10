---
title: "Istio KPI reference"
description: "KPI names, identifiers, units and descriptions for Istio in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.754Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8d659668-92e6-4e54-9250-dfaa0c00496d"
---

Component key: `Istio`. Inventory type: Application Server.

See also: [OpenShift &amp; Kubernetes Monitoring Overview](heal-apm-openshift-kubernetes.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## Istio {#istio}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Requests | `istio_total_requests` | Count | The total number of requests handled by Istio. |
| Average Request Duration | `istio_average_request_duration` | Milliseconds | The average duration of Istio requests within specified time buckets. |
| Minimum Request Duration | `istio_minimum_request_duration` | Milliseconds | The minimum duration of Istio requests within specified time buckets. |
| Maximum Request Duration | `istio_maximum_request_duration` | Milliseconds | The maximum duration of Istio requests within specified time buckets. |
| CPU Usage | `istio_cpu_used` | Seconds | The total CPU usage by the container in seconds. |
| Memory Working Set | `istio_memory_used` | Bytes | The amount of working set memory used by the container in bytes. |
| Filesystem Usage | `istio_disk_used` | Bytes | The amount of filesystem space used by the container in bytes. |
