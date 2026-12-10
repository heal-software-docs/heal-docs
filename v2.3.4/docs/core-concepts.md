---
title: "Core Concepts"
description: "The model and vocabulary HEAL uses across dashboards, signals, and reports."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.573Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9f3c900c-b348-458d-93bf-5a6391a90c91"
---

HEAL uses a consistent model and vocabulary across its dashboards, signals, and reports. Understanding the terms below makes the rest of the documentation easier to follow.

## How HEAL models your environment {#how-heal-models-your-environment}

**Account.** A top-level container for applications and access assignments. Users may be allowed to work with one or more accounts.

**Application.** A business system whose health and transactions are monitored as a whole.

**Service.** A functional tier or dependency inside an application. Services help HEAL localize impact and correlate evidence along a service path.

**Component instance and host.** A running application, middleware, database, or infrastructure component on a physical, virtual, container, or cloud host.

## KPIs and transactions {#kpis-and-transactions}

**KPIs** are time-series readings collected from hosts and component instances, such as CPU utilization, memory use, connections, response time, and error rate. **Transactions** represent business or technical operations flowing through services, with measurements such as volume, duration, and outcome.

## From readings to events and signals {#from-readings-to-events-and-signals}

1.  **Readings.** Agents and connectors submit KPI and transaction measurements. A reading is not automatically an event.
2.  **Operating ranges.** HEAL evaluates a reading against its learned **Normal Operating Range (NOR)** and, when an administrator has configured fixed limits, its **Static Operating Range (SOR)**.
3.  **Events and anomalies.** A reading outside an applicable expected range can raise an event. HEAL’s analytics also identify anomalous behavior using historical and workload context. Not every event or anomaly becomes a signal.
4.  **Signals.** HEAL validates and correlates related evidence into an actionable signal for the affected service path.

HEAL presents three signal types: a **Problem** for an active issue, an **Early Warning** for developing abnormal behavior, and an **Info** signal for lower-priority information that does not require immediate action. See [Signals &amp; Events](user-guide-signals-events.md) for the operational workflow.

## The four telemetry types (MELT) {#the-four-telemetry-types-melt}

-   **Metrics** — numeric time-series readings collected as KPIs.
-   **Events** — notable occurrences, including readings outside applicable operating ranges.
-   **Logs** — text records from applications, platforms, and operating systems.
-   **Traces** — the path and timing of a transaction across services.

## Where these concepts appear {#where-these-concepts-appear}

-   **Services** shows applications, services, component instances, hosts, and their KPIs.
-   **Signals** shows Problem, Early Warning, and Info signals and their contributing events.
-   **ML Insights** shows analytics derived from learned behavior and relevance.
-   **Reports** presents health, performance, capacity, and transaction information over time.
