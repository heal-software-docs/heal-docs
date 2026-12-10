---
title: "February 2026 Release Notes"
description: "HEAL module releases for February 2026."
reading_time: 2
updated: "Nov 23, 2026"
updated_iso: "2026-11-23T10:28:59.399Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "73e49b13-7a89-4f83-933e-c7056b3c725b"
---

HEAL delivered three module releases in February 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### HEAL Data Aggregator v1.0.3 {#heal-data-aggregator-v1-0-3}

This release introduces the HEAL Data Aggregator, a new component that consumes OpenTelemetry (OTLP) span data from RabbitMQ Streams and turns it into transaction-level and agent-level insights. It aggregates the data in near real time, detects performance violations, and stores the processed data for downstream analysis and visualisation.

| Attribute | Details |
| --- | --- |
| Released | 18 February 2026 |
| Module(s) | `heal-data-aggregator` v1.0.3 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new}

-   New Data Aggregator component: near real-time aggregation of OTLP span data from RabbitMQ Streams into transaction-level and agent-level insights, with performance-violation detection.

To deploy this release, follow the [Data Aggregator Guide](data-aggregator-guide-introduction.md).

### Automated Report Generation {#automated-report-generation}

Reports could be generated from the HEAL UI and sent by email only after manual execution. This release adds the database changes for a scheduler-based mechanism that generates reports automatically.

| Attribute | Details |
| --- | --- |
| Released | 18 February 2026 |
| Module(s) | Database changes; requires `heal-controlcenter` v2.2.8, `heal-job-executor` v1.3.5, `heal-ui-service` v2.1.5 and `heal-scheduler-service` v1.2.2 to be running |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   Scheduler-based automated report generation, so reports no longer need to be run manually before they are emailed.

To enable automated report scheduling, follow Automated Report Generation.

### Email Alerts for Maintenance Windows {#email-alerts-for-maintenance-windows}

Teams were not notified when a maintenance window was created or deleted for their application. This multi-module release sends email notifications for these maintenance window actions to the teams linked with the application.

| Attribute | Details |
| --- | --- |
| Released | 13 February 2026 |
| Module(s) | `heal-job-executor` v1.3.5, `heal-notification-processor` v2.1.5, `heal-controlcenter` v2.2.8 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   Email notifications when a maintenance window is created or deleted, sent to the teams linked with the application. To set a maintenance window, see [Setting an Ad hoc Maintenance Window](setting-an-ad-hoc-maintenance-window.md).

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).
