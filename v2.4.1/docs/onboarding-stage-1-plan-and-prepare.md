---
title: "Stage 1 — Plan and Prepare"
description: "Size the environment, prepare the Linux hosts, and complete the prerequisites for the technologies you plan to monitor — before any HEAL software is installed."
reading_time: 4
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:52:01.882Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d040eca0-9be2-4cf1-9d6e-855bac9b4a40"
---

Stage 1 is performed by your infrastructure and platform administrators before any HEAL software is installed. It ends with correctly sized, OS-verified, network-opened Linux hosts that are ready for the installer.

Start by understanding what will land on your servers, then size the environment — the Small/Medium/Large tier you choose drives all hardware sizing. Prepare each HEAL server host exactly as the host-preparation articles describe, since the installer assumes that work is done. In parallel, confirm every technology you plan to monitor is supported, and complete only the prerequisite articles for the technologies actually in your estate.

**Version scope.** The linked HEAL Architecture article contains a HEAL 2.3.4 diagram, and some prerequisites below are explicitly scoped to that release. These references retain their source version. Before provisioning a v2.4.1 deployment, confirm the architecture, supported operating systems, sizing and ports against the requirements supplied for your intended installer or upgrade build. Your HEAL administrator or support contact can resolve a mismatch between that build and these source references.

> **Note:** To upgrade an existing HEAL v2.3.4 environment to v2.4.1, start with [Upgrading to HEAL v2.4.1](upgrading-to-heal-v2-4-1-guide/index.md) instead of this stage.

## Steps {#steps}

1.  **Understand the HEAL architecture.** HEAL Architecture — One-page overview of HEAL components, their interdependencies and interactions, built around the HEAL 2.3.4 architecture diagram.
2.  **Review the installation flow end to end.** Installation Flow Chart — Visual flow chart of the sequential steps and decision points in the HEAL installation and configuration process.
3.  **Review the infrastructure components the installer will deploy.** Infrastructure Components — Table of the third-party components the HEAL installer deploys (Zulu JDK, Percona, Docker, Keycloak, RabbitMQ, HAProxy, Nomad, Consul, OpenSearch, OTEL Collector, Grafana, Trino, Redis) with versions and purposes.
4.  **Learn which agents HEAL uses on monitored hosts.** Agents Overview — Version matrix of the HEAL agents (Component, Supervisor, Monitor JVM, JIM, LogScan, Forensic, Hypertrace, Discovery, .NET Tracing) across RHEL, Solaris, AIX, HP-UX and Windows.
5.  **Choose your deployment environment size.** Deployment Environments — Defines the Small / Medium / Large environment tiers by KPIs per minute (up to 50k / 150k / 300k+) and TPS (1k / 1.5k / 2k+) - the tier you pick drives all hardware sizing.
6.  **Size the hardware for that tier.** Hardware Requirements — Standalone-mode core/RAM/disk sizing per tier (Small 36 cores/72 GB/1 TB up to Large 90 cores/165 GB/3 TB); refers to the HEAL sizing sheet and product support for HA sizing.
7.  **Verify the HEAL servers run a supported operating system.** Supported Operating System — Lists the RHEL (7.4-9.5) and CentOS (7.4-8.7) releases the HEAL v2.3.4 upgrader supports, with the rule that all nodes in a deployment must run the same OS.
8.  **Meet the software requirements on all nodes.** Software Requirements — Software prep before install: Podman-to-Docker container update, passwordless SSH between servers, SELinux disabled, binary-mode build transfer, curl 7.61.1+, and Python 3 on RHEL 8.x.
9.  **Open the required firewall ports.** HEAL Firewall Port Requirements — States that specific ports must be open for HEAL components to communicate and points to the 'HEAL Firewall Port Requirements.pdf' (documentation package or HEAL support) for the full port list.
10.  **Reserve resources and ports for the v2.3.4 services.** Additional Requirements — v2.3.4-specific extras: core/RAM allowances for Correlation Engine, MLFlow, Minio, UI 2.X and the API/LLM services, their firewall ports, and setting a custom SSH port in genconf.sh.
11.  **Prepare the Linux hosts.** Prepare Linux Hosts for HEAL Installation — Host-by-host preparation: /etc/hosts entries on every node, passwordless SSH, SELinux disabled, root plus non-root (e.g. healuser) accounts, and OS settings such as ulimits before installing.
12.  **Configure the installation directory on every node.** Configure the HEAL Installation Directory and Host — Same-named installation directory on all nodes (shared filesystem), wrapper-script build location with 50 GB free, binary-mode WinSCP transfer of the build, and /tmp/null permissions.
13.  **Prepare the hosts you will monitor for KPI collection.** [Operating System (Host) Prerequisites](operating-system-host-prerequisites.md) — Per-OS monitoring prerequisites: SSH access plus iostat/sar/vmstat/uptime (sysstat) and a HEAL user on Linux/Unix, sar permissions on AIX, and WMI agent with a privileged domain user on Windows.
14.  *(Optional)* **Prepare any SNMP devices you plan to monitor.** [SNMP Devices — Prerequisites](prereq-snmp-devices.md) — SNMP port opened from the HEAL server, read-only community string or SNMP v3 credentials, net-snmp RPMs and snmpwalk OID checks on the HEAL server, and Component Agent configuration for remote polling.

## Go deeper {#go-deeper}

-   [Supported Technologies](supported-technologies/index.md) — Per-technology support pages under its child categories (Operating Systems, Databases &amp; Data Services, Web/Application Servers, Messaging &amp; Middleware, Network/Load Balancing &amp; Storage, Runtimes, Cloud Platforms) each list supported versions, the monitoring strategy, and collected KPIs - check every technology in your estate here before proceeding.
-   [Monitored Technology Prerequisites](monitored-technology-prerequisites/index.md) — Per-technology prerequisite articles under the Web Server, Application Server, Database Server, Message Queue, Load Balancer and Cache Server child categories (Tomcat, WebLogic, WebSphere, JBoss, MySQL, Oracle, MSSQL, Kafka, IBM MQ, F5, HAProxy, GemFire, etc.) - complete only the ones for technologies you will monitor.
-   Prerequisites — Also holds Supported Internet Browsers (QA-certified Chrome/Edge versions and the cookie settings needed to reach the HEAL UI) for the admin team's workstations.
-   Introduction &amp; Architecture — Also holds HEAL Modules Overview - a reference table of every HEAL service/module with its version and purpose, useful once you start operating the platform.

Previous: [HEAL Onboarding Overview](onboarding-overview.md) · Next: [Stage 2 — Install the HEAL Platform](onboarding-stage-2-install-the-platform.md) · Up: [HEAL Onboarding Overview](onboarding-overview.md)
