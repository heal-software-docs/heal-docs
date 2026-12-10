---
title: "November 2025 Release Notes"
description: "HEAL module releases for November 2025."
reading_time: 7
updated: "Nov 24, 2026"
updated_iso: "2026-11-24T13:32:53.889Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "74375661-ec85-49b5-a48e-e06921295994"
---

HEAL delivered one release in November 2025: the HEAL v2.3.4 upgrade installer. This page describes the release — what changed, the issues addressed, the known issues, and the supported upgrade paths.

### HEAL v2.3.4 Upgrade Installer {#heal-v2-3-4-upgrade-installer}

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This release delivers HEAL v2.3.4 as an upgrade for existing HEAL v2.3.x deployments. It introduces the .NET tracing agent and CPU profiling for user applications, and it bundles fixes across data collection, alerting, signal correlation, GenAI root cause analysis (RCA), Windows monitoring and high-availability (HA) operations.

| Attribute | Details |
| --- | --- |
| Released | 26 November 2025 |
| Module(s) | **HEAL Upgrade Installer** v2.3.4 |
| Supported HEAL version | Upgrade from HEAL v2.3.0, v2.3.0 HF, v2.3.2 or v2.3.3 (standalone), or from HEAL v2.3.2 (high availability) |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new}

-   **.NET tracing agent** — captures application performance telemetry, such as request traces, dependencies and service metrics, without code changes or SDKs. See the [.NET Intrusive Monitoring Agent Guide](net-intrusive-monitoring-agent-guide.md).
-   **CPU profiling for user applications** — profiling with Pyroscope, Tempo and MinIO storage for detailed performance analysis. See the [Pyroscope Guide](pyroscope-guide-introduction.md).
-   **Instance-scoped alerting** — each instance generates its own notifications and alerts, with lifecycle emails: an open alert when an incident starts and a close alert when it is resolved.
-   **Severe alerts for sustained CPU and memory load** — a severe alert is raised when CPU and memory KPI values stay above 70%.
-   **Tabular data in business KPI emails** — business KPI alert emails can include customised tabular data in the email body.
-   **Host Availability Report** — the availability percentage now also considers CPU utilisation, shown in a new **Availability (%)** column (RHEL 7.x and 8.x).
-   **Docker container monitoring at host level** — captures the events and operational status of Docker containers on Linux servers. See [Monitoring Docker Container at Host Level](monitoring-docker-container-at-host-level.md).
-   **Windows monitoring** — certificate-expiry KPIs and the Disk Latency metric category are now available for Windows hosts, and the Windows agent package includes the latest agent builds.
-   **Consolidated Component Agent** — producers for components that needed separate agents, such as GemFire, AVI Load Balancer and Kubernetes, are merged into a single Component Agent.
-   **Incident Timeline** — a configurable limit on the number of events returned keeps the UI responsive during high-volume incidents.
-   **Used size percentage thresholds** — thresholds can now be configured for the used size percentage metric.
-   **End User Monitoring on low-traffic servers** — agent performance and resource-utilisation reports are supported on low-traffic servers.
-   **Security** — OpenJDK vulnerabilities in the API, Redis and LLM integration services are addressed by upgrading Java to v17.0.16.

#### Resolved Issues {#resolved-issues}

**Data collection and agents**

-   Cluster-level telemetry and metrics data was not displayed in some environments. Fixed in `heal-data-emitter` v2.1.5.
-   Old instances remained visible in the UI and could not be removed after a deployment update. Fixed in `heal-controlcenter` v2.2.5.
-   Data collection stopped intermittently every day. Fixed in `heal-signal-detector` v2.2.3.
-   Host Availability KPI collection intermittently reported a down status, with data gaps at random times. Fixed.
-   CPU usage on a HEAL application server spiked to 100% because of HEAL services. An updated Linux process resource-utilisation producer script fixes this.
-   Bulk indexing from the Data Receiver into OpenSearch failed intermittently because of the default timeout settings. `heal-data-receiver` v2.3.4 updates the timeout configuration.
-   The Component Agent failed to start because of a Control Center API error after an upgrade to Control Center v2.2.3. Fixed in `heal-controlcenter` v2.2.5.
-   Self-heal actions in the Component Agent could not be disabled separately from other agent functions. A new flag in the self-heal configuration now enables or disables the self-heal check.
-   The Data Collection Alert Module (DCAM) on locally installed servers did not work as required: application logs were not generated with HEAL v2.3.3 and OpenSearch 2.18.0. Fixed in the upgrade build.
-   Long-running count KPIs showed data but no forensic output. Fixed in the Forensic Agent v1.1.0.47.
-   rsyslog scripts required bash, which is not available on all HP-UX servers. The scripts now run with sh.
-   Frequent gRPC "transport is closing" errors in OpenTelemetry logs caused data drops when end-user connections closed early. Fixed through an HAProxy configuration change.

