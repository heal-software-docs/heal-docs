---
title: "Viewing a Problem Report"
description: "Open a Problem report to drill into a signal's affected systems and root cause."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.209Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4a72d048-9755-4207-9472-5d0e6003e029"
---

A Problem signal is the notification HEAL raises when an unexpected condition affects a system or application. The Problem report drills into one Problem.

## Open a Problem report {#open-a-problem-report}

**1\. Open the Signals tab.** See [Navigating the Signals Tab](signals-list/index.md).

**2\. Click the Problem ID** in the list, or click the Problem link in an email notification.

![Problem report](https://docs.healsoftware.ai/v2.3.4/assets/media/id_a3f36d7389_05e7fa57046f.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Signal Id.** Unique identifier for the Problem.

**2\. Status.** Open or Closed. **Open** means the Problem is still active. **Closed** means every transaction metric with events has returned to normal.

**3\. Severity.** Severe or Default. A Problem is Severe when transactions at an entry-point service fail; Default when they only slow down.

**4\. Signal Timeframe.** Start time when the signal opened, end time when it closed.

**5\. Timeline.** Chronological breakdown of affected services. The MLE builds the sequence using ensemble modeling. You only see services in applications you have access to.

**6\. Violated KPI.** Name of the KPI that crossed its threshold.

**7\. Current KPI Value.** The KPI’s value at the time of the event.

**8\. Normal Operating Range (NOR).** The ML-learned normal range for the KPI. See [Viewing Service Details](service-details/index.md).

**9\. Instance.** Each event ties to a specific cluster or instance. Click the instance to open Service Details for that instance.

**10\. Anomaly Score.** For an MLE-generated event, a value from 0 to 1 that indicates the event’s anomaly score. It is not shown for SOR events.

-   Shown only when the MLE generated the event.
-   Not applied to events from a Static Operating Range (SOR), the admin-set static thresholds.

**11\. Event expand or collapse.** Expand to see every event for a service in time order. Collapse to clear the view.

**12\. Summary.** A summary of the signal with the Root Cause Walks listed.

**13\. ML Insights.** Top ten critical metrics for services in the timeline. See [View ML Insights](view-ml-insights.md).

**14\. Solution Recommendation.** Top three suggested solutions for the root cause. See [View Solution Recommendation](view-solution-recommendation.md).

**15\. Root Cause Walk.** A visual map of services that may be the root cause. Click **Root Cause Walk** to open the details in a new tab. See [Using the Root Cause Walk](using-the-root-cause-walk.md).

**16\. Related Signals.** Other Early Warnings or Problems linked to this one. If an Early Warning was upgraded to this Problem, that Early Warning ID appears here.

## Lifecycle of a Problem {#lifecycle-of-a-problem}

HEAL generates a Problem when transaction events fire on an entry-point service. The events come from **Slow**, **Fail**, **Timed Out**, or **Unknown**.

-   A Problem can be created based on transaction events at the entry-point service alone, even when other behavior metrics show no events.
-   A Problem can come from an existing Early Warning. If multiple events fire along the path of the Early Warning and the connected entry-point service has transaction events, the Early Warning is upgraded to a Problem.
-   One Problem is created per entry-point service.

A Problem can move from Default to Severe if it starts with events in **Slow** and then picks up events in the other categories. Once Severe, it stays Severe for the rest of its lifecycle.

More events on the same service or services in the same line as the original service get rolled into the same Problem.

A Problem closes when every metric with events returns to normal.

### Example 1 {#example-1}

Travel Web requests have events.

-   The Early Warning is resolved.
-   A Problem is generated.
-   One Root Cause Walk is available.
-   Path 1: Bookings DB → Booking → Hotels → Travel Web
-   Path 2: Bookings DB → Booking → Flights → Travel Web
-   The resolved Early Warning is marked as a related signal.

![Problem example 1](https://docs.healsoftware.ai/v2.3.4/assets/media/id_7cbc812b15_cc9a317b0654.png)

### Example 2 {#example-2}

Payments Web requests have events.

-   A new Problem is generated.
-   One Root Cause Walk is available.
-   Path 1: Bookings DB → Booking → Payments → Payments Web
-   The timeline includes services along this path where events fired.
-   The Early Warning and the previous Problem are marked as related signals.

![Problem example 2](https://docs.healsoftware.ai/v2.3.4/assets/media/id_eae1e5f84c_d5b2e0a164ab.png)

Next

-   [Incident Details](incident-details.md) — how AIOps groups events into a Problem.
-   [View Early Warning Report](view-early-warning-report.md) — open one Early Warning.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
-   [View Solution Recommendation](view-solution-recommendation.md) — suggested fixes.
