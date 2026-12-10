---
title: "Signal Severity, Status & Filters"
description: "Interpret signal type, severity, and status, and filter the signals list."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.242Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e6da92fa-af72-4d4c-9699-1addb010f1b8"
---

**Classic HEAL UI**

Every row in the Signals List is identified by three things: the signal’s **type**, its **severity** and its **status**. This release replaces the previous Severe and Default severity pair with three levels — **Low**, **Warning** and **Critical** — and adds a downgrade transition for a Problem that recovers. Lead Signals uses **Anomaly Count**; Info Signals retains **Total Events**.

## Signal Type, Severity, and Status {#signal-type-severity-and-status}

| Signal | Meaning | Severity | Status |
| --- | --- | --- | --- |
| **Problem** | User-facing transactions are affected — transactions at an entry-point service fail, time out, return unknown, or slow down. | **Low**, **Warning**, or **Critical**. | Open, Upgraded, Downgraded, or Closed. A Problem reads **Upgraded** when it escalated from an Early Warning. |
| **Early Warning** | A service is abnormal while the entry-point transaction remains unaffected. | **Low**, **Warning**, or **Critical**. | Open, Upgraded, Downgraded, or Closed. An Early Warning reads **Downgraded** when it was a Problem whose entry-point transactions returned to normal. |
| **Info** | An informational event associated with an Info KPI or category and not directly with performance or availability. | Low, Warning, or Critical, as assigned by the event or configuration. | Open or Closed. |

Grouping behavior, such as one active Info signal for a service and category, is separate from signal status.

### Severity {#severity}

The three levels replace Severe and Default everywhere severity is displayed, filtered or notified on. Thresholds carried over from an earlier release are mapped on upgrade: the old *default* threshold becomes **Low** and the old *severe* threshold becomes **Critical**.

The **Severity** column follows the signal's latest violating event. A more recent raw KPI reading may not create an update while Suppression is in effect. Treat it as a live value rather than something fixed when the signal was raised: severity changes over the life of a signal, and it moves in *both* directions — it can rise as the underlying condition worsens and fall again as the condition eases. A signal you triaged ten minutes ago can read differently now, so re-read the column before you act on it, and use the signal’s own history rather than the current value alone to judge the direction of travel.

Which levels can appear at all depends on the account. Severity enablement flows from account to application to service and then down to the instance and KPI, and a level that is disabled higher up cannot be enabled below it — so if Warning is switched off for an application, no thresholds can be set at Warning anywhere beneath it and Warning does not appear for that application’s objects. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md) for the severity model and [Where you set each value](mltg-about-multi-level-thresholds.md#where-you-set-each-value) for where enablement is configured.

See [About multi-level thresholds](mltg-about-multi-level-thresholds.md) for the color key and what each level means.

The severity on this list belongs to the signal. The anomalies correlated by the signal carry their own severities and their own event histories, and that is where the detail is. To read one, open its report — see [Reading an Anomaly](reading-an-anomaly.md).

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/signals-severity-columns-r1.png" alt="Signals List columns showing the Type, Id, Severity, Description and Status of each signal"><figcaption class="fd-image-caption">Severity and status on the Signals List</figcaption></figure>

### Status {#status}

Four statuses are observed on the Signals List:

-   **Open.** Set when the signal is created.
-   **Upgraded.** An Early Warning escalated to a Problem because transactions at an entry-point service became affected.
-   **Downgraded.** New in this release. A Problem whose entry-point transaction violations stopped returns to Early Warning and reads Downgraded. Previously a Problem stayed a Problem until it closed; the escalation now runs in both directions.
-   **Closed.** Set when every anomaly the signal correlates has closed.

**A signal can close because settings changed.** Because closure follows the anomalies, anything that closes those anomalies can close the signal with them — including a threshold or anomaly-settings change, which force-closes the open anomalies in its scope whether or not the underlying condition is resolved. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md#what-closes) for every way an anomaly ends.

### Counts on a signal {#counts-on-a-signal}

The **Anomaly Count** on Lead Signals counts correlated anomalies. The separate **Total Events** column on Info Signals counts Info events; do not apply the anomaly-count meaning to that column. One continuous breach of a KPI is a single anomaly: it opens when a threshold level’s persistence is met, is updated in place while the breach runs — including when its severity moves — and is closed once. It is no longer a stream of separate records, one per suppression cycle.

The practical effect is that the counts on a signal are far lower than in earlier releases, where a long-running breach could accumulate thousands of entries against one signal. **A low count no longer means a small problem.** To judge severity and scale, read how long the anomalies have been open and what happened on their timelines, not the count. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md) for the lifecycle, and [Reading an Anomaly](reading-an-anomaly.md) for the anomaly report itself.

## Filter signals {#filter-signals}

### Filter Lead Signals {#filter-lead-signals}

**1\. Click the filter icon** in the Lead Signals section.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mtvuk00r_bzuporqla-r1.png" alt="Lead Signals filter panel with Started/Ended On, Type, Severity, Status and Applications"><figcaption class="fd-image-caption"></figcaption></figure>

**2\. Fill in the filters and click Apply.**

-   **Started/Ended On.** The start and end date/time fields in the filter panel. Check the page's time range and timezone before applying them.
-   **Type.** Problem or Early Warning.
-   **Severity.** Low, Warning, or Critical.
-   **Status.** Open, Upgraded, Downgraded, or Closed.
-   **Applications.** One or more applications.

### Filter Info Signals {#filter-info-signals}

**1\. Click the filter icon** in the Info Signals section.

**2\. Fill in the filters and click Apply.**

-   **Severity.** Low, Warning, or Critical.
-   **Metric Category.** The required Info metric category, such as Config Watch.
-   **Service.** One or more services.
-   **Applications.** One or more applications.

**Filtering on severity after the upgrade.** The severity filter no longer offers Severe or Default, so any saved filter or report built on that pair has to be re-selected against Low, Warning or Critical.

Next

-   [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md) — the lifecycle the counts and closures on this page follow.
-   [Reading an Anomaly](reading-an-anomaly.md) — open one anomaly and read its timeline.
-   [How HEAL Detects Signals](aiops-how-detection-works.md) — the AIOps detection logic behind Problems and Early Warnings.
-   [View Early Warning Report](view-early-warning-report.md) — open one Early Warning.
-   [View Problem Report](view-problem-report.md) — open one Problem.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
