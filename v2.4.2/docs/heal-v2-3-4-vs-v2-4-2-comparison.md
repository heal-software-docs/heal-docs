---
title: "Comparing HEAL v2.3.4 and v2.4.2: Why Upgrade"
description: "What changes from HEAL v2.3.4 to v2.4.2, and what to plan"
reading_time: 8
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T12:58:26.770Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0007e2ca-e859-4ba8-9601-7eeffb58c412"
---

HEAL v2.4.2 was released in December 2026. It is installed on top of HEAL v2.3.4 with the latest hotfix builds. It includes the multi-level thresholds and fixes of HEAL v2.4.1 (released on 13 October 2026) and the HEAL v2.3.4 module releases made up to its release. This page compares the versions feature by feature: what v2.4.2 adds to v2.4.1, what v2.4.1 added to v2.3.4, and what that means for you. If you upgrade from v2.3.4 to v2.4.2, you get both sets of changes. For the full release details, see [December 2026 Release Notes](release-notes-december-2026.md).

## Version comparison: HEAL v2.4.1 → v2.4.2 {#version-comparison-heal-v2-4-1-v2-4-2}

| Feature | HEAL v2.4.1 | HEAL v2.4.2 (Enhancements / Fixes) | Description |
| --- | --- | --- | --- |
| TLS | TLS 1.2 | TLS 1.3 | The HEAL services move from TLS 1.2 to TLS 1.3. The migration is a mandatory step of the upgrade, run after Post Installation; see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md). |
| Security | SSL-only MySQL connections and further VAPT fixes | Further VAPT and vulnerability-scan fixes | HEAL components include fixes for findings from security assessments (VAPT) and vulnerability scans. HEAL modules that run on Java 17 start with the JVM option `-XX:-UseBASE64Intrinsics`, which mitigates CVE-2026-114938 (Java4Shell), and the Motadata connector no longer accepts HTTP TRACE and TRACK requests. |
| External Dashboards | Not available | External Dashboard menu in the HEAL UI | Opens consoles that your administrator adds, such as Control Center, Keycloak or a Grafana dashboard, inside HEAL or in a new browser tab. See [Opening External Dashboards](opening-external-dashboards.md) and [Configure External Dashboards](configure-external-dashboards.md). |
| ITSM Anomaly Life Cycle | Not available | ITSM events in BMC that follow the anomaly life cycle | HEAL can send the anomalies of selected KPIs to BMC as ITSM events: it creates the event when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes. Only the KPIs that you map get events; none are mapped by default. See [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md). |
| ManageEngine (UTP) | ManageEngine integration of the Unified Ticketing Plugin | Updated ManageEngine integration | The ManageEngine integration of the Unified Ticketing Plugin (UTP) is updated; see [ManageEngine Integration (UTP)](utp-integration-manageengine.md). |
| Forensics, Reports &amp; Notifications | Known issues with forensic data, the Uptime KPI in reports and post-upgrade notifications | Forensic, report and notification fixes | Forensic data no longer arrives late or shows as NA when the forensic action runs shortly before the anomaly time. The Uptime KPI is no longer offered for the Capacity Utilization Summary Trend report. After an upgrade from v2.3.4, Post Installation adds the `notification_flag` column, so escalation emails are sent for existing thresholds, and sets the Notification Processor’s ackMode Consul keys to MANUAL. |
| Platform Components | Zulu 8.94.0.17, Docker 29.6.0, Nomad 2.0.3, Consul 2.0.1, RAN 0.1.6 | Zulu 8.98.0.107, Docker 29.9.2, Nomad 2.1.1, Consul 2.1.0, Caddy 2.11.4 (new); RAN removed | Caddy, an open-source web server, is new. RAN is no longer part of HEAL; the upgrade does not remove an existing RAN installation, so uninstall RAN manually. The other platform components keep their v2.4.1 versions; see Platform component versions below. |
| HEAL Modules | v2.4.1 module builds | New builds of the HEAL modules | Most HEAL modules move up one patch version, for example Signal Detector 2.3.1 and Data Receiver 2.4.1, and MLFlow moves to 1.0.4. The ML Workbench module is listed as mle-wb (2.0.1). See HEAL module versions below. |

## Version comparison: HEAL v2.3.4 → v2.4.1 {#version-comparison-heal-v2-3-4-v2-4-1}

HEAL v2.4.2 includes every change in this table.

