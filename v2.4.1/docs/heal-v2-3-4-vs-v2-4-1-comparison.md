---
title: "Comparing HEAL v2.3.4 and v2.4.1: Why Upgrade"
description: "What changes from HEAL v2.3.4 to v2.4.1 — multi-level thresholds, the new anomaly lifecycle, newer platform components and bundled fixes — and what to plan before you upgrade."
reading_time: 6
updated: "Nov 26, 2026"
updated_iso: "2026-11-26T07:43:17.624Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1c1ae053-7a9c-4e7c-aa5a-2aca95db9847"
---

HEAL v2.4.1 was released on 13 October 2026. It is installed on top of HEAL v2.3.4 with the latest hotfix builds, so it already includes the HEAL v2.3.4 module releases made up to that date. This page compares the two versions feature by feature: what v2.3.4 offers, what v2.4.1 adds or fixes, and what that means for you. For the full release details, see [October 2026 Release Notes](release-notes-october-2026.md).

## Version comparison: HEAL v2.3.4 → v2.4.1 {#version-comparison-heal-v2-3-4-rarr-v2-4-1}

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

| Component | HEAL v2.3.4 | HEAL v2.4.1 |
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
| nginx | — | 1.31 (new) |

> **Note:** Some of these updates were also released for v2.3.4 separately — Keycloak 26.5.3 and Grafana 12.3.2 as security releases in August and September 2026, and Percona 8.4.8 as an optional upgrade. v2.4.1 includes them all.

## HEAL module versions {#heal-module-versions}

| Module | HEAL v2.3.4 | HEAL v2.4.1 |
| --- | --- | --- |
| A1 Event Handler | 2.1.1 | 2.2.0 |
| Action Detector | 2.1.1 | 2.2.0 |
| Advance Analytics DS | 1.4.0 | 1.5.0 |
| Computed Service | 2.1.1 | 2.2.0 |
| Correlation Engine | 1.2.0 | 1.3.0 |
| Data Aggregator | — | 1.1.0 (new) |
| Data Emitter | 2.1.5 | 2.2.0 |
| Data Receiver | 2.3.4 | 2.4.0 |
| Event Detector | 2.1.4 | 2.2.0 |
| Event Graph Generator | 1.2.0 | 1.3.0 |
| HEAL API Service | 1.0.6 | 1.1.0 |
| HEAL Control Center | 2.2.5 | 2.3.0 |
| HEAL LLM Integration Service | 1.0.2 | 1.1.0 |
| HEAL UI Service | 2.1.4 | 2.2.0 |
| Job Executor | 1.3.3 | 1.4.0 |
| ML Workbench (MLWB) | 5.2.2 | 2.0.0 (new build line) |
| Notification Processor | 2.1.4 | 2.2.0 |
| Redis Microservice | 2.1.4 | 2.2.0 |
| Reporting Service | 2.2.1 | 2.3.0 |
| Scheduler Service | 1.2.1 | 1.3.0 |
| Signal Detector | 2.2.3 | 2.3.0 |
| Supervisor Controller | 2.1.3 | 2.2.0 |
| UI 2.X | 1.0.3 | 1.1.0 |

MLFlow (1.0.2), MinIO (1.0.0) and the Incident Management Broker (1.3.2) are unchanged.

## Before you upgrade {#before-you-upgrade}

-   Start from HEAL v2.3.4 with the latest hotfix builds. Before you schedule the upgrade, confirm the approved v2.3.4 baseline and the mandatory hotfix bundle with HEAL Release Engineering.
-   Upgrade all HEAL modules together; a partial module upgrade is not supported.
-   Existing thresholds migrate automatically: default thresholds become Low and severe thresholds become Critical. Nothing migrates to Warning, so configure Warning where you want it.
-   After the upgrade, review the severity levels (the account first, then each application and service), the closing window and max data breaks, and the notification preferences before you rely on live alerting. See [Review threshold settings after you upgrade to v2.4.1](mltg-review-after-upgrade.md).
-   Threshold and anomaly settings move to the Control Center in the New HEAL UI. To find where a task now lives, see [Find a task during the HEAL UI transition](new-ui-what-lives-where.md).
-   Threshold bands are not drawn on charts in this release. Violations are still evaluated against all configured levels.

To upgrade, follow [Upgrade from HEAL v2.3.4 to HEAL v2.4.1](upg241-upgrade-from-heal-v2-3-4-to-heal-v2-4-1.md). For the known issues in this release, see [October 2026 Release Notes](release-notes-october-2026.md).
