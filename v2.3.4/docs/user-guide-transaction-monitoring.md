---
title: "Viewing Transactions in HEAL"
description: "Track and analyze instrumented transactions, service calls, and errors in near real time."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.625Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4715565a-937b-4404-a992-af7049555a4e"
---

HEAL Transaction Monitoring provides near-real-time tracking and analysis, subject to collection, export, and indexing latency. It captures eligible HTTP requests, database operations, and inter-service calls according to installed instrumentation, exclusions, and sampling configuration.

This page covers how to read transaction traces day to day. For how tracing works and what the platform instruments under the hood, see [HEAL APM: Transaction Monitoring](heal-apm-transaction-monitoring.md).

## Where to view transactions {#where-to-view-transactions}

There are two interfaces for viewing transaction data:

| Interface | Where | Best for |
| --- | --- | --- |
| HEAL UI — Transactions view | `https://<HEAL_IP>:<HEAL_Port>/heal-ui-service/` | Business-level overview and anomaly correlation, alongside your service health. |
| Jaeger UI | Administrator-provided HEAL trace or Jaeger URL over approved HTTPS | Deep technical trace inspection and span-level detail. |

**Request-level list.** To browse and filter individual requests for a service inside the HEAL UI, use the [Request Dashboard](request-dashboard/index.md).

## HEAL UI: Transactions view {#heal-ui-transactions-view}

To open the Transactions view for a service:

1.  Open [Service Details](service-details/index.md) for your service (for example, **App-Service-01**).
2.  Click the **Transactions** tab.

The view lists all captured HTTP transactions and, for each one, shows:

| Column | What it shows |
| --- | --- |
| Response Time | End-to-end duration of each request. |
| Status | Success or error. |
| Slow Transactions | Transactions that exceeded normal response time. |
| Error Transactions | Transactions that returned errors or exceptions. |
| Service Dependencies | Which downstream services were called. |

### Identifying slow transactions {#identifying-slow-transactions}

HEAL automatically flags transactions that are slower than normal, based on ML-learned baselines. They appear highlighted in the transaction list. Click a slow transaction to drill down and see:

-   Which **span** (operation) took the most time.
-   Whether the delay was in **application code**, a **database query**, or an **external service call**.
-   The exact **SQL query** that was slow, if applicable.
-   The **stack trace**, if an exception occurred.

## Jaeger UI: trace search and details {#jaeger-ui-trace-search-and-details}

### Search for traces {#search-for-traces}

1.  Open Administrator-provided HEAL trace or Jaeger URL over approved HTTPS in your browser.
2.  From the **Service** dropdown, select your service (for example, `Apache_Tomcat_198.51.100.6_8084`).
3.  Optionally set **Operation** (a specific endpoint, e.g. `GET /app-service-01/`), **Min Duration** (to find slow requests, e.g. `500ms`), **Max Duration**, and **Limit Results**.
4.  Click **Find Traces**.

### Read a trace {#read-a-trace}

Each trace is a **timeline** of spans (operations):

```
[GET /app-service-01/]  ────────────────────────── 150ms total
  ├── [Spring DispatcherServlet]  ─────────────────── 148ms
  │   ├── [JDBC SELECT owners]  ───── 45ms
  │   ├── [JDBC SELECT pets]  ────── 30ms
  │   └── [JSP render]  ──────────── 25ms
  └── [HTTP Response]  ──────────────────────────────  2ms
```

| Element | What it shows |
| --- | --- |
| Trace | The entire request from start to finish. |
| Span | One operation within the trace (e.g. a database query). |
| Duration | How long each span took. |
| Tags | Metadata such as HTTP method, status code, or SQL query text. |
| Logs | Events within a span (e.g. exceptions or retries). |

### Find the bottleneck {#find-the-bottleneck}

Look for the **widest span** — that is where the most time is spent. Common patterns:

| Bottleneck | What to investigate |
| --- | --- |
| Long JDBC span | Slow SQL query — check the query plan and missing indexes. |
| Long HTTP client span | Slow downstream service — check that service's health. |
| Long servlet span with no child spans | Application code is slow — check for CPU-intensive operations. |
| Many small JDBC spans | N+1 query problem — the application is making too many DB calls. |

## Trace dependencies {#trace-dependencies}

Jaeger's **Service Dependency** graph shows which services call which. Open **System Architecture** or **Dependencies** in the Jaeger UI to see:

-   Which services your application calls.
-   The number of requests between services.
-   Error rates between services.

## What gets traced automatically {#what-gets-traced-automatically}

Supported frameworks can be auto-instrumented when the required agent, exclusions, sampling, and export configuration are installed and enabled:

| Framework | What's captured |
| --- | --- |
| Servlet / JSP | All HTTP requests (URL, method, status, duration). |
| Spring MVC | Controller method entry and exit. |
| JDBC | SQL queries (full query text and duration). |
| HTTP Client | Outbound REST/HTTP calls. |
| JMS | Message queue send and receive. |

**No traces appearing?** Traces show up only when live traffic reaches the instrumented application, and capture depends on the agent and collector being up. If nothing appears, confirm the agents are running and sending data in [Start Agents and View Data](operations-start-agents-view-data.md), then work through [Data Collection Issues](data-collection-issues/index.md).

Next

-   [Viewing the Request Dashboard](request-dashboard/index.md) — browse and filter individual requests for a service.
-   [HEAL APM: Transaction Monitoring](heal-apm-transaction-monitoring.md) — how tracing works and what the platform instruments.
-   [Viewing Service Details](service-details/index.md) — the service view the Transactions tab opens from.

**Trace-data privacy.** Capture only approved fields. Exclude or mask credentials, tokens, authorization headers, cookies, payment data, personal identifiers, and request or response bodies unless documented governance requirements are met. Restrict HEAL, Jaeger, and Grafana access and apply approved retention.
