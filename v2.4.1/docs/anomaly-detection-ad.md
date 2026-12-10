---
title: "Anomaly Detection"
description: "How HEAL learns each KPI's normal behavior and flags deviations in real time."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.443Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dc2f0f3b-57f7-4464-a1f1-773abfaae31d"
---

Anomaly Detection (AD) automatically identifies patterns in operational data that drift from expected behavior. The services, microservices, and components HEAL monitors emit huge volumes of KPIs — response times, error rates, resource utilization, and more. HEAL learns the normal behavior of each KPI and flags deviations for you, because checking that volume of data manually does not scale.

HEAL’s anomaly detection engine handles real-time streaming data and historical batch analysis, so you can catch issues as they happen and well before they cause an outage.

## What it gives you {#what-it-gives-you}

-   Continuously sets baselines.
-   Opens an anomaly when a configured level meets Persistence. With Persistence 1, the first violation can record the opening event; larger values require the configured consecutive count. A reading, an event and the anomaly record remain distinct.
-   Reduces noise and false detections.
-   Sends an alert before the outage.

## How baselining works {#how-baselining-works}

HEAL's ML models learn a **Normal Operating Range (NOR)** from a KPI's history. Administrators can also define a **Static Operating Range (SOR)** through numeric threshold rules. Read the selected chart's NOR/SOR controls, legend and event details together with the saved configuration. The illustrated v2.4.1 instance Behaviour charts use breach markers without drawing the numeric threshold bands; see [KPI Data at Cluster and Instance Level](viewing-kpi-data-cluster-instance.md).

For a baseline to be reliable, a KPI needs roughly **70% data presence** across the learning window — gaps in collection stretch out learning or produce weak baselines. See [Data Processing Requirements](cfg-data-processing-requirements.md) for the exact expectations.

**During the learning period.** Expect no NOR-based anomalies or early warnings for a KPI until its baseline is ready — this is normal, not a fault. SOR threshold rules still apply in the meantime, and the NOR keeps refining continuously after learning completes.

## Threshold-based vs ML-based detection {#threshold-based-vs-ml-based-detection}

| Threshold-based (SOR) | ML-based (NOR) |
| --- | --- |
| Records a violation when a KPI crosses a fixed limit an admin configured, and opens an anomaly once that level’s persistence count is met. Predictable and simple, but blind to gradual drift. Powers [HEAL APM Early Warning](heal-apm-early-warning.md). A metric can carry up to three levels — Low, Warning and Critical — each with its own threshold value and persistence count; see [About multi-level thresholds](mltg-about-multi-level-thresholds.md). | Flags a deviation when a KPI leaves its learned normal band — no thresholds to maintain, and it adapts as behavior changes. Powers the AIOps anomaly detection described on this page. |

## View anomalies {#view-anomalies}

Open an incident page in the HEAL UI.

**1\. Scroll down to the metrics section** to see the graphs of impacted metrics. For example, CPU Util or Packets Sent.

**2\. Read the chart markers alongside the Timeline.** A colored breach marker identifies a reading that matched a condition; it does not necessarily mean a new event or anomaly. MLT Persistence and Suppression determine when a level records an event. One anomaly can contain several eligible events while the breach continues.

**3\. Inspect the selected point.** Check its timestamp, value and applicable NOR or SOR context. Compare it with the recorded event timestamp rather than assuming every plotted breach created an event.

-   NOR (Normal Operating Range)
-   SOR (Static Operating Range)

![Event hover detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_30ee7aa4b8_ffcd2676f0f8-r1.png)

**4\. Click a dot.** The Event Details popup opens with forensic details for that event.

![Event Details popup](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ad8334e25a_65b4ff68436d-r1.png)

To see how detected anomalies roll up into Signals on the Incidents page, see [Signals and Events](user-guide-signals-events.md).

Configure detection and alerts

-   [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md) — tune how events are detected and grouped.
-   [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — set the Low, Warning, and Critical conditions for service KPIs. For one KPI on one instance, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md). Use [Signal Notifications](signal-notifications.md) to choose notification recipients and preferences.

Next

-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [How Detection Works](aiops-how-detection-works.md) — the pipeline from KPIs to Signals.
-   [Event Correlation](event-correlation.md) — the event-level graph for an incident.
