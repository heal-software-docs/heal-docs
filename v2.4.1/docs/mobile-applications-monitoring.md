---
title: "Mobile App Monitoring Dashboard"
description: "Track Android and iOS app transactions, response times, and error breakdowns."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.619Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9f424dce-3688-4765-97a3-c24a2ef06484"
---

**Classic HEAL UI** · Requires the HEAL mobile SDK in the monitored application.

*This article covers the dashboard for monitoring your Android and iOS apps. For using the HEAL console on your phone, see **Using the HEAL Mobile App**.*

The Mobile App Monitoring dashboard tracks the performance of your Android and iOS apps. It breaks down transactions, response times, and per-service stats so you can spot reliability and performance issues fast.

## Open the dashboard {#open-the-dashboard}

In the **Services** tab, select your mobile application to open its Mobile App Monitoring dashboard.

**Prerequisite.** Mobile data appears only when your app is instrumented with the HEAL mobile SDK. See [Mobile SDK Integration Guides](mobile-sdk-integration-guides/index.md) for installation and configuration.

## Transaction breakup {#transaction-breakup}

![Mobile transaction breakup](https://docs.healsoftware.ai/v2.4.1/assets/media/id_aca3549199_f2fcc23d1643.png)

**Total.** All transactions in scope.

**Success.** Transactions classified as non-error by the installed instrumentation or configured business-success rule. Where HTTP families are used, 1xx–3xx are non-error.

**Failure.** Transactions classified as errors by the installed instrumentation or configured business-success rule. Where HTTP families are used, 4xx–5xx are failed.

**Slow.** Transactions that exceeded the response-time threshold.

**Count vs Avg Response Time (Android and iOS).** Two graphs comparing transaction count to average response time over time, one per platform.

## Top 5 transactions {#top-5-transactions}

Three donut charts under Transaction Breakup show the top five transactions for each metric.

![Top 5 donut charts](https://docs.healsoftware.ai/v2.4.1/assets/media/id_6a571791fd_659218d78560.png)

**Top 5 Success.** The five most successful transactions. Each segment shows the percentage contribution and an average response time in seconds.

**Top 5 Failed.** The five worst failures. Each slice shows the failure rate for that URL or service endpoint.

**Top 5 Slow.** The five slowest transactions. Each segment shows their share of total slowness with the average response time in seconds.

## Service-wise transaction stats {#service-wise-transaction-stats}

A per-URL table with detailed transaction stats for each endpoint (for example, registration, authorization, or account services).

![Service-wise stats](https://docs.healsoftware.ai/v2.4.1/assets/media/id_8e036e9c16_93573eaacb6b.png)

| Column | Description |
| --- | --- |
| **URL** | Endpoint or service URL the app called. |
| **Total** | Total transactions for the URL. |
| **Success** | Successful transactions for the URL. |
| **Success%** | Successful transactions as a percentage of total — a per-endpoint reliability indicator. |
| **Failed** | Failed transactions per URL. |
| **Failed%** | Failure rate as a percentage. `NaN` means the rate could not be calculated because required data or a denominator was unavailable; it does not prove that no failures occurred. |
| **Slow** | Transactions slower than the threshold for that URL. |
| **Slow%** | Slow transactions as a percentage of total — useful for finding performance bottlenecks. |

## Application traces {#application-traces}

The HTTP Requests Overview lists individual HTTP requests, successful or otherwise. Use it to diagnose specific issues in the app.

![Application traces](https://docs.healsoftware.ai/v2.4.1/assets/media/id_96f6999248_ee466aac546a.png)

| Field | Description |
| --- | --- |
| **Trace ID** | Unique identifier for the trace. |
| **Time** | When the trace was recorded. |
| **URL** | Endpoint that was called. |
| **Status Code** | HTTP status code. Where HTTP-family classification is used, 1xx–3xx are non-error and 4xx–5xx are failed, subject to instrumentation or configured business-success rules. |
| **Response Time** | Time the transaction took, usually in milliseconds. |

Next

-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
-   [Transaction Monitoring](heal-apm-transaction-monitoring.md) — transaction health across services.
-   [HEAL APM: Mobile App Monitoring](heal-apm-mobile-app-monitoring-how-it-works.md) — how mobile monitoring works.
