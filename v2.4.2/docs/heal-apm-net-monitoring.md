---
title: ".NET Monitoring"
description: "Runtime metrics and transaction traces for .NET applications on Windows Server."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.545Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a17ff906-3598-42da-b305-4c241e824102"
---

HEAL provides application performance monitoring for .NET workloads, extending visibility beyond Java environments to cover .NET applications running on Windows Server.

For supported .NET workloads, the Component Agent collects configured runtime and host KPIs, while the .NET tracing agent instruments eligible IIS-hosted applications to capture request and dependency traces.

## Supported Versions {#supported-versions}

| Requirement | Supported |
| --- | --- |
| **.NET** | .NET 5, 6, 7, and 8 |
| **Operating system** | Windows Server |
| **Web server** | IIS 10 |

For the authoritative prerequisites and version matrix, see the [.NET Intrusive Monitoring Agent Guide](net-intrusive-monitoring-agent-guide.md).

## What Gets Monitored {#what-gets-monitored}

| Category | Metrics |
| --- | --- |
| **CLR Memory** | Heap size, GC collections, memory allocation rate |
| **Exceptions** | Exception count, exception types, unhandled exceptions |
| **Request Throughput** | Requests per second, active requests, queued requests |
| **Response Time** | Average and percentile response times |
| **Thread Pool** | Worker threads, I/O threads, thread pool queue length |
| **Transaction Traces** | Distributed tracing for .NET service calls |

## Monitoring Roles {#monitoring-roles}

| Component | What It Provides |
| --- | --- |
| **Component Agent** | Configured CLR/runtime KPIs and Windows host metrics such as CPU, memory, and disk. |
| **.NET tracing agent** | OpenTelemetry-based instrumentation for eligible IIS requests, dependencies, and distributed traces. |

## Related Setup {#related-setup}

For prerequisites, installation, IIS instrumentation, service mapping, and deployment validation, see the [.NET Intrusive Monitoring Agent Guide](net-intrusive-monitoring-agent-guide.md).

## Viewing .NET Metrics {#viewing-net-metrics}

.NET metrics are available in the HEAL UI under the instance's **Workload**, **Behaviour - Component**, and **Behaviour - VM/Host** tabs. For detailed UI navigation instructions, see the [User Guide — Health Summary](viewing-service-details-what-you-can-do-here.md).

## Transaction Tracing for .NET {#transaction-tracing-for-net}

HEAL supports distributed tracing for .NET applications:

-   Traces HTTP requests across .NET microservices
-   Captures database queries (Entity Framework, ADO.NET)
-   Records external HTTP calls to other services
-   Visualizes traces in the Jaeger UI integrated with HEAL