| Feature | HEAL v2.3.4 | HEAL v2.4.1 (Enhancements / Fixes) | Description |
| --- | --- | --- | --- |
| Threshold Levels | One threshold per KPI, marked default or severe | Up to three levels per KPI: Low, Warning and Critical | Each level has its own operation, values, persistence and suppression, so teams can be warned at Low or Warning before a KPI reaches Critical. Existing thresholds migrate automatically: default to Low and severe to Critical. |
| Anomaly Lifecycle | A new anomaly for every completed suppression window | One anomaly per continuous breach, updated until it closes | A long breach no longer produces a series of anomalies; the anomaly records later events and the reason it closed. Anomaly counts on dashboards and reports can fall substantially, while detection sensitivity is unchanged. |
| Anomaly Closure | Fixed 15-minute closing setting | Occurrence-based closing window and maximum open duration | The closing window (1 to 1440 occurrences) sets how many consecutive normal readings close an anomaly, and an anomaly that stays open longer than the maximum open duration (six hours by default) is closed automatically. |
| Data Collection Gaps | Not handled | Max Data Breaks | Tolerates a set number of consecutive missing readings (1 to 1440); the anomaly closes on the next missing reading after that, so gaps in data collection are handled predictably. |
| Persistence &amp; Suppression | Not separated by collection interval | Separate settings for slow and fast KPIs, and for each severity level | KPIs collected every hour or less often have their own persistence and suppression, separate from faster KPIs, and each severity level has its own pair, so alerting matches how often each KPI is collected. |
| Signal Severity | Severe or Default | Low, Warning or Critical, following the latest violating event | Severity can go down as well as up while a signal is open, so it shows the current state of the problem. ML-detected (MLE) anomalies map their score to the same three severities, with score bands tunable per application. |
| Notification Preferences | Two severities: Severe and Default | Three severities: Low, Warning and Critical | Severity subscriptions, escalations and delivery channels work with the three levels, so each severity can reach the people who need it. |
| Availability KPIs | Configured with threshold values | One selected severity per metric | Only availability metrics with the Severity checkbox ticked raise violations; the others are collected only, so alerts come only from the metrics you choose. |
| Group KPI Thresholds | Not available per attribute | Threshold levels for each attribute | Each attribute of a group KPI (for example, a mount point) can have its own threshold levels, so attributes can be monitored selectively. |
| Threshold Configuration | Classic Control Center setup screens | Control Center in the New HEAL UI | Thresholds and anomaly settings are configured in one place, Monitoring &gt; Thresholds, with an Anomaly Settings tab for occurrence counts and closure. Transaction thresholds use the same screen and controls as component KPIs. |
| GenAI RCA | Signal isolation for more accurate RCAs | Instance-aware RCA with context from Early Warning signals | RCA receives instance details to identify the specific instance, carries context over from Early Warning to Problem signals and shows KPI category names instead of identifiers. An API can generate RCA for older or closed signals, and a setting chooses whether all queued LLM requests for an incident are processed, or only the latest. |
| Events &amp; Signals | Known issues with duplicate and invalid events | Event and signal fixes | The same event is no longer added to multiple signals, invalid events caused by persistence and suppression settings are fixed, signals are upgraded correctly when workload events are added to Early Warning signals, and the signal page description reflects the current event. |
| Email Alerts | Known issues with duplicate and incomplete alerts | Alert delivery fixes | Duplicate email alerts on ML signals and blank event details in real-time alerts are fixed, email alerts are sent for open signals, severe-anomaly email alerts follow the escalation settings, and anomaly events reach the ITSM tool after email template changes. |
| KPI Data Collection | Intermittent data breaks | Data collection fixes | KPI data breaks, including those caused by an incorrect Agent.json file, are fixed; the Data Receiver no longer fails on KPIs that report errors; data no longer appears in the UI after agents are stopped; and CPU utilization alert events are raised when the threshold is breached. |
| Security | Security updates released as hotfixes | SSL-only MySQL connections and further VAPT fixes | MySQL connections are configured for SSL only, findings from vulnerability assessments (including two NGINX vulnerabilities) are addressed, and the security updates released for v2.3.4 are included. |
| Platform Components | Keycloak 26.0.6.2, OpenSearch 2.18.0, Percona 8.0.42, Redis 7.4.2, RabbitMQ 4.0.2 | Keycloak 26.5.3, OpenSearch 2.19.4, Percona 8.4.8, Redis 8.8.0, RabbitMQ 4.3.2 | Newer versions of the bundled platform components, including HAProxy 3.3.10, Grafana 12.3.2, Jaeger 2.18 and Trino 480. See *Platform component versions* below. |
| New Modules | — | HEAL Data Aggregator 1.1.0, ML Workbench 2.0.0 and nginx 1.31 | The Data Aggregator processes OpenTelemetry (OTLP) span data from RabbitMQ Streams to derive transaction-level and agent-level insights. |
| Hotfix Coverage | Module releases deployed one by one | v2.3.4 module releases included | v2.4.1 is installed on top of v2.3.4 with the latest hotfix builds and includes the v2.3.4 module releases made up to its release, so one upgrade brings them all together. |

