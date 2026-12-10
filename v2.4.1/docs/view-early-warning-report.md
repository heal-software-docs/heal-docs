---
title: "Viewing an Early Warning Report"
description: "Open an Early Warning report to drill into abnormal service behavior."
reading_time: 5
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.479Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "089f875f-c8fc-4a5e-a45c-ac1f769e563d"
---

**Classic HEAL UI**

An Early Warning is the notification HEAL raises when a service shows abnormal behavior that could affect application or service performance. The Early Warning report drills into one signal.

## Open an Early Warning report {#open-an-early-warning-report}

**1\. Open the Signals tab.** See [Navigating the Signals Tab](signals-list/index.md).

**2\. Click the Early Warning ID** in the list, or click the Early Warning link in an email notification.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mtvv4uov_layhj4q6o-r1.png" alt="Early Warning report with Status, Severity, Started and Ended fields, Timeline events, root-cause map and Related Signals"><figcaption class="fd-image-caption"><br></figcaption></figure>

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

## Lifecycle of an Early Warning {#lifecycle-of-an-early-warning}

**1\. Detection.** An Early Warning fires when HEAL opens an anomaly on a service. A single KPI value that breaches an enabled threshold level is a violation, not an anomaly — the anomaly opens once that level’s persistence count is met, and its events are the entries on its timeline.

**2\. Aggregation.** Anomalies from the same service or services on the same line are merged into one Early Warning.

**3\. Expansion.** If a service that is not on the same line also has anomalies, a separate Early Warning is created.

**4\. Mitigation.** Normal recovery closes a KPI anomaly after its consecutive normal readings complete Closing Window. The Early Warning can remain open while other related anomalies are active. Read each closure reason: a data gap, maintenance or configuration change can close an anomaly without proving recovery.

**5\. Resolution.** If transactions on an entry-point service in the path of the Early Warning’s services are affected, the Early Warning is upgraded. HEAL creates a Problem and links the two. Check the Problem's remaining anomalies and closure reasons to confirm its resolution. If those entry-point transaction violations stop, the Problem returns to Early Warning and reads **Downgraded** — new in this release, the escalation now runs in both directions.

### Example {#example}

If **Bookings DB** has anomalies, an Early Warning is created.

![Early Warning example with Bookings DB](https://docs.healsoftware.ai/v2.4.1/assets/media/id_16e84d45d1_a95851ed7e8d.png)

There are three impacted paths.

-   **Path 1.** Bookings DB → Booking → Hotels → Travel Web
-   **Path 2.** Bookings DB → Booking → Flights → Travel Web
-   **Path 3.** Bookings DB → Booking → Payments → Payments Web

The timeline includes services along these paths where anomalies were raised. A new Early Warning is created if a service outside these paths also has anomalies.

Next

-   [How Early Warnings Are Detected](early-warning.md) — the AIOps logic behind Early Warnings.
-   [View Problem Report](view-problem-report.md) — open one Problem.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
-   [View Solution Recommendation](view-solution-recommendation.md) — suggested fixes.
