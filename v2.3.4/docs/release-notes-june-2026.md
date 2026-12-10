---
title: "June 2026 Release Notes"
description: "HEAL module releases for June 2026."
reading_time: 3
updated: "Oct 1, 2026"
updated_iso: "2026-10-01T14:32:51.472Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "e6bae840-0aa3-4db6-80ad-def2b960169e"
---

HEAL delivered four module releases in June 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### Enable/Disable KPIs Notification {#enable-disable-kpis-notification}

Alert emails previously offered limited context about which KPI breached and why, and notifications could not be tuned per KPI. This multi-module release adds the ability to enable or disable notifications for selected KPIs and enriches email alerts with detailed KPI descriptions, so recipients can immediately understand the breach context. It also corrects a defect where Signal IDs appeared empty for some anomalies, restoring reliable signal traceability.

| Attribute | Details |
| --- | --- |
| Released | 26 June 2026 |
| Module(s) | `heal-event-detector` v2.1.6, `heal-notification-processor` v2.1.6, `heal-redis-service` v2.1.7, `heal-signal-detector` v2.2.5 |
| OS | RHEL |
| Supported HEAL version | HEAL 2.3.4\_Upgrade (this build is supported on top of HEAL 2.3.4\_Upgrade) |
| Known issues | None reported |

#### What's New {#what-s-new}

-   Notifications can now be enabled or disabled for selected KPIs, letting teams suppress alerts for KPIs they do not need to act on.
-   Email alert notifications now include detailed descriptions of breached KPIs, populated through a dedicated placeholder in the email templates, improving alert clarity.

#### Resolved Issues {#resolved-issues}

-   Signal IDs appeared empty for multiple anomaly IDs, making it difficult to identify and trace the associated signals. Signal IDs are now correctly populated and displayed for all associated anomalies.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### Component Agent v2.1.11 {#component-agent-v2-1-11}

Dashboards were not displaying data for AVI Load Balancer components because of a data collection issue in the agent. This release updates the HTTP JSON producer libraries used for AVI Load Balancer collection and validates the corrected data flow, restoring AVI Load Balancer metrics on dashboards.

| Attribute | Details |
| --- | --- |
| Released | 8 June 2026 |
| Module(s) | **Component Agent** v2.1.11 |
| OS | RHEL, CentOS, Solaris, AIX, HP-UX |
| Supported HEAL version | HEAL 2.3.2\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-2}

-   AVI Load Balancer data was not displayed on dashboards due to a data collection issue. The HTTP JSON producer library files were updated and data collection was validated, so AVI Load Balancer data now appears as expected.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Data Emitter v2.1.7 {#heal-data-emitter-v2-1-7}

Transaction volume drop alerts were not triggered when transaction volume fell to zero, because zero-volume data was treated as missing data rather than a genuine drop. This release corrects the alert evaluation so that zero-volume transaction data is processed and alerts are raised as expected. Transaction volume alerting also requires the **Data Collection Alert Module** (DCAM) to be installed and enabled alongside the updated emitter.

| Attribute | Details |
| --- | --- |
| Released | 8 June 2026 |
| Module(s) | `heal-data-emitter` v2.1.7 |
| Supported HEAL version | HEAL 2.3.2\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-3}

-   Alerts were not triggered on a complete transaction volume drop because zero-volume data points were interpreted as missing data. The evaluation logic now processes zero-volume data, so a drop to zero correctly triggers a transaction volume alert.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### JIM Agent v1.3.1 {#jim-agent-v1-3-1}

This release focuses on making Java application instrumentation more robust. It improves JVM stability and delivers more reliable telemetry collection without impacting application performance, alongside broader instrumentation coverage and platform compatibility updates. Note that the **JIM Agent** exports trace data in OTLP format only — the Jaeger format is not supported — so the OTLP receiver must be enabled on the HEAL-side OpenTelemetry Collector.

| Attribute | Details |
| --- | --- |
| Released | 8 June 2026 |
| Module(s) | **JIM Agent** v1.3.1 |
| OS | Windows and Unix |
| Supported HEAL version | HEAL 2.3.2\_Upgrade and above |
| Known issues | None reported |

#### Enhancements {#enhancements}

-   Performance, scalability, and reliability improvements for the agent runtime.
-   Improved tracing, metrics, and export processing.
-   Expanded instrumentation and observability coverage.
-   Agent configuration and platform compatibility enhancements.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).
