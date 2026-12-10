---
title: ".NET Monitoring Agent"
description: "Code-level transaction tracing for .NET applications running on IIS."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.476Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b599ede1-f9cd-42c8-b264-c5046a13b250"
---

## .NET Monitoring Agent {#net-monitoring-agent}

The .NET Monitoring Agent is HEAL's OpenTelemetry-based intrusive profiler for .NET applications running on IIS. It attaches to the IIS worker process (`w3wp.exe`) to deliver **code-level transaction tracing** — the same depth the [JIM Agent](agents-connectors-jim-agent.md) provides for Java.

| Property | Details |
| --- | --- |
| **What it is** | An OTEL-based CLR profiler that instruments .NET transactions in-process for distributed tracing |
| **Runs as** | Inside the IIS worker process (`w3wp.exe`) — attached via the CLR profiling API, not a separate process |
| **Platform** | Windows Server with IIS 10, .NET 5 through .NET 8 |
| **Communication** | Exports traces via OTLP/gRPC to the OTEL Collector (`http://<otel-collector>:14250`) |
| **Data it collects** | CLR and transaction traces — method-level timing, HTTP requests, database calls, and exceptions |
| **Purpose** | Code-level distributed tracing for .NET/IIS apps — find slow transactions and pinpoint the method that caused them |

---

## What the .NET Agent Captures {#what-the-net-agent-captures}

| Trace Data | Description | Where It Shows |
| --- | --- | --- |
| **HTTP Requests** | Every inbound request served by IIS (URL, method, status, duration) | HEAL UI → Transactions |
| **Method Execution** | Method-level entry/exit timing within the CLR call stack | HEAL UI → Transaction Drilldown |
| **Database Calls** | SQL/ADO.NET queries executed during a transaction | HEAL UI → Transaction Drilldown |
| **Errors/Exceptions** | Stack traces captured when a .NET exception is thrown | HEAL UI → Transactions → Errors |

---

## Data Flow {#data-flow}

```
IIS (w3wp.exe) → .NET Agent (CLR profiler, in-process)
      ↓  OTLP/gRPC:14250
OTEL Collector (192.0.2.65)
      ↓
HEAL platform → HEAL UI (Transactions view)
```

---

**[Install &amp; configure →](net-intrusive-monitoring-agent-guide.md)** — profiler registration, IIS worker-process environment variables, and service mapping.

Next

-   [JIM Agent](agents-connectors-jim-agent.md) — the Java equivalent, for parity across your stack.
-   [.NET Intrusive Monitoring Agent Guide](net-intrusive-monitoring-agent-guide.md) — the deep install-and-configure guide.
-   [Agents &amp; Connectors Overview](agents-and-connectors/index.md) — see how the .NET agent fits with the rest of the fleet.
