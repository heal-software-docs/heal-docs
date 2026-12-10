---
title: "Signals & Events"
description: "What signals are, how they differ from events, and how HEAL rolls metrics into actionable alerts."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.342Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5dedd8b3-9711-45c7-8bfb-3f366f9d47a7"
---

Classic HEAL UI · Signals.

The **Signals** tab is where HEAL tells you something is wrong and why. It rolls up thousands of raw metric readings into a short list of actionable alerts, so you look at the handful of things that matter instead of scrolling through graphs.

Use this page to distinguish violations, events, anomalies and signals, then open the relevant signal report and compare its Timeline with the metric readings and configuration in force.

## Events and signals {#events-and-signals}

These terms show up throughout the UI:

-   **Violation** — a single KPI reading that fell outside its expected range (for example, heap usage above its learned range at 14:32). A violation on its own is not an event and not an anomaly; it is one reading that matched a severity level’s condition.
-   **Anomaly** — what HEAL opens once a severity level’s **persistence** count is met, that is, once that level’s condition has been matched the configured number of times. One anomaly covers one continuous breach: it is updated in place as the breach develops, its severity can move up and down, and it closes when a closure condition completes. Read its closure reason: normal recovery, a data gap, maintenance or a configuration change can end the record. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).
-   **Event** — a point recorded on an anomaly’s timeline. The first is recorded when the anomaly opens; Persistence and Suppression govern violating updates on the same anomaly, and a Close event ends the record. Several events can belong to one anomaly.
-   **Signal** — a validated, correlated alert built from related anomalies across the affected service path. A signal is what you act on.

Think of a violation as "one reading looks off", an anomaly as "it stayed off long enough to matter, and here is the whole breach", and a signal as "related evidence needs investigation, here is the scope." HEAL decides what is off using a mix of ML-learned ranges and admin-set thresholds; administrators govern the applicable learned and static thresholds. For the full pipeline, see [How Detection Works](aiops-how-detection-works.md) and [Anomaly Detection](anomaly-detection-ad.md).

**Expected ranges.** Each KPI is judged against a **Normal Operating Range (NOR)** — the band HEAL's Machine Learning Engine learns from history — and, where an admin has set fixed limits, a **Static Operating Range (SOR)**. A reading outside either range is a violation. Violations do not each raise an event — HEAL opens the anomaly and records its first event once the breached severity level’s persistence count is met.

## Signal Type, Severity, and Status {#signal-type-severity-and-status}

| Signal | Meaning | Severity | Status |
| --- | --- | --- | --- |
| **Problem** | User-facing transactions are affected. | The severity shown for the signal — one of the three levels, **Low**, **Warning**, or **Critical**. | Open, Upgraded, Downgraded, or Closed. **Open** is set when the Problem is created. **Upgraded** means it escalated from an Early Warning. **Downgraded** means its entry-point transaction violations stopped and it returned to Early Warning. **Closed** is set when every anomaly the signal correlates has closed. |
| **Early Warning** | A service is abnormal while the entry-point transaction remains unaffected. | The severity shown for the signal — one of the three levels, **Low**, **Warning**, or **Critical**. | Open, Upgraded, Downgraded, or Closed. **Open** is set when the Early Warning is created. **Closed** means all anomalies correlated by the signal have closed; read their closure reasons before treating the signal as recovered. **Upgraded** means entry-point requests became affected and the condition escalated to a Problem. **Downgraded** means it was a Problem whose entry-point transactions returned to normal. |
| **Info** | An informational event associated with an Info KPI or category and not directly with performance or availability. | The severity shown for the signal — one of the three levels, **Low**, **Warning**, or **Critical**. | Open or Closed. |

Grouping behavior, such as one active Info signal for a service and category, is separate from signal status.

## Open the Signals tab {#open-the-signals-tab}

**1\. Click the Signals tab** in the top navigation bar. This is a top-level tab alongside **Services**, **ML Insights**, and **Reports** — you do not need to open a service first.

**2\. Select Lead Signals or Info Signals.** Check the account, time range and timezone. Lead Signals lists Problems and Early Warnings with Type, Severity, Status, Applications, Anomaly Count and event timestamps. Info Signals has its own event list and filters. Use the filters available in the selected view.

**3\. Open the relevant report.** In Lead Signals, click the signal ID to inspect its Timeline, contributing anomalies and root-cause context. In Info Signals, click **Total Events** to inspect the events for that signal.

For the full tour of the list, filters, and columns, see [Navigating Signal Tab](signals-list/index.md).

**Notifications.** When configured, HEAL emails a signal notification with a direct link to its report, so you can open a signal without being in the UI. Notification channels are set up by an administrator.

## <span id="check-signal-timeline"></span>Check the signal and its Timeline {#check-the-signal-and-its-timeline}

Read Type, Severity and Status separately. A signal follows the latest violating event and can move down as well as up in severity. **Anomaly Count** counts anomalies, not raw readings or Timeline entries; the Info Signals **Total Events** column counts Info events.

Open the report, check Started, Ended and timezone, then expand **N more events**. Compare the metric, instance or attribute, recorded value, expected condition, severity and event timestamp. Suppression can leave a displayed value at the latest event while newer raw readings arrive. One KPI anomaly closing does not close a signal while other related anomalies remain open. See [Reading an Anomaly](reading-an-anomaly.md).

## Forensics captured with the signal {#forensics-captured-with-the-signal}

When a significant anomaly opens, HEAL can automatically capture system state — thread dumps, per-process CPU and memory, and connection states — *at the moment of the anomaly*, so you investigate with live evidence rather than after-the-fact guesses. Open it from the signal or service view; see [Viewing Forensics](viewing-forensics.md).

Next

-   [Navigating Signal Tab](signals-list/index.md) — filter and read the signals list.
-   [How Detection Works](aiops-how-detection-works.md) — how violations become anomalies and signals.
-   [Viewing Forensics](viewing-forensics.md) — inspect state captured at the anomaly.
