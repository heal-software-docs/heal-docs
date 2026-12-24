---
title: "Comparing HEAL v2.3.4 and v2.4.2: Why Upgrade"
description: "What changes from HEAL v2.3.4 to v2.4.2, and what to plan"
reading_time: 8
updated: "Dec 24, 2026"
updated_iso: "2026-12-24T06:50:43.674Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0007e2ca-e859-4ba8-9601-7eeffb58c412"
---

HEAL v2.4.2, released in December 2026, is a security release. **We recommend that all customers upgrade to it as soon as possible.** You upgrade directly from HEAL v2.3.4 to v2.4.2. This page shows why to upgrade, what changes and what to plan.

## Why upgrade now {#why-upgrade-now}

-   **Security fixes.** HEAL v2.4.2 fixes findings from security assessments (VAPT) and vulnerability scans. For the list, see [Security Fixes (VAPT)](release-notes-december-2026.md#security-fixes-vapt) in the December 2026 Release Notes.
-   **End-of-life components replaced.** Some components of HEAL v2.3.4 no longer get regular security fixes. HEAL v2.4.2 upgrades all platform components.
-   **Stronger encryption.** The HEAL services move from TLS 1.2 to TLS 1.3.
-   **Earlier warnings, fewer repeated anomalies.** Three threshold levels (Low, Warning and Critical) warn you before a problem becomes critical. A KPI that stays over its threshold creates one anomaly instead of a series.
-   **Better fit with your tools.** Open consoles and dashboards, such as Grafana, inside HEAL, and send anomalies to BMC as ITSM events that open, update and close with the anomaly.
-   **One upgrade instead of many.** HEAL v2.4.2 includes the module releases made for v2.3.4 up to its release. It also fixes duplicate events, missing email alerts and breaks in the KPI data.

## End-of-life components {#end-of-life-components}

Some third-party components in HEAL v2.3.4 have reached end of life. They no longer get regular security fixes, so new vulnerabilities in them can stay open, and security scans can report them as findings. HEAL v2.4.2 replaces these versions, and upgrades all the other platform components too.

| Component | HEAL v2.3.4 | Status of this version | HEAL v2.4.2 |
| --- | --- | --- | --- |
| Percona | 8.0.42 | End of life since June 2026 (MySQL 8.0, on which it is based: April 2026) | 8.4.8 |
| RabbitMQ | 4.0.2 | Community support ended in April 2025, commercial support in September 2026 | 4.3.2 |
| Grafana | 11.3.8 | Support ended in July 2025 | 12.3.2 |
| Jaeger Query | 1.63.0 | Jaeger v1: end of life since December 2025 | 2.18 |
| Docker (on RHEL 7.x) | 27.3.1 | No longer maintained by the Docker (Moby) project | 29.9.2 |

## What changes from v2.3.4 to v2.4.2 {#what-changes-from-v2-3-4-to-v2-4-2}

| Feature | HEAL v2.3.4 | HEAL v2.4.2 | What it means for you |
| --- | --- | --- | --- |
| Security | Security updates released one by one, as hotfixes | Fixes for findings from security assessments (VAPT) and vulnerability scans | Includes the security updates released for v2.3.4 and adds more fixes, for example for two NGINX vulnerabilities, missing HSTS headers and database connections without SSL. See [Security Fixes (VAPT)](release-notes-december-2026.md#security-fixes-vapt). |
| TLS | TLS 1.2 | TLS 1.3 | The HEAL services move to TLS 1.3, the latest version of the protocol. The migration is a mandatory step of the upgrade, run after Post Installation; see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md). |
| Threshold Levels | One threshold per KPI, marked default or severe | Up to three levels per KPI: Low, Warning and Critical | Each level has its own operation, values, persistence and suppression, so your teams can be warned at Low or Warning before a KPI reaches Critical. Existing thresholds migrate automatically: default to Low and severe to Critical. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md). |
| Anomaly Lifecycle | A new anomaly for every completed suppression window | One anomaly for as long as the KPI violates its threshold, updated until it closes | A long violation no longer produces a series of anomalies; the anomaly records later events and the reason it closed. Anomaly counts on dashboards and reports can fall substantially, while detection sensitivity is unchanged. |
| Anomaly Closure | Fixed 15-minute closing setting | Occurrence-based closing window and maximum open duration | The closing window (1 to 1440 occurrences) sets how many consecutive normal readings close an anomaly, and an anomaly that stays open longer than the maximum open duration (six hours by default) is closed automatically. |
| Data Collection Gaps | Not handled | Max Data Breaks | Tolerates a set number of consecutive missing readings (1 to 1440); the anomaly closes on the next missing reading after that, so gaps in data collection are handled predictably. |
| Persistence &amp; Suppression | Not separated by collection interval | Separate settings for slow and fast KPIs, and for each severity level | KPIs collected every hour or less often have their own persistence and suppression, separate from faster KPIs, and each severity level has its own pair, so alerting matches how often each KPI is collected. |
| Signal Severity | Severe or Default | Low, Warning or Critical, following the latest violating event | Severity can go down as well as up while a signal is open, so it shows the current state of the problem. ML-detected (MLE) anomalies map their score to the same three severities, with score bands tunable per application. |
| Notification Preferences | Two severities: Severe and Default | Three severities: Low, Warning and Critical | Severity subscriptions, escalations and delivery channels work with the three levels, so each severity can reach the people who need it. |
| Availability KPIs | Configured with threshold values | One selected severity per metric | Only availability metrics with the Severity checkbox ticked raise violations; the others are collected only, so alerts come only from the metrics you choose. |
| Group KPI Thresholds | Not available per attribute | Threshold levels for each attribute | Each attribute of a group KPI (for example, a mount point) can have its own threshold levels, so attributes can be monitored selectively. |
| Threshold Configuration | Classic Control Center setup screens | Control Center in the New HEAL UI | Thresholds and anomaly settings are configured in one place, Monitoring &gt; Thresholds, with an Anomaly Settings tab for occurrence counts and closure. Transaction thresholds use the same screen and controls as component KPIs. |
| GenAI RCA | Signal isolation for more accurate RCAs | Instance-aware RCA with context from Early Warning signals | RCA receives instance details to identify the specific instance, carries context over from Early Warning to Problem signals and shows KPI category names instead of identifiers. An API can generate RCA for older or closed signals, and a setting chooses whether all queued LLM requests for an incident are processed, or only the latest. |
| External Dashboards | Not available | External Dashboard menu in the HEAL UI | Opens consoles that your administrator adds, such as Control Center, Keycloak or a Grafana dashboard, inside HEAL or in a new browser tab. See [Opening External Dashboards](opening-external-dashboards.md) and [Configure External Dashboards](configure-external-dashboards.md). |
| ITSM Anomaly Life Cycle | Not available | ITSM events in BMC that follow the anomaly life cycle | HEAL can send the anomalies of selected KPIs to BMC as ITSM events: it creates the event when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes. Only the KPIs that you map get events; none are mapped by default. See [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md). |
| ManageEngine (UTP) | ManageEngine integration of the Unified Ticketing Plugin | Updated ManageEngine integration | The ManageEngine integration of the Unified Ticketing Plugin (UTP) is updated; see [ManageEngine Integration (UTP)](utp-integration-manageengine.md). |
| Events &amp; Signals | Known issues with duplicate and invalid events | Event and signal fixes | The same event is no longer added to multiple signals, invalid events caused by persistence and suppression settings are fixed, signals are upgraded correctly when workload events are added to Early Warning signals, and the signal page description reflects the current event. |
| Email Alerts | Known issues with duplicate and incomplete alerts | Alert delivery fixes | Duplicate email alerts on ML signals and blank event details in real-time alerts are fixed, email alerts are sent for open signals, severe-anomaly email alerts follow the escalation settings, and anomaly events reach the ITSM tool after email template changes. |
| KPI Data Collection | Intermittent data breaks | Data collection fixes | KPI data breaks, including those caused by an incorrect Agent.json file, are fixed; the Data Receiver no longer fails on KPIs that report errors; data no longer appears in the UI after agents are stopped; and CPU utilization alert events are raised when the threshold is violated. |
| Reports | Uptime KPI offered for the Capacity Utilization Summary Trend report | Uptime KPI no longer offered for this report | Average, minimum, maximum and percentile values are not meaningful for uptime. |
| New Modules | — | HEAL Data Aggregator 1.1.1, nginx 1.31 and Caddy 2.11.4 | The Data Aggregator processes OpenTelemetry (OTLP) span data from RabbitMQ Streams to derive transaction-level and agent-level insights. |
| Hotfix Coverage | Module releases deployed one by one | v2.3.4 module releases included | HEAL v2.4.2 is installed on top of v2.3.4 with the latest hotfix builds and includes the v2.3.4 module releases made up to its release, so one upgrade brings them all together. |