For details of the new threshold model, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

## Platform component versions {#platform-component-versions}

| Component | HEAL v2.3.4 | HEAL v2.4.1 | HEAL v2.4.2 |
| --- | --- | --- | --- |
| Keycloak | 26.0.6.2 | 26.5.3 | 26.5.3 |
| OpenSearch | 2.18.0 | 2.19.4 | 2.19.4 |
| Percona | 8.0.42 | 8.4.8 | 8.4.8 |
| Redis | 7.4.2 | 8.8.0 | 8.8.0 |
| RabbitMQ | 4.0.2 | 4.3.2 | 4.3.2 |
| HAProxy | 2.8.5 | 3.3.10 | 3.3.10 |
| Grafana | 11.3.8 | 12.3.2 | 12.3.2 |
| Jaeger Query | 1.63.0 | 2.18 | 2.18 |
| Trino | 468 | 480 | 480 |
| HEAL OpenTelemetry Collector | 1.2.0 | 1.3.1 | 1.3.1 |
| nginx | — | 1.31 (new) | 1.31 |

> **Note:** Some of these updates were also released for v2.3.4 separately — Keycloak 26.5.3 and Grafana 12.3.2 as security releases in August and September 2026, and Percona 8.4.8 as an optional upgrade. v2.4.1 and v2.4.2 include them all.

HEAL v2.4.2 also changes these components:

| Component | HEAL v2.4.1 | HEAL v2.4.2 |
| --- | --- | --- |
| Zulu (JRE/JDK) | 8.94.0.17 | 8.98.0.107 |
| Docker | 29.6.0 | 29.9.2 |
| Nomad | 2.0.3 | 2.1.1 |
| Consul | 2.0.1 | 2.1.0 |
| Caddy | — | 2.11.4 (new) |
| RAN | 0.1.6 | Removed |

## HEAL module versions {#heal-module-versions}

| Module | HEAL v2.3.4 | HEAL v2.4.1 | HEAL v2.4.2 |
| --- | --- | --- | --- |
| A1 Event Handler | 2.1.1 | 2.2.0 | 2.2.1 |
| Action Detector | 2.1.1 | 2.2.0 | 2.2.1 |
| Advance Analytics DS | 1.4.0 | 1.5.0 | 1.5.1 |
| Computed Service | 2.1.1 | 2.2.0 | 2.2.1 |
| Correlation Engine | 1.2.0 | 1.3.0 | 1.3.1 |
| Data Aggregator | — | 1.1.0 (new) | 1.1.1 |
| Data Emitter | 2.1.5 | 2.2.0 | 2.2.1 |
| Data Receiver | 2.3.4 | 2.4.0 | 2.4.1 |
| Event Detector | 2.1.4 | 2.2.0 | 2.2.1 |
| Event Graph Generator | 1.2.0 | 1.3.0 | 1.3.0 |
| HEAL API Service | 1.0.6 | 1.1.0 | 1.1.1 |
| HEAL Control Center | 2.2.5 | 2.3.0 | 2.3.1 |
| HEAL LLM Integration Service | 1.0.2 | 1.1.0 | 1.1.1 |
| HEAL UI Service | 2.1.4 | 2.2.0 | 2.2.1 |
| Job Executor | 1.3.3 | 1.4.0 | 1.4.1 |
| ML Workbench (MLWB) | 5.2.2 | 2.0.0 (new build line) | 2.0.1 (mle-wb) |
| MLFlow | 1.0.2 | 1.0.2 | 1.0.4 |
| Notification Processor | 2.1.4 | 2.2.0 | 2.2.1 |
| Redis Microservice | 2.1.4 | 2.2.0 | 2.2.1 |
| Reporting Service | 2.2.1 | 2.3.0 | 2.3.1 |
| Scheduler Service | 1.2.1 | 1.3.0 | 1.3.1 |
| Signal Detector | 2.2.3 | 2.3.0 | 2.3.1 |
| Supervisor Controller | 2.1.3 | 2.2.0 | 2.2.1 |
| UI 2.X | 1.0.3 | 1.1.0 | 1.1.1 |

MinIO (1.0.0) and the Incident Management Broker (1.3.2) are unchanged. In v2.4.2, the Forensic Plugin and the Notification Plugin move from 2.2.0 to 2.2.1, and the Unified Ticketing Plugin from 2.3.0 to 2.3.1.

To upgrade, follow [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md), including the mandatory migration to TLS 1.3. For the known issues in this release, see [December 2026 Release Notes](release-notes-december-2026.md).
