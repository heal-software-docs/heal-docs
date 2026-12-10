---
title: "Stage 3 — Onboard Applications and Agents"
description: "Deploy the HEAL Agent to target hosts, let auto discovery populate the topology, map instances to services, and enable per-technology instrumentation."
reading_time: 5
updated: "Aug 12, 2026"
updated_iso: "2026-08-12T12:21:01.149Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "7acb7010-2763-4e7e-babc-02280024ef5f"
---

This stage gets your own applications monitored: a HEAL Agent is deployed to every target host, auto discovery populates the topology, and discovered instances are mapped to applications and services in the Service Dependency Map.

One installer covers the platform agents — the HEAL Agent package bundles the Discovery, Supervisor, Forensic, Component, Log Forwarder, JIM and Monitor-JVM modules, so a single install per host is the core path. Work with your application and server owners for access and for restart windows where instrumentation touches application servers. After the core path is verified, enable the optional per-technology steps only where your estate needs them.

## Steps {#steps}

1.  **Understand the HEAL Agent and confirm host prerequisites.** [HEAL Agent Guide: Introduction](heal-agent-installation-guide-introduction.md) — Explains the single HEAL Agent that bundles the Discovery, Supervisor, Forensic, Component, Log Forwarder, JIM and Monitor-JVM modules, plus supported OS versions and the Java, network, privilege and disk/RAM prerequisites per platform.
2.  **Create the HEAL Agent installer package on the HEAL server.** [HEAL Agent Installation on AIX, Linux, and Solaris](heal-agent-installation-on-aix-linux-and-solaris.md) — Lays out the two-step install (create package, then deploy) and walks through running CreateAgentPackage.sh on the HEAL server — interactive inputs like HAProxy details and auto-discovery mode — to build the per-OS HealAgent installer package.
3.  **Deploy the HEAL Agent to each Linux/AIX/Solaris target host.** [Deploy HEAL Agent](heal-agent-installation-guide-deploy-heal-agent.md) — Target-side procedure: untar the HealAgent package, validate prerequisites with prerequisite\_validator.sh, adjust Config.sh (including monitor-jvm flags), and run Installer.sh as root to install all configured agent modules.
4.  *(Optional)* **Install the HEAL Agent on Windows hosts.** [HEAL Agent Installation on Windows](heal-agent-installation-guide-heal-agent-installation-on-windows.md) — InstallShield-wizard install of the self-extracting HealAgent.exe — setup type, install and Java paths, Control Center/HAProxy connection details, forensic agent identifier — followed by install verification.
5.  **Model your applications and services in the topology.** [Auto Discovery: Introduction](auto-discovery-of-target-components-introduction.md) — Explains what the Auto Discovery agent captures from target hosts and shows how to create applications and services (with entry-point tagging) under Setup &gt; Topology &gt; SDM in Control Center, including a worked Petclinic example.
6.  **Add discovered hosts and map component instances to services.** [Mapping Instances to System](mapping-instances-to-system.md) — Step-by-step in SDM: add a discovered host to the system, map its component instances to your service, and set attributes such as JMX and monitor port — data starts flowing to the Health Summary within 5-10 minutes.
7.  **Verify agents are delivering data.** [Viewing HEAL Platform Health](heal-health-kpis.md) — Uses the HEAL self-monitoring account's dashboard to confirm agents are delivering data, the detection pipeline is keeping up, and notifications are going out.
8.  *(Optional)* **Tune Component Agent configuration where needed.** [Configuration of Component Agent](ca-guide-configuration-of-component-agent.md) — Manual Component Agent configuration on AIX and Windows — setting the agent identifier and Control Center URL in basic.properties, optional advanced.properties JDBC/retry tuning, and self-heal CPU/memory thresholds.
9.  *(Optional)* **Instrument Java applications with the JIM agent.** [JIM Agent Guide: Introduction](jim-agent-installation-configuration-guide-introduction.md) — Introduces the JIM bytecode-instrumentation agent for Java applications — method timings, stack traces and exceptions flowing through the OTEL collector into OpenSearch/Grafana — with the full list of supported frameworks and libraries.
10.  *(Optional)* **Trace .NET applications on IIS.** [.NET Monitoring Agent](agents-connectors-dotnet-agent.md) — The OTEL-based CLR profiler that attaches to the IIS worker process for code-level .NET transaction tracing — the .NET equivalent of the JIM agent.
11.  *(Optional)* **Auto-inject JMX and JIM into Java processes.** [Monitor-JVM](agents-connectors-monitor-jvm.md) — A native library on the target host that automatically injects JMX and JIM arguments into every whitelisted Java process, so restarts keep monitoring without editing startup scripts.
12.  *(Optional)* **Forward application and system logs into HEAL.** [Log Forwarding (LFA &amp; Rsyslog)](agents-connectors-lfa-log-forwarding.md) — Explains how logs reach HEAL and when to use the file-tailing Log Forwarder Agent versus the Rsyslog agent, with the Logstash-to-OpenSearch data flow and links to setup and troubleshooting.
13.  *(Optional)* **Set up End User Monitoring for web applications.** [EUM: Architecture and Prerequisites](architecture-and-prerequisites.md) — Entry point of the EUM guide — the SDK-to-LogScan-to-OpenSearch/Grafana architecture, per-component prerequisites (target app, servers, HEAL, mobile), and an integration-readiness checklist.
14.  *(Optional)* **Enable on-demand forensics for root-cause analysis.** [Forensic Agent](agents-connectors-forensic-agent.md) — Overview of the on-demand Forensic Agent — the scripts HEAL triggers via the Supervisor when anomalies are detected (thread/heap dumps, CPU/memory/network snapshots, DB checks), its key files, and how to verify it is in place.
15.  *(Optional)* **Capture network traffic KPIs with NetAgent.** [NetAgent Functionality](na-guide-netagent-functionality.md) — Describes how NetAgent captures raw network traffic locally on the target server and processes it into per-minute KPIs handed to the Component Agent — the entry article of the NetAgent guide (prerequisites and configuration follow in the same category).