## Plan the upgrade {#plan-the-upgrade}

-   **Start from HEAL v2.3.4** with the latest hotfix builds. If you run an earlier version, contact HEAL Support first.
-   **Schedule downtime.** All HEAL modules are upgraded together; a rolling upgrade is not supported.
-   **Take the backups first.** Rollback is not supported, so the OS snapshot and the backups are your recovery point; see [Prerequisites](upg241-prerequisites.md).
-   **Include the move to TLS 1.3.** It is a mandatory step after Post Installation; see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md).
-   **Read the known issues** in [December 2026 Release Notes](release-notes-december-2026.md).

To start, follow [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md). For help with the planning, contact HEAL Support at [productsupport@healsoftware.ai](mailto:productsupport@healsoftware.ai).

## Platform component versions {#platform-component-versions}

| Component | HEAL v2.3.4 | HEAL v2.4.2 |
| --- | --- | --- |
| Keycloak | 26.0.6.2 | 26.5.3 |
| OpenSearch | 2.18.0 | 2.19.4 |
| Percona | 8.0.42 | 8.4.8 |
| Redis | 7.4.2 | 8.8.0 |
| RabbitMQ | 4.0.2 | 4.3.2 |
| HAProxy | 2.8.5 | 3.3.10 |
| Grafana | 11.3.8 | 12.3.2 |
| Jaeger Query | 1.63.0 | 2.18 |
| Trino | 468 | 480 |
| HEAL OpenTelemetry Collector | 1.2.0 | 1.3.1 |
| Zulu (JRE/JDK) | 8.88.0.19 | 8.98.0.107 |
| Docker | 27.3.1 | 29.9.2 |
| Nomad | 1.10.3 | 2.1.1 |
| Consul | 1.21.3 | 2.1.0 |
| nginx | — | 1.31 (new) |
| Caddy | — | 2.11.4 (new) |
| RAN | 0.1.5 | Removed |

