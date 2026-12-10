---
title: "Viewing an Early Warning Report"
description: "Open an Early Warning report to drill into abnormal service behavior."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.424Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "80d44b8d-20ae-41d2-aa0e-fa647b7c3daf"
---

An Early Warning is the notification HEAL raises when a service shows abnormal behavior that could affect application or service performance. The Early Warning report drills into one signal.

## Open an Early Warning report {#open-an-early-warning-report}

**1\. Open the Signals tab.** See [Navigating the Signals Tab](signals-list/index.md).

**2\. Click the Early Warning ID** in the list, or click the Early Warning link in an email notification.

![Early Warning report](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6be025b4dd_3460d60e14d1.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Signal Id.** Unique identifier for the Early Warning.

**2\. Status.** Open, Closed, or Upgraded. **Open** means the signal is still active. **Closed** means it resolved on its own before escalating. **Upgraded** means the Early Warning escalated into a Problem; the linked Problem ID then appears under Related Signals.

**3\. Severity.** Severe or Default. An Early Warning is Severe when at least one of its anomalies is marked severe.

**4\. Signal Timeframe.** Start time when the signal opened, end time when it closed or was upgraded.

**5\. Timeline.** Chronological breakdown of affected services. The MLE builds the sequence using ensemble modeling. You only see services in applications you have access to.

**6\. Violated KPI.** Name of the KPI that crossed its threshold.

**7\. Current KPI Value.** The KPI’s value at the time of the event.

**8\. Normal Operating Range (NOR).** The ML-learned normal range for the KPI. See [Viewing Service Details](service-details/index.md).

**9\. Anomaly Score.** For an MLE-generated event, a value from 0 to 1 that indicates the event’s anomaly score. It is not shown for SOR events.

-   Shown only when the MLE generated the event.
-   Not applied to events from a Static Operating Range (SOR), the admin-set static thresholds.

**10\. Event expand or collapse.** Expand to see every event for a service in time order. Collapse to clear the view.

**11\. Root Cause Walk.** A visual map of the services that may be the root cause. Built from application topology and KPI relationships. See [Using the Root Cause Walk](using-the-root-cause-walk.md).

**12\. ML Insights.** Top ten critical metrics for services in the timeline. See [View ML Insights](view-ml-insights.md).

**13\. Solution Recommendation.** Top three suggested solutions for the root cause. See [View Solution Recommendation](view-solution-recommendation.md).

**14\. Related Signals.** Other Early Warnings or Problems linked to this one. If the Early Warning has been upgraded to a Problem, the Problem ID appears here.

## Lifecycle of an Early Warning {#lifecycle-of-an-early-warning}

**1\. Detection.** An Early Warning fires when HEAL detects an event in a service.

**2\. Aggregation.** Events from the same service or services on the same line are merged into one Early Warning.

**3\. Expansion.** If a service that is not on the same line also has events, a separate Early Warning is created.

**4\. Mitigation.** When a metric has no events for a set interval, it is treated as back to normal and the Early Warning closes.

**5\. Resolution.** If transactions on an entry-point service in the path of the Early Warning’s services are affected, the Early Warning is upgraded. HEAL creates a Problem and links the two. The Problem is resolved once the root cause is fixed.

### Example {#example}

If **Bookings DB** has events, an Early Warning is created.

![Early Warning example with Bookings DB](https://docs.healsoftware.ai/v2.3.4/assets/media/id_16e84d45d1_a95851ed7e8d.png)

There are three impacted paths.

-   **Path 1.** Bookings DB → Booking → Hotels → Travel Web
-   **Path 2.** Bookings DB → Booking → Flights → Travel Web
-   **Path 3.** Bookings DB → Booking → Payments → Payments Web

The timeline includes services along these paths where events were detected. A new Early Warning is created if a service outside these paths also has events.

Next

-   [How Early Warnings Are Detected](early-warning.md) — the AIOps logic behind Early Warnings.
-   [View Problem Report](view-problem-report.md) — open one Problem.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
-   [View Solution Recommendation](view-solution-recommendation.md) — suggested fixes.
