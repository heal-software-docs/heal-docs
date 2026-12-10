---
title: "DataLakehouse API Analytics KPI reference"
description: "KPI names, identifiers, units and descriptions for DataLakehouse API Analytics in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.100Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6a1cfbfa-4bfa-42bf-8d01-de2765cd8a7f"
---

Component key: `DataLakehouse API Analytics`. Inventory type: Services.

## Errors {#errors}

Category identifier: `dl_Errors`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Errors | `dl_TotalErrors` | Count | Total error (non-2xx) responses in the window. Input for Error Rate = Total Errors / Total API Calls. Cross-check: equals the sum of non-2xx Status Codes (sample 449+1168+55+8+4+408+21 = 2113). |

## Inventory {#inventory}

Category identifier: `dl_Inventory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total APIs | `dl_TotalApis` | Count | Number of APIs published in the DataLakehouse organization. |
| Total Products | `dl_TotalProducts` | Count | Number of API products in the organization. |
| Total Applications | `dl_TotalApplications` | Count | Number of applications registered in the organization. |
| Total Consumer Orgs | `dl_TotalConsumerOrgs` | Count | Number of consumer organizations subscribed to the APIs. |

## Performance {#performance}

Category identifier: `dl_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Avg Response Time | `dl_AvgResponseTime` | Milliseconds | Average API response time across all calls in the window. Compare with the Response Time Percentiles group KPI for tail latency. |

## Search {#search}

Category identifier: `dl_Search`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Search Time | `dl_SearchTime` | Milliseconds | Time taken by the analytics engine to execute the dashboard summary query. High values indicate a slow analytics backend/store. |

## Traffic {#traffic}

Category identifier: `dl_Traffic`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total API Calls | `dl_TotalApiCalls` | Count | Total API calls in the analytics window. Input for Error Rate together with Total Errors and for traffic dashboards. |
| Transactions Per Second | `dl_TransactionsPerSecond` | Transactions Per Second | Current transactions per second. The API returns the non-numeric text "&lt; 0.01" when traffic is below the display threshold and a numeric rate otherwise; treat sub-threshold text as ~0 when charting/alerting. |
| Status Codes | `dl_StatusCodes` | Count | API call count per HTTP status over the window. \[group: 200 OK, 400 Bad Request, 401 Unauthorized, 404 Not Found, 415 Unsupported Media Type, 429 Too Many Requests, 500 Internal Server Error, 500 URL Open error\]. Success/Error rate derived downstream per status. |
