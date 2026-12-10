---
title: "Transaction Monitoring"
description: "Track transactions, response times, errors, and throughput across services."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.015Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0d94b115-8f93-4d06-beda-836a49c96743"
---

HEAL's Transaction Monitoring provides near-real-time tracking and analysis, subject to collection, export, and indexing latency, of transactions across services and components. It captures eligible HTTP requests, database operations, and inter-service calls according to the installed instrumentation, exclusions, and sampling configuration.

---

## What Transaction Monitoring Provides {#what-transaction-monitoring-provides}

| Capability | Description |
| --- | --- |
| **Real-time tracking** | Monitors captured transactions as they flow through instrumented application paths |
| **Response time analysis** | Measures end-to-end response time for captured transactions |
| **Error rate tracking** | Tracks transaction success and failure rates |
| **Throughput measurement** | Monitors transactions per second (TPS) across services |
| **End-to-end tracing** | Shows the full request path across all services with span-level timing |
| **Bottleneck identification** | Highlights slow services and components in the transaction path |

---

## How It Works {#how-it-works}

HEAL uses two levels of transaction monitoring:

### Standard Monitoring (Component Agent) {#standard-monitoring-component-agent}

The Component Agent collects aggregate transaction metrics:

-   Total request count and requests per second
-   Average response time
-   Error count and error rate
-   Active sessions
-   HTTP status code distribution

### Intrusive Monitoring (JIM Agent) {#intrusive-monitoring-jim-agent}

The **Java Instrumentation and Monitoring (JIM)** provides deep insights into application performance by monitoring and tracing code execution at the JVM level.

JIM uses **bytecode instrumentation** to:

-   Track Java applications running on JVMs
-   Capture detailed telemetry data on transactions and methods
-   Identify critical code segments that are highly resource-intensive
-   Track exceptions, errors, and execution slowdowns
-   Record the complete call tree for each transaction

<div class="admonition info"><p class="admonition-title"><strong>Low Overhead</strong></p><p>The JIM agent instruments application bytecode at the JVM level, so no code changes are required and overhead depends on instrumentation scope, sampling, workload, and environment. Measure CPU, memory, latency, and telemetry volume under representative load before production rollout.</p></div>

---

## Viewing Transactions in HEAL UI {#viewing-transactions-in-heal-ui}

Transaction metrics appear in the **Workload** tab of each service instance in the HEAL UI, and full distributed traces open in the integrated **Jaeger UI**, where you can search by service, operation, duration, or error status. For step-by-step navigation instructions and guidance on reading traces, see [User Guide — Transaction Monitoring](user-guide-transaction-monitoring.md).

---

## Transaction Metrics Collected {#transaction-metrics-collected}

### Aggregate Metrics (Component Agent) {#aggregate-metrics-component-agent}

| Metric | Description | Collection Interval |
| --- | --- | --: |
| Request Count | Total number of requests | Configured aggregate collection interval |
| Response Time | Average response time per request | Configured aggregate collection interval |
| Error Count | Number of failed requests | Configured aggregate collection interval |
| Active Sessions | Current active user sessions | Configured aggregate collection interval |
| TPS | Transactions per second | Configured aggregate collection interval |

### Trace-Level Data (JIM Agent) {#trace-level-data-jim-agent}

| Data | Description |
| --- | --- |
| Request URL / operation | The endpoint or method being called |
| HTTP method | GET, POST, PUT, DELETE, etc. |
| Response status | HTTP status code (200, 500, etc.) |
| Call tree | Complete method call hierarchy within the JVM |
| Database queries | SQL statements executed during the transaction |
| External calls | Calls to other services with timing |
| Exceptions | Stack traces for any exceptions thrown |

---

## Auto-Instrumented Frameworks {#auto-instrumented-frameworks}

JIM can auto-instrument supported frameworks when the required agent and approved instrumentation, exclusion, sampling, and export configuration are enabled:

| Framework | What Gets Traced |
| --- | --- |
| **Spring / Spring Boot** | Controller methods, REST endpoints, service layer |
| **JAX-RS / JAX-WS** | REST and SOAP web service calls |
| **JDBC** | Database queries and connection management |
| **HTTP clients** | Outgoing HTTP calls (HttpURLConnection, Apache HttpClient, OkHttp) |
| **JMS** | Message queue send/receive operations |
| **Servlet** | All incoming HTTP requests |

---

## Correlating Transactions with Other Data {#correlating-transactions-with-other-data}

Transaction data can be correlated with:

| Data Source | Correlation |
| --- | --- |
| [ConfigWatch](configuration-and-file-change-monitoring/index.md) | Did a config change cause the performance degradation? |
| [Early Warning](heal-apm-early-warning.md) | Did threshold breaches coincide with slow transactions? |
| [Log Monitoring](heal-apm-log-monitoring.md) | What errors appeared in logs during the slow transaction? |
| [Automated Forensics](heal-apm-automated-forensics-remediation.md) | Thread dumps and heap snapshots captured during the incident |

**Trace and audit data.** Capture only approved fields. Exclude or mask credentials, tokens, authorization headers, cookies, payment data, personal identifiers, and request or response bodies unless governance requirements are met. Restrict HEAL, Jaeger, and Grafana access and apply approved retention.
