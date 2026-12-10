---
title: "Viewing a Problem Report"
description: "Open a Problem report to drill into a signal's affected systems and root cause."
reading_time: 5
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.490Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a112557d-4f67-4fcd-b135-4e3c2de09ce9"
---

**Classic HEAL UI**

A Problem signal is the notification HEAL raises when an unexpected condition affects a system or application. The Problem report drills into one Problem.

## Open a Problem report {#open-a-problem-report}

**1\. Open the Signals tab.** See [Navigating the Signals Tab](signals-list/index.md).

**2\. Click the Problem ID** in the list, or click the Problem link in an email notification.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mtvvcw48_fn3zbjtla-r1.png" alt="Problem report with Status, Severity, Started and Ended fields, Timeline events, root-cause map and Related Signals"><figcaption class="fd-image-caption"></figcaption></figure>

## What’s on the screen {#what-s-on-the-screen}

**1\. Signal Id.** The identifier in the report title, and the value to quote when you escalate or search for this signal.

**2\. Status.** Open, Upgraded, Downgraded, or Closed. **Open** means the signal is still active. **Upgraded** means an Early Warning escalated into a Problem; the linked Problem ID appears under Related Signals. **Downgraded** means a Problem whose entry-point transaction violations stopped returned to Early Warning. **Closed** means every anomaly the signal correlates has closed.

**3\. Severity.** One of the three severity levels — **Low**, **Warning**, or **Critical**. It follows the latest violating event and can move down as well as up on the same signal. It need not change for every raw reading during Suppression.

**4\. Signal timeframe.** **Started** is when the signal opened; **Ended** is when it closed. The timezone selector on the right applies to every timestamp on the page.

**5\. Timeline.** Events are grouped by service with event timestamps. Review the latest displayed event and expand earlier entries for that service. You only see services in applications you have access to.

**6\. Violated KPI.** The name of the KPI that breached, with its KPI id in brackets.

**7\. Recorded KPI value.** The KPI’s value when that event was recorded. Compare its timestamp with the metric chart; it is not necessarily the latest collected reading.

**8\. Expected operating range.** The range the value should have stayed inside — the Normal Operating Range learned by the MLE, or the Static Operating Range set by an administrator. See [KPI Data at Cluster and Instance Level](viewing-kpi-data-cluster-instance.md).

**9\. Event severity and state.** The severity level this event carries, followed by its state. Events on one KPI can sit at different levels across the timeline as the breach worsens or eases. States such as **Open**, **Ongoing** and **Close** belong to individual events and are separate from the report's Status.

**10\. More events.** Each service block lists its most recent event and collapses the rest behind a **N more events** link. Open it to read the full sequence for that service in time order.

**11\. Root cause service.** The service HEAL holds responsible, named above the map and ringed on it. The map, when available, plots the service path with the direction of calls. If the report says **No Service Dependency Map Found**, use the available Timeline evidence and confirm the topology before drawing conclusions about the path. Use **Show Callouts** to label the nodes, the expand icon for a full-screen map, and the download icon to save it. See [Using the Root Cause Walk](using-the-root-cause-walk.md).

**12\. Related Signals.** Other signals linked to this one, split into Early Warning, Core Info, Config Watch Info, and Batch signals. Each reads **None** when nothing is linked.

### Reading one event line {#reading-one-event-line}

Numeric threshold events show the metric, instance, recorded value, expected condition, severity and event state:

**KPI (id)** for **instance** is **value** (expected **range**), **severity**, **state**

Availability events can instead read `Metric for Instance is Down, Severity, State`, without a numeric value or expected range. Read the selected event's severity and state directly.

The **instance** in the middle is a link. A name ending in `_cluster` is a cluster-level reading covering every instance in the cluster; a plain instance name is that one instance on its own. Both are evaluated against their own thresholds, so the same KPI can appear twice with different severities and neither entry is a duplicate. Click the name to open the instance and read the KPI trend behind the event — see [KPI Data at Cluster and Instance Level](viewing-kpi-data-cluster-instance.md).

The **Impact Summary** bar above the timeline states, in one line, which services are the root cause and what they may affect.

**Anomaly score.** Events the MLE generated also carry an anomaly score from 0 to 1, shown in the event details. It is not applied to events raised from a Static Operating Range, which are the administrator-set static thresholds.

## Lifecycle of a Problem {#lifecycle-of-a-problem}

HEAL generates a Problem when transaction anomalies open on an entry-point service. They come from **Slow**, **Fail**, **Timed Out**, or **Unknown**. A single out-of-range reading is a violation; the anomaly opens once the breached severity level’s persistence count is met.

-   A Problem can be created based on transaction anomalies at the entry-point service alone, even when other behavior metrics show no anomalies.
-   A Problem can come from an existing Early Warning. If multiple anomalies open along the path of the Early Warning and the connected entry-point service has transaction anomalies, the Early Warning is upgraded to a Problem.
-   One Problem is created per entry-point service.

More anomalies on the same service or services in the same line as the original service get rolled into the same Problem.

A Problem whose entry-point transaction violations stop returns to Early Warning and reads **Downgraded**. Previously a Problem stayed a Problem until it closed; the escalation now runs in both directions.

A Problem closes when all its related anomalies have closed. Normal recovery closes a KPI anomaly when its consecutive normal readings complete Closing Window, but a data gap, maintenance or configuration change can also close an anomaly. Inspect each closure reason before interpreting Closed as recovery; one KPI closing does not prove that the signal's other anomalies have closed.

### Example 1 {#example-1}

Travel Web requests have anomalies.

-   The Early Warning is resolved.
-   A Problem is generated.
-   One Root Cause Walk is available.
-   Path 1: Bookings DB → Booking → Hotels → Travel Web
-   Path 2: Bookings DB → Booking → Flights → Travel Web
-   The resolved Early Warning is marked as a related signal.

![Problem example 1](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7cbc812b15_cc9a317b0654.png)

### Example 2 {#example-2}

Payments Web requests have anomalies.

-   A new Problem is generated.
-   One Root Cause Walk is available.
-   Path 1: Bookings DB → Booking → Payments → Payments Web
-   The timeline includes services along this path where anomalies opened.
-   The Early Warning and the previous Problem are marked as related signals.

![Problem example 2](https://docs.healsoftware.ai/v2.4.2/assets/media/id_eae1e5f84c_d5b2e0a164ab.png)

Next

-   [Incident Details](incident-details.md) — how AIOps groups anomalies into a Problem.
-   [View Early Warning Report](view-early-warning-report.md) — open one Early Warning.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
