---
title: "Early Warning"
description: "Alerts from admin-configured Static Operating Range thresholds before incidents impact users."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.563Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4797f590-474c-4f8e-9cef-5e0ea89919a7"
---

**Which Early Warning is this?** This page covers early warnings from admin-configured **Static Operating Range (SOR)** thresholds in HEAL APM. For ML-learned, NOR-based early warnings in HEAL AIOps, see [AIOps — Early Warning](early-warning.md).

Early Warning in HEAL APM raises alerts from admin-configured **Static Operating Range (SOR)** thresholds, flagging emerging performance issues before they escalate into production incidents. HEAL AIOps builds on this with ML-learned baselines that catch deviations no static threshold anticipates.

---

## How Early Warning Works {#how-early-warning-works}

Early Warning continuously monitors application and infrastructure KPIs against defined thresholds. When a metric deviates from its expected operating range, HEAL generates an alert — giving SRE teams time to respond before end users are impacted.

### Static Operating Range (SOR) {#static-operating-range-sor}

SOR thresholds are predefined ranges set by the administrator for each KPI. These define the acceptable operating bounds for a metric.

| Threshold Level | Meaning | Action |
| --- | --- | --- |
| **Normal** | Metric is within expected range | No alert |
| **Warning** | Metric has deviated from normal but is not yet critical | Warning alert generated |
| **Critical** | Metric has breached the critical threshold | Critical alert generated |

For example, if CPU utilization has an SOR of:

-   Normal example: `< 70%`
-   Warning example: `>= 70% and < 90%`
-   Critical example: `>= 90%`

With those example boundaries, 70% enters Warning and 90% enters Critical. The configured comparison operators, inclusivity, and thresholds govern actual classification.

---

## Configuring SOR Thresholds {#configuring-sor-thresholds}

SOR behavior depends on the administrator-defined KPI scope, comparison operator, boundaries, and persistence settings. Configure and validate those controls through [Alert Configuration](administration-alert-configuration.md).

## Viewing Early Warnings {#viewing-early-warnings}

When SOR thresholds are breached, instances display colored indicators in the Health Summary (**yellow** = warning, **red** = critical). KPI graphs show threshold lines marking the SOR boundaries.

For detailed instructions on viewing early warnings in the HEAL UI, see the [User Guide — Health Summary](supported-technologies/index.md) and [User Guide — Navigating the Signal Tab](navigating-signal-tab-what-you-can-do-here.md).

---

## Alert Notifications {#alert-notifications}

When an SOR threshold is breached, HEAL can notify through multiple channels:

| Channel | Description |
| --- | --- |
| **Email** | SMTP-based email notifications |
| **SMS** | SMS gateway notifications |
| **ITSM** | Automatic ticket creation in ITSM tools |

Alert notifications are configured in the [Alert Management](heal-apm-alert-management.md) section.

---

## Early Warning vs Anomaly Detection {#early-warning-vs-anomaly-detection}

| Feature | Static thresholds (SOR) | ML anomaly detection (AIOps Early Warning) |
| --- | --- | --- |
| **Approach** | Admin-defined SOR thresholds | ML-based baseline learning |
| **Configuration** | Manual — thresholds set by admin | Automatic — HEAL learns normal patterns |
| **Best for** | Known performance boundaries | Detecting unknown or unexpected deviations |
| **Speed** | Instant — triggers as soon as threshold is crossed | Learns over time — needs historical data |

Both features work together — Early Warning catches known threshold breaches while Anomaly Detection catches subtle pattern changes that predefined thresholds might miss.

See also: [AIOps — Early Warning](early-warning.md) for the ML and AIOps perspective on Early Warning.