RAN is no longer part of HEAL. The upgrade does not remove an existing RAN installation, so uninstall RAN manually.

> **Note:** Some of these updates were also released for v2.3.4 separately: Keycloak 26.5.3 and Grafana 12.3.2 as security releases in August and September 2026, and Percona 8.4.8 as an optional upgrade. HEAL v2.4.2 includes them all.

## HEAL module versions {#heal-module-versions}

| Module | HEAL v2.3.4 | HEAL v2.4.2 |
| --- | --- | --- |
| A1 Event Handler | 2.1.1 | 2.2.1 |
| Action Detector | 2.1.1 | 2.2.1 |
| Advance Analytics DS | 1.4.0 | 1.5.1 |
| Computed Service | 2.1.1 | 2.2.1 |
| Correlation Engine | 1.2.0 | 1.3.1 |
| Data Aggregator | — | 1.1.1 (new) |
| Data Emitter | 2.1.5 | 2.2.1 |
| Data Receiver | 2.3.4 | 2.4.1 |
| Event Detector | 2.1.4 | 2.2.1 |
| Event Graph Generator | 1.2.0 | 1.3.0 |
| Forensic Plugin | 1.1.1 | 2.2.1 |
| HEAL API Service | 1.0.6 | 1.1.1 |
| HEAL Control Center | 2.2.5 | 2.3.1 |
| HEAL LLM Integration Service | 1.0.2 | 1.1.1 |
| HEAL UI Service | 2.1.4 | 2.2.1 |
| Job Executor | 1.3.3 | 1.4.1 |
| ML Workbench (MLWB) | 5.2.2 | 2.0.1 (mle-wb, new build line) |
| MLFlow | 1.0.2 | 1.0.4 |
| Notification Plugin | 2.1.1 | 2.2.1 |
| Notification Processor | 2.1.4 | 2.2.1 |
| Redis Microservice | 2.1.4 | 2.2.1 |
| Reporting Service | 2.2.1 | 2.3.1 |
| Scheduler Service | 1.2.1 | 1.3.1 |
| Signal Detector | 2.2.3 | 2.3.1 |
| Supervisor Controller | 2.1.3 | 2.2.1 |
| UI 2.X | 1.0.3 | 1.1.1 |
| Unified Ticketing Plugin | 2.2.3 | 2.3.1 |

MinIO (1.0.0) and the Incident Management Broker (1.3.2) are unchanged.
