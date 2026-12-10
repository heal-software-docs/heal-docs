---
title: "Service Transaction KPI reference"
description: "KPI names, identifiers, units and descriptions for Service Transaction in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.710Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "38f40830-54ba-4fec-a54c-32be30cfa0ba"
---

Component key: `Service Transaction`. Inventory type: Services.

See also: [Transaction Monitoring](heal-apm-transaction-monitoring.md).

## Apdex {#apdex}

Category identifier: `Apdex_Txn`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Apdex | `Apdex` | Percentage | To get the Application Performance Index value using Transaction success , failure and slow count. |

## Errors {#errors}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status Code 401 | `STATUS_CODE_401` | Count | Total Status Code 401 |
| Status Code 408 | `STATUS_CODE_408` | Count | Total Status Code 408 |
| Status Code 500 | `STATUS_CODE_500` | Count | Total Status Code 500 |
| Status Code 503 | `STATUS_CODE_503` | Count | Total Status Code 503 |
| TD | `Txn_TD` | Count | Total Technical Declined |
| BD | `Txn_BD` | Count | Total Business Declined |
| Fail | `FAIL_VOLUME` | Count | The number of failures that occurred during a specific time period. |
| Status Code 404 | `STATUS_CODE_404` | Count | Total Status Code 404 |
| Status Code 504 | `STATUS_CODE_504` | Count | Total Status Code 504 |
| Status Code 440 | `STATUS_CODE_440` | Count | Total Status Code 440 |
| Status Code 429 | `STATUS_CODE_429` | Count | Total Status Code 429 |
| Status Code 415 | `STATUS_CODE_415` | Count | Total Status Code 415 |
| Status Code 413 | `STATUS_CODE_413` | Count | Total Status Code 413 |
| Status Code 405 | `STATUS_CODE_405` | Count | Total Status Code 405 |
| Status Code 403 | `STATUS_CODE_403` | Count | Total Status Code 403 |
| Status Code 400 | `STATUS_CODE_400` | Count | Total Status Code 400 |
| Status Code 5XX | `STATUS_CODE_5XX` | Count | Total Status Code 5XX |
| Status Code 4XX | `STATUS_CODE_4XX` | Count | Total Status Code 4XX |

## Slow {#slow}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Response Time | `RESPONSE_TIME` | Milliseconds | The time it takes for a system to respond to a request made by a user or a client. |
| Slow | `SLOW_VOLUME` | Count | Number of transactions that take more time than a defined threshold. |
| Max Response Time | `MAX_RESPONSE_TIME` | Milliseconds | Kpis For Max Response Time |
| Min Response Time | `MIN_RESPONSE_TIME` | Milliseconds | Kpis For Min Response Time |

## Success {#success}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Status Code 200 | `STATUS_CODE_200` | Count | Total Status Code 200 |

## Volume {#volume}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Volume | `TOTAL_VOLUME` | Count | Refers to the amount of data that is stored on a particular storage device or partition. |
| Success | `SUCCESS_VOLUME` | Count | Total number of successful operations. |
| Response Time 90 Percentile | `RESPONSE_TIME_90.0_P` | Milliseconds | Success Txn Response Time 90 Percentile |
| Response Time 95 Percentile | `RESPONSE_TIME_95.0_P` | Milliseconds | Success Txn Response Time 95 Percentile |
