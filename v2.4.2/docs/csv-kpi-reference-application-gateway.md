---
title: "Application Gateway KPI reference"
description: "KPI names, identifiers, units and descriptions for Application Gateway in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.090Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "24040fb4-f4da-4b6d-8612-34737005eaa3"
---

Component key: `Application Gateway`. Inventory type: Other.

## Backend Health {#backend-health}

Category identifier: `AG_Backend_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Healthy Host Count | `AG_Healthy_Host_Count` | Count | Healthy backend hosts |
| Unhealthy Host Count | `AG_Unhealthy_Host_Count` | Count | Unhealthy backend hosts |

## Capacity {#capacity}

Category identifier: `AG_Capacity`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Capacity Units | `AG_Capacity_Units` | Count | Gateway capacity usage |

## Connections {#connections}

Category identifier: `AG_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Connections | `AG_Current_Connections` | Count | Active connections |

## HTTP Status {#http-status}

Category identifier: `AG_HTTP_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Response Status | `AG_Response_Status` | Count | Response status codes |

## Network {#network}

Category identifier: `AG_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Throughput | `AG_Throughput` | BytesPerSecond | Gateway throughput |

## Performance {#performance}

Category identifier: `AG_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Backend Response Time | `AG_Backend_Response_Time` | Milliseconds | Backend response latency |

## Reliability {#reliability}

Category identifier: `AG_Reliability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Failed Requests | `AG_Failed_Requests` | Count | Failed requests |

## Traffic {#traffic}

Category identifier: `AG_Traffic`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Requests | `AG_Total_Requests` | Count | Total requests processed |
