---
title: "Agents"
description: "Understand each HEAL agent's role and collection path before installing."
heal_count: 9
---

HEAL agents collect telemetry from monitored systems or enable specific monitoring workflows. Use this catalog to understand each agent's role and how the agents cooperate. Supported platforms, versions, permissions, ports, and deployment steps are release-specific.

## HEAL Agents {#heal-agents}

Agents are lightweight software components installed on each target server. They work together — the Supervisor manages all other agents, the Component Agent collects metrics, the JIM Agent captures traces, and so on. Each row below links to the capability card; the deep install-and-configure steps live under **Install &amp; Upgrade &gt; Agents &amp; Monitoring Integrations**.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>HEAL Agent package:</strong> Supervisor, Component Agent, JIM Agent, Monitor-JVM (Linux), Forensic Agent, Discovery Agent, and LFA (Log Forwarding) ship together in a single installable HEAL Agent package — one package deploys and configures all of these modules on a target server in one pass, instead of installing each agent separately. NetAgent and the .NET Monitoring Agent are installed independently and are not part of this package. See <a href="../heal-agent-installation-guide/">HEAL Agent Installation Guide</a> for the complete installation steps.</p></div>

| Agent | Role | Data Collected | Destination |
| --- | --- | --- | --- |
| [Supervisor](../agents-connectors-supervisor.md) | Manages the lifecycle of all other agents (start, stop, update) | Commands, health checks | GRPC to HAProxy:9998 |
| [Component Agent](../agents-connectors-component-agent.md) | Collects host and application metrics every 60 seconds | CPU, Memory, Disk, Network, JVM, ConfigWatch, FileWatch | HTTPS to HAProxy:9998/raw-kpi-data |
| [JIM Agent](../agents-connectors-jim-agent.md) | Instruments Java bytecode to capture distributed traces | Request spans with timing, headers, parameters | gRPC to OTEL Collector:14250 |
| [NetAgent](../agents-connectors-netagent.md) | Reconstructs transactions from network packets (DPI) with no application instrumentation | Network-level transactions — response time, throughput, error rates | Named pipe → Component Agent |
| [.NET Monitoring Agent](../agents-connectors-dotnet-agent.md) | OpenTelemetry CLR profiler that instruments .NET/IIS applications in-process | CLR &amp; transaction traces (method timing, HTTP, DB, exceptions) | OTLP/gRPC to OTEL Collector:14250 |
| [Monitor-JVM](../agents-connectors-monitor-jvm.md) | Injects JMX and tracing arguments into Java processes at startup | N/A (injector only — enables JMX port and JIM instrumentation) | N/A |
| [Forensic Agent](../agents-connectors-forensic-agent.md) | Captures deep diagnostic data when anomalies are detected | Thread dumps, heap snapshots, process breakdowns | Via Supervisor |
| [Discovery Agent](../agents-connectors-discovery-agent.md) | Scans the host every 5 minutes for running applications | Component inventory (Tomcat, JBoss, etc.) | HTTPS to Control Center |
| [LFA (Log Forwarding)](../agents-connectors-lfa-log-forwarding.md) | Forwards application and system logs to the HEAL log pipeline | Log lines with metadata | Log pipeline |

### How Agents Work Together {#how-agents-work-together}

```
Target Server
  └── Supervisor (manages all agents)
        ├── Component Agent  → collects metrics → sends to Data Receiver
        ├── JIM Agent        → captures Java traces → sends to OTEL Collector
        ├── NetAgent         → reconstructs transactions from packets → Component Agent (named pipe)
        ├── .NET Agent       → traces .NET/IIS apps → sends to OTEL Collector
        ├── Monitor-JVM      → injects JMX/tracing into Java processes
        ├── Forensic Agent   → captures diagnostics on anomaly trigger
        ├── Discovery Agent  → discovers running applications
        └── LFA              → forwards logs to the log pipeline
```

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Install, configure, or validate an agent:</strong> use <a href="../agents-and-monitoring-integrations/">Install &amp; Upgrade &gt; Agents &amp; Monitoring Integrations</a>. Confirm compatibility, least-privilege access, network and TLS requirements, sensitive-data handling, validation, and rollback before production deployment.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>9 articles</span></div><div class="heal-category-links"><a href="../agents-connectors-supervisor/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Supervisor</span></a><a href="../agents-connectors-component-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Component Agent</span></a><a href="../agents-connectors-jim-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>JIM Agent</span></a><a href="../agents-connectors-monitor-jvm/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Monitor-JVM</span></a><a href="../agents-connectors-forensic-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensic Agent</span></a><a href="../agents-connectors-discovery-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Discovery Agent</span></a><a href="../agents-connectors-netagent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>NetAgent</span></a><a href="../agents-connectors-dotnet-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>.NET Monitoring Agent</span></a><a href="../agents-connectors-lfa-log-forwarding/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Log Forwarding (LFA &amp; Rsyslog)</span></a></div></section></nav>
