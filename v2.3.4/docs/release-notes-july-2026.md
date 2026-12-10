---
title: "July 2026 Release Notes"
description: "HEAL module releases for July 2026."
reading_time: 4
updated: "Oct 1, 2026"
updated_iso: "2026-10-01T14:32:51.454Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "6b3dbc12-da74-4407-bf1c-482c6c089684"
---

HEAL delivered five module releases in July 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### KeyDB Component Monitoring (Out-of-the-Box) {#keydb-component-monitoring-out-of-the-box}

HEAL now supports **KeyDB** as an out-of-the-box monitored component in both **SSL** and **NON\_SSL** modes. This release delivers the OOB KPI-collection scripts and the KeyDB component definition, so KeyDB instances can be onboarded from the SDM page and monitored through a Component Agent, in the same way as Redis.

| Attribute | Details |
| --- | --- |
| Released | 28 July 2026 |
| Module(s) | KeyDB out-of-the-box component (KPI-collection scripts and component definition) |
| OS | Linux |
| Supported HEAL version | HEAL 2.3.2\_Upgrade and above |
| Known issues | None reported |

#### What's New {#what-s-new}

-   Out-of-the-box KeyDB component definition, so KeyDB instances can be created and monitored from the SDM page.
-   KPI-collection scripts covering host availability, cluster availability, and core KeyDB metrics.
-   Support for both SSL and NON\_SSL monitoring modes, with certificate-based authentication for SSL.
-   Per-port monitoring by creating a separate component instance for each KeyDB port, similar to Redis.

For setup, see [KeyDB — Prerequisites &amp; Deployment](prereq-db-keydb.md) and [Supporting KeyDB Component](supporting-keydb-component.md). For the KeyDB metrics and how to view them, see the [KeyDB supported-technology page](supported-technologies-keydb.md), [KeyDB KPIs](supported-technologies-keydb.md), and [Viewing KeyDB KPIs](component-kpis-keydb.md).

### HEAL Event Detector v2.1.7 {#heal-event-detector-v2-1-7}

This release corrects how **MLE** (Machine Learning Engine) alerts apply persistence settings. Previously, the NOR band shown on the UI was not updated, and MLE alerts were generated with incorrect persistence values, causing a mismatch between the configured Service Level Threshold persistence and the persistence recorded against generated anomalies. Alerts and the UI now consistently reflect the configured thresholds.

| Attribute | Details |
| --- | --- |
| Released | 27 July 2026 |
| Module(s) | `heal-event-detector` v2.1.7 |
| OS | RHEL |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   The NOR band was not updated on the UI, and MLE alerts used incorrect persistence values, so the persistence stored with generated anomalies did not match the configured Service Level Threshold. The persistence calculation is fixed and NOR band updates on the UI now match the configured settings, aligning persistence values across alert generation, stored anomalies, and the Service Level Threshold configuration.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### UTP v2.2.4 {#utp-v2-2-4}

This release delivers a certified HEAL–ITSM integration with **Broadcom CA Service Management** through the **UTP** (Universal Ticketing Plugin) module. HEAL can now create and close tickets in Broadcom CA Service Management directly from HEAL events, with the integration validated end to end.

| Attribute | Details |
| --- | --- |
| Released | 21 July 2026 |
| Module(s) | UTP v2.2.4 |
| OS | RHEL |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   Integration with the Broadcom CA Service Management APIs, including request schema and authentication support.
-   Domain mapping between HEAL entities and the ITSM system.
-   Ticket templates for creating and closing incidents from HEAL events.
-   End-to-end validation of the ticket lifecycle against the ITSM system.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### Notification Processor v2.1.8 {#notification-processor-v2-1-8}

For HEAL–ITSM integrations, tickets raised from HEAL notifications need to identify the affected application. This release enhances the **Notification Processor** to populate the `applicationName` and `applicationIdentifier` custom fields in outbound ITSM notifications through updated notification templates, so downstream ticketing systems can route and report on incidents by application. This build is delivered on top of the Multi-Level Signal Escalation feature.

| Attribute | Details |
| --- | --- |
| Released | 21 July 2026 |
| Module(s) | `heal-notification-processor` v2.1.8 |
| OS | RHEL |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above; requires the Multi-Level Signal Escalation feature builds and their database changes to be deployed first |
| Known issues | None reported |

#### Enhancements {#enhancements}

-   Populates the `applicationName` and `applicationIdentifier` custom fields in ITSM notification payloads via updated anomaly-metadata and event-data notification templates.

Before deploying, ensure the Multi-Level Signal Escalation builds are in place; see [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md). To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### Multi-Level Signal Escalation {#multi-level-signal-escalation}

Signal escalation across levels L1, L2, and L3 was previously incomplete: higher-level notifications lacked historical event details, signal start time, and duration; recipients at lower levels lost visibility once a signal escalated; and there was no way to control duplicate alerts once an escalation cycle completed. This multi-module release introduces **Multi-Level Signal Escalation**, giving administrators full control over how signals escalate through notification levels and how often email and SMS alerts are re-sent.

| Attribute | Details |
| --- | --- |
| Released | 17 July 2026 |
| Module(s) | `heal-ui-service` v2.1.8<br>`heal-controlcenter` v2.2.12<br>`heal-notification-processor` v2.1.7<br>`heal-redis-service` v2.1.8<br>`heal-signal-detector` v2.2.6 |
| OS | RHEL |
| Supported HEAL version | HEAL 2.3.4\_Upgrade |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   **Configurable escalation timings** — signals escalate through notification levels on administrator-defined schedules, with escalation timings configurable per level.
-   **Enriched notification templates** — escalation notifications now include historical event details, the signal start time, and the signal duration, so higher-level recipients receive full context.
-   **Lower-level recipients retained in CC** — when a signal escalates, recipients from previously notified levels are automatically kept in CC on higher-level notifications, preserving visibility throughout the escalation.
-   **Per-level snooze periods and reminder limits** — after an escalation cycle completes, email and SMS notifications for each level are suppressed until the configured snooze period expires, preventing cycles from restarting immediately and reducing duplicate alerts.

This release includes database changes and backend configuration in addition to the module builds. To deploy it, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md) for each module, then complete the steps in [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md) and [Signal Escalation — Database Configuration](signal-escalation-database-configuration.md).
