---
title: "Alert Management"
description: "How alert conditions, notifications, and escalation fit into an operational lifecycle."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.174Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a7fad85e-721c-4fe5-8829-d9acbcad6ee9"
---

HEAL APM brings configured alert conditions, notification outcomes, escalation context, and component scope into an operational lifecycle that teams can review and act on.

---

## Alert Delivery and External Workflows {#alert-delivery-and-external-workflows}

| Route | Role | Guidance |
| --- | --- | --- |
| **Email** | SMTP-based delivery for eligible signal and forensic notification scenarios. | [Email Notifications](email-notifications.md) |
| **SMS** | Gateway-based delivery for eligible signal notification scenarios. | [SMS Notifications](sms-notifications.md) |
| **WhatsApp** | Optional only when the required integration is enabled and licensed; availability must be confirmed for the deployment. | [WhatsApp Notification Availability](whatsapp-notifications.md) |
| **Unified Ticketing Plugin (UTP)** | Eligible signal handoff to a supported external ticket or incident workflow. | [Unified Ticketing Plugin (UTP)](unified-ticketing-plugin/index.md) |

To suppress notifications during planned downtime, schedule a [Maintenance Window](maintenance-window-introduction.md); you can also [exclude or include specific KPIs](excluding-or-including-kpis-from-maintenance.md) from a maintenance window.

---

## Alert Types {#alert-types}

| Alert Type | Trigger | Description |
| --- | --- | --- |
| **Threshold Breach** | A KPI’s readings match a severity level’s condition — Low, Warning, or Critical — for that level’s persistence count | Based on [Early Warning SOR thresholds](heal-apm-early-warning.md) |
| **Anomaly Detection** | ML detects deviation from learned baseline | Based on [AIOps anomaly detection](anomaly-detection-ad.md) |
| **Configuration Drift** | ConfigWatch detects a configuration change | Based on [ConfigWatch](configuration-and-file-change-monitoring/index.md) monitoring |
| **Log Pattern Match** | Specific error pattern found in logs | Based on [Log Monitoring](heal-apm-log-monitoring.md) rules |
| **Availability** | Component or service becomes unavailable | Based on availability and ping monitoring |

---

## Custom Thresholds {#custom-thresholds}

Authorized administrators can define up to three severity levels — **Low**, **Warning** and **Critical** — for supported KPIs. Each level has its own operation, threshold value, persistence and suppression, and the levels must leave a safe operating range or the configuration is rejected on save. The configured operation, threshold value, persistence count, and scope determine when a run of violations opens an anomaly and raises an alert.

Configure operations, threshold values and anomaly settings in **Control Center**. Follow [Set KPI thresholds for a service](mltg-set-service-thresholds.md) for the procedure, and [the overview of multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) for the setting owner, scope and inheritance.

## Component-Based Alert Segregation {#component-based-alert-segregation}

Alerts can be customized and segregated based on components:

-   **Per-component thresholds** — different thresholds for different component types (e.g., stricter CPU thresholds for database servers)
-   **Department routing** — route alerts for specific components to the relevant team
-   **Service-level grouping** — group alerts by service for a unified view of service health

---

## Escalation Policies {#escalation-policies}

Configure escalation policies to ensure critical issues are addressed:

| Level | Trigger | Action |
| --- | --- | --- |
| **Level 1** | Alert generated | Notify on-call engineer via email/SMS |
| **Level 2** | Alert not acknowledged within configured time | Escalate to team lead |
| **Level 3** | Alert still unresolved | Escalate to management |

---

## Alert Lifecycle {#alert-lifecycle}

1.  **Detection** — HEAL counts violations against a threshold level and opens an anomaly once that level’s persistence count is met
2.  **Generation** — An alert is created with severity, details, and context
3.  **Notification** — Eligible alert information is sent through configured notification channels; supported UTP workflows can hand eligible context to an external work system separately.
4.  **Acknowledgment** — Engineer acknowledges the alert
5.  **Resolution** — Issue is fixed, alert is closed
6.  **History** — Alert is recorded in the alert history for analysis

---

## Viewing Alerts {#viewing-alerts}

In the HEAL UI, alerts surface as **Signals**, classified as **Problem**, **Early Warning**, or **Info** signals on the **Signals** tab.

For detailed instructions on viewing and managing alerts in the HEAL UI, see:

-   [User Guide — Navigating the Signals Tab](navigating-signal-tab-what-you-can-do-here.md) — Viewing active signals and historical alert analysis

---

## Configuring Alert Delivery and Ticketing {#configuring-alert-delivery-and-ticketing}

Configure threshold levels and anomaly settings in **Control Center** using [Set KPI thresholds for a service](mltg-set-service-thresholds.md). Use [Notification Channels](notification-channels/index.md) for Email, SMS, and the qualified WhatsApp availability note. Manage recipient and signal preferences in [Signal Notifications](signal-notifications.md), review message examples in [Signal Notifications Templates](signal-notifications-templates/index.md), and use [Unified Ticketing Plugin (UTP)](unified-ticketing-plugin/index.md) for supported external ticket and incident workflows.
