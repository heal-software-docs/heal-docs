---
title: "Java Monitoring"
description: "JVM health metrics and code-level transaction tracing for Java workloads."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.764Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b18b3429-58ef-4a38-8455-033c159cff19"
---

HEAL provides deep application performance monitoring for Java workloads — from JVM health metrics such as heap usage, garbage collection, and thread state, to code-level transaction traces that follow a single request through your application tiers.

Java monitoring in HEAL is layered: you can start with non-intrusive JMX-based JVM metrics collected over JMX and add code-level tracing where you need it, service by service.

## Supported JVMs and Application Servers {#supported-jvms-and-application-servers}

HEAL supports the mainstream JVM distributions and Java application servers used in enterprise environments, including standalone JVM processes and servlet/application containers. For the current list of supported JVM vendors, Java versions, and application servers, see [Supported Technologies — Java Applications](supported-technologies-java-applications.md); for everything else HEAL monitors, see the [Supported Technologies Overview](supported-technologies/index.md).

## What Gets Collected {#what-gets-collected}

| Category | Metrics | Collected By |
| --- | --- | --- |
| **JVM Memory** | Heap and non-heap usage, memory pool utilization | Component Agent (JMX) |
| **Garbage Collection** | GC counts and pause times per collector | Component Agent (JMX) |
| **Threads** | Live, peak, and blocked thread counts; deadlock detection | Component Agent (JMX) |
| **Transactions** | Code-level traces, response times, errors, downstream calls | JIM agent or Hypertrace agent |

JVM metrics are collected without touching application code — the Component Agent connects to the JVM's JMX port, as described in [Monitoring a JVM with the Component Agent](agents-connectors-monitor-jvm.md).

## Choosing a Monitoring Method {#choosing-a-monitoring-method}

| Method | What It Captures | Choose When |
| --- | --- | --- |
| **Component Agent (JMX)** | JVM health — heap, GC, threads, deadlocks | You need JVM visibility with zero application changes |
| **JIM agent (intrusive)** | Code-level transaction traces, method timings, SQL and downstream calls | You need to diagnose slow transactions inside the application |
| **Hypertrace agent** | OpenTelemetry-based distributed traces | You prefer OTEL-standard instrumentation or already run Hypertrace-compatible tooling |

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>The methods are complementary — most production services run the Component Agent for JVM health plus one tracing agent (JIM or Hypertrace) for transaction visibility.</p></div>

## Related Setup {#related-setup}

For JVM metric setup, see [Monitor-JVM](agents-connectors-monitor-jvm.md). For code-level tracing setup, use the [JIM Agent Installation &amp; Configuration Guide](jim-agent-installation-configuration-guide-introduction.md).

## Where the Data Appears {#where-the-data-appears}

JVM metrics appear on the **Service Details** page for the mapped service, alongside host and workload KPIs. Code-level traces from the JIM or Hypertrace agent appear as transaction traces — see [Transaction Monitoring in the User Guide](user-guide-transaction-monitoring.md) for how to search and read them.
