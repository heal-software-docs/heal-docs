---
title: "Signals & Events"
description: "What signals are, how they differ from events, and how HEAL rolls metrics into actionable alerts."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.214Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "63001c24-fa0c-4bdb-9646-a99a49fda73e"
---

The **Signals** tab is where HEAL tells you something is wrong and why. It rolls up thousands of raw metric readings into a short list of actionable alerts, so you look at the handful of things that matter instead of scrolling through graphs.

This page explains what a signal is, how it differs from an event, and how to use the Signals tab day to day — including the most valuable workflow it enables: correlating a signal with the configuration change that caused it.

## Events and signals {#events-and-signals}

Two terms show up throughout the UI:

-   **Event** — a single KPI reading that fell outside its expected range (for example, heap usage above its learned range at 14:32). Events are the raw building blocks and there can be many of them.
-   **Signal** — a validated, correlated alert built from related events across the affected service path. A signal is what you act on.

Think of events as "something looks off" and signals as "related evidence needs investigation, here is the scope." HEAL decides what is off using a mix of ML-learned ranges and admin-set thresholds; administrators govern the applicable learned and static thresholds. For the full pipeline, see [How Detection Works](aiops-how-detection-works.md) and [Anomaly Detection](anomaly-detection-ad.md).

**Expected ranges.** Each KPI is judged against a **Normal Operating Range (NOR)** — the band HEAL's Machine Learning Engine learns from history — and, where an admin has set fixed limits, a **Static Operating Range (SOR)**. A reading outside either range can raise an event.

## Signal Type, Severity, and Status {#signal-type-severity-and-status}

| Signal | Meaning | Severity | Status |
| --- | --- | --- | --- |
| **Problem** | User-facing transactions are affected. | **Severe** for failed, timed-out, or unknown entry-point transactions; **Default** when transactions slow while failures remain normal. | Open or Closed. **Open** is set when the Problem is created. **Closed** is set when every affected transaction metric with events returns to normal. |
| **Early Warning** | A service is abnormal while the entry-point transaction remains unaffected. | **Severe** when at least one contributing event is severe; otherwise **Default**. | Open, Closed, or Upgraded. **Open** is set when the Early Warning is created. **Closed** means it resolved before becoming a Problem. **Upgraded** means entry-point requests became affected and the condition escalated to a Problem. |
| **Info** | An informational event associated with an Info KPI or category and not directly with performance or availability. | Severe or Default as assigned by the event or configuration. | Open or Closed. |

Grouping behavior, such as one active Info signal for a service and category, is separate from signal status.

## Open the Signals tab {#open-the-signals-tab}

**1\. Click the Signals tab** in the top navigation bar. This is a top-level tab alongside **Services**, **ML Insights**, and **Reports** — you do not need to open a service first.

**2\. Filter and scan the list.** Each row shows the signal type, severity, affected service, and the time it opened. Narrow the list by application, service, severity, or time window.

**3\. Click a signal ID** to open its report, where you see the timeline, contributing events, violated KPIs, and root-cause context.

For the full tour of the list, filters, and columns, see [Navigating Signal Tab](signals-list/index.md).

**Notifications.** When configured, HEAL emails a signal notification with a direct link to its report, so you can open a signal without being in the UI. Notification channels are set up by an administrator.

## Correlate a Signal with a Configuration Change {#correlate-a-signal-with-a-configuration-change}

A detected difference before a signal is a root-cause candidate, not proof of causation. ConfigWatch records the value observed at a collection snapshot; its timestamp is when that value was collected and may not be the exact change time.

1.  Open the signal and note its time window.
2.  Review ConfigWatch or FileWatch snapshots for the affected service across a range that includes at least one collection cycle.
3.  Correlate any difference with topology, forensics, logs, signal timing, and the approved change record.
4.  Change or roll back production only through the organization’s validated change process, with scope, approval, safeguards, and rollback behavior confirmed.

For example, a lower JVM heap setting observed before a heap and response-time signal is a strong candidate to validate; the collection timestamp alone does not prove when the setting changed or that it caused the signal.

## Forensics captured with the signal {#forensics-captured-with-the-signal}

When a significant anomaly fires, HEAL can automatically capture system state — thread dumps, per-process CPU and memory, and connection states — *at the moment of the anomaly*, so you investigate with live evidence rather than after-the-fact guesses. Open it from the signal or service view; see [Viewing Forensics](viewing-forensics.md).

Next

-   [Navigating Signal Tab](signals-list/index.md) — filter and read the signals list.
-   [How Detection Works](aiops-how-detection-works.md) — how events become signals.
-   [Viewing Forensics](viewing-forensics.md) — inspect state captured at the anomaly.