## Go deeper {#go-deeper}

-   [Auto Discovery of Target Components](auto-discovery-of-target-components/index.md) — Beyond the initial mapping: managing services, hosts, component instances, connections, and ignored entities.
-   [Component Agent Guide](component-agent-guide/index.md) — Deeper Component Agent topics: ConfigWatch setup, JVM and group KPI collection, Windows configuration, upgrades, Docker host monitoring, and error codes.
-   [JIM Agent Installation &amp; Configuration Guide](jim-agent-installation-and-configuration-guide/index.md) — Per-environment JIM installs (WebSphere, Tomcat, non-Kubernetes VMs), Jaeger/OpenSearch dashboards, and JIM troubleshooting.
-   [EUM Installation &amp; Integration Guide](eum-installation-and-integration-guide/index.md) — Rest of the EUM rollout: backend OTEL ingestion configuration, Grafana dashboard deployment, and EUM overhead data.
-   [Mobile SDK Integration Guides](mobile-sdk-integration-guides/index.md) — Per-platform mobile instrumentation: Flutter, React Native, native Android, and native iOS SDK integration.
-   [Data-source Connectors](data-source-connectors/index.md) — Per-connector setup for pulling data from existing tools and platforms: AWS, Azure, Kubernetes, Dynatrace, AppDynamics, SAP, SAP HANA, and Elasticsearch.
-   [Supporting Additional Components](supporting-additional-components/index.md) — Per-technology enablement articles (Kafka, IBM MQ, MongoDB, NGINX, PostgreSQL, WebSphere, F5, and more) plus the SNMP Configuration Guide.
-   [NetAgent Guide](netagent-guide/index.md) — NetAgent prerequisites, configuration, exported KPI metrics, and port-mirroring integration.
-   [Forensic Agent](forensic-agent/index.md) — Forensic script catalog and usage, remote and WebLogic forensics, just-in-time forensics install, and error codes.
-   [Supervisor Installation and Configuration Guide](supervisor-installation-and-configuration-guide/index.md) — Standalone Supervisor install and configuration files, app-server deployment, and the discovery-agent scheduler API — for setups not using the bundled HEAL Agent installer.

Previous: [Stage 2 — Install the HEAL Platform](onboarding-stage-2-install-the-platform.md) · Next: [Stage 4 — Configure Monitoring](onboarding-stage-4-configure-monitoring.md) · Up: [HEAL Onboarding Overview](onboarding-overview.md)
