---
title: "Early Warning"
description: "Alerts from admin-configured Static Operating Range thresholds before incidents impact users."
reading_time: 4
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.416Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b0c9ed95-ca86-46e2-b1e4-719e6b94e3e0"
---

**Which Early Warning is this?** This page covers early warnings from admin-configured **Static Operating Range (SOR)** thresholds in HEAL APM. For ML-learned, NOR-based early warnings in HEAL AIOps, see [AIOps — Early Warning](early-warning.md).

Early Warning in HEAL APM raises alerts from admin-configured **Static Operating Range (SOR)** thresholds, flagging emerging performance issues before they escalate into production incidents. HEAL AIOps builds on this with ML-learned baselines that catch deviations no static threshold anticipates.

---

## How Early Warning Works {#how-early-warning-works}

Early Warning continuously monitors application and infrastructure KPIs against defined thresholds. A KPI value that breaches an enabled threshold level is a **violation**; once that level’s persistence count of violations is met, HEAL opens an **anomaly** and alerts the users registered for that level — giving SRE teams time to respond before end users are impacted. One continuous breach is one anomaly, updated in place as it develops rather than re-raised on every reading.

### Static Operating Range (SOR) {#static-operating-range-sor}

SOR thresholds are predefined levels set by the administrator for each KPI. A KPI can carry up to three severity levels — **Low**, **Warning** and **Critical** — and each level has its own operation (rendered `<`, `>` or `<>`), threshold value, persistence and suppression. The levels must leave a safe operating range in which no level’s condition is met, or the configuration is rejected when you save it.

| Threshold Level | Meaning | Action |
| --- | --- | --- |
| **Safe operating range** | No level’s condition is met | No violation and no anomaly |
| **Low** | Reading matches the Low level’s condition | Counted toward Low persistence; once that count is met, HEAL records a Low event, which opens an anomaly if none is open |
| **Warning** | Reading matches the Warning level’s condition | Counted toward Warning persistence; once that count is met, HEAL records a Warning event, which opens an anomaly if none is open |
| **Critical** | Reading matches the Critical level’s condition | Counted toward Critical persistence; once that count is met, HEAL records a Critical event, which opens an anomaly if none is open |

Each level counts its violations independently, and each level’s counter resets as soon as its own condition stops being met. Where the levels overlap, one reading counts toward every level that it matches; if several levels are due to record an event on the same reading, HEAL records one event at the highest severity. For the full evaluation rules — which level a reading lands in, how persistence and suppression are counted, and what happens during a data break — see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

For example, CPU utilization might be given:

-   Low example: `> 70%`
-   Warning example: `> 80%`
-   Critical example: `> 90%`

With those example boundaries the safe operating range is 70% and below. Boundaries are strict, so a reading of exactly 70% is not a violation while 70.5% is a Low violation. A reading of 95% counts toward all three levels; if more than one of them is due to record an event on that reading, HEAL records one event at Critical. The configured operations, threshold values, and per-level persistence and suppression govern actual classification.

---

## Configuring SOR Thresholds {#configuring-sor-thresholds}

SOR behavior depends on the KPI scope, each level’s operation and threshold value, and its persistence and suppression counts. Configure these settings in **Control Center** using [Set KPI thresholds for a service](mltg-set-service-thresholds.md). [The overview of multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) explains the account, application, service and metric settings and their inheritance.

For related administration tasks, use [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md) and [Editing KPI Metric Details](editing-kpi-metric-details.md) for collection-interval changes.

## Viewing Early Warnings {#viewing-early-warnings}

When an anomaly opens, the affected instance is flagged in the Health Summary with the anomaly’s severity — **Low**, **Warning**, or **Critical**. Threshold bands are not displayed on KPI charts in v2.4.1; check the configured threshold and the anomaly details to understand a breach.

For detailed instructions on viewing early warnings in the HEAL UI, see the [User Guide — Health Summary](viewing-service-details-what-you-can-do-here.md) and [User Guide — Navigating the Signal Tab](navigating-signal-tab-what-you-can-do-here.md).

---

## Alert Notifications {#alert-notifications}

When an anomaly opens or is updated, HEAL can notify through multiple channels:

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
| **Speed** | Deterministic — violations are counted from the first breaching reading, and an anomaly opens as soon as the level’s persistence count is met | Learns over time — needs historical data |

Both features work together — Early Warning catches known threshold breaches while Anomaly Detection catches subtle pattern changes that predefined thresholds might miss.

See also: [AIOps — Early Warning](early-warning.md) for the ML and AIOps perspective on Early Warning.