**Alerts and notifications**

-   SMS notifications were sent for an application outside the team's ownership. Fixed in `heal-controlcenter` v2.2.5.
-   Users without the administrator role were logged out of Control Center as soon as they selected **Services**. Fixed in `heal-controlcenter` v2.2.5.
-   Updating user details triggered an incorrect alert associated with a different account. Fixed in `heal-controlcenter` v2.2.5.
-   When the signal close window was set to 15 or 30 minutes without continuous events, L2 and L3 users received close emails without the matching open emails. Only users who received the open email now receive the close email.

**Signals, correlation and GenAI**

-   When transactions failed because of database locks during bulk uploads, signal creation was misaligned and violated events were omitted, which impeded accurate RCA. Fixed in `correlation-engine` v1.2.0.
-   GenAI reused the same problem signal ID for two different services and produced an RCA that included unrelated services with no violation events. Fixed in `correlation-engine` v1.2.0.
-   Conflicting service entries and duplicate service names in the signal index caused entry services to be misidentified, which led to missing dependency maps and incomplete signal visibility in incidents. Fixed.
-   The event graph was not shown in GenAI, and an "Invalid HTTP request received" warning was logged. Fixed in `heal-event-detector` v2.1.4.
-   Events were assigned to later signals because the signal creation time, rather than the event occurrence time, was used for correlation. Fixed in the correlation engine.
-   Lower thresholds were not set for workload data from the Normal Operating Range (NOR), so volume drops did not raise alerts. Fixed in `heal-signal-detector` v2.2.3.
-   NOR threshold bands did not change dynamically because of a missing dependency in the event detector. Fixed in `heal-event-detector` v2.1.4.

**Platform and high availability**

-   The initial Percona master-master replication setup in a disaster recovery environment failed after the start-services script was replaced, because of a misconfigured server ID. Fixed in the upgrade build.
-   Generated reports could not be downloaded from the HEAL UI when the UI service and the reporting service ran on separate servers. Fixed in the HA scripts.
-   PCS cluster creation and Virtual IP resource start-up failed because of an incorrect netmask configuration and NIC detection errors. Fixed.

#### Known Issues {#known-issues}

-   Advanced Analytics DS displays an error after the upgrade. **Workaround:** follow Start Advanced Analytics DS.
-   NOR closed thresholds do not work. **Workaround:** HEAL Support provides an updated threshold script; after it is applied, restart the Machine Learning Engine and re-baseline all applications.
-   The lightweight token is enabled by default after the upgrade. **Workaround:** follow Disable the Lightweight Token.
-   A rolling upgrade does not create the RabbitMQ cluster automatically: the RabbitMQ mnesia directory must be deleted on all RabbitMQ nodes and the services restarted after the upgrade, which causes data loss for dependent modules. **Workaround:** follow the RabbitMQ steps in [Post-Upgrade Steps — Standalone (to v2.3.4)](platform-installation-post-install-standalone.md).
-   Services added in HEAL v2.3.2 (HEAL UI, API service, correlation engine, event graph generator, MinIO, MLflow and LLM integration) are not available in the HealHealth account after the upgrade. No workaround.
-   The instance creation script fails with unknown service ID errors, because modules added in HEAL v2.3.2 have no service entries in the database. No workaround yet.
-   The KPI timeout setting is missing from the agent configuration that Control Center provides. No workaround yet; a Control Center fix is required.
-   HEAL Health modules, such as the Supervisor Controller, end up with three component instances because the old instance definition remains alongside the new primary and secondary definitions. No workaround yet.
-   Response Time percentile data is not visible in the HEAL UI when you view traces. No workaround yet.
-   For HA upgrades, the Primary and Secondary Docker service names must be set in the installer configuration before upgrading, so that HA works correctly. See [HA Upgrade Prerequisites](platform-installation-ha-upgrade-prerequisites.md).

To upgrade, follow the HEAL v2.3.4 upgrade procedure in Install &amp; Upgrade, starting with [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md).
