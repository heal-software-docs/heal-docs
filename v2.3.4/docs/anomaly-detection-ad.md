---
title: "Anomaly Detection"
description: "How HEAL learns each KPI's normal behavior and flags deviations in real time."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.693Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d78096d5-63c5-4036-a3d3-0be265dcc5ef"
---

Anomaly Detection (AD) automatically identifies patterns in operational data that drift from expected behavior. The services, microservices, and components HEAL monitors emit huge volumes of KPIs — response times, error rates, resource utilization, and more. HEAL learns the normal behavior of each KPI and flags deviations for you, because checking that volume of data manually does not scale.

HEAL’s anomaly detection engine handles real-time streaming data and historical batch analysis, so you can catch issues as they happen and well before they cause an outage.

## What it gives you {#what-it-gives-you}

-   Continuously sets baselines.
-   Generates an anomaly automatically when a real-time breach occurs.
-   Reduces noise and false detections.
-   Sends an alert before the outage.

## How baselining works {#how-baselining-works}

HEAL’s ML models watch each KPI over a **learning window** before anomaly detection goes live for it. From that history the engine computes a **Normal Operating Range (NOR)** — the ML-learned band of values a KPI is expected to stay within — separately for every KPI, so a value that is normal for one service’s CPU can still be anomalous for another’s. HEAL also monitors KPIs against the **Static Operating Range (SOR)** — the admin-configured safe band of fixed thresholds for a KPI. Both bands are drawn on the KPI graphs in the [Service Details dashboard](service-details/index.md).

For a baseline to be reliable, a KPI needs roughly **70% data presence** across the learning window — gaps in collection stretch out learning or produce weak baselines. See [Data Processing Requirements](cfg-data-processing-requirements.md) for the exact expectations.

**During the learning period.** Expect no NOR-based anomalies or early warnings for a KPI until its baseline is ready — this is normal, not a fault. SOR threshold rules still apply in the meantime, and the NOR keeps refining continuously after learning completes.

## Threshold-based vs ML-based detection {#threshold-based-vs-ml-based-detection}

| Threshold-based (SOR) | ML-based (NOR) |
| --- | --- |
| Fires when a KPI crosses a fixed limit an admin configured. Predictable and simple, but blind to gradual drift. Powers [HEAL APM Early Warning](heal-apm-early-warning.md). | Fires when a KPI leaves its learned normal band — no thresholds to maintain, and it adapts as behavior changes. Powers the AIOps anomaly detection described on this page. |

## View anomalies {#view-anomalies}

Open an incident page in the HEAL UI.

**1\. Scroll down to the metrics section** to see the graphs of impacted metrics. For example, CPU Util or Packets Sent.

**2\. Look for red dots.** They mark anomalies the AD engine detected.

**3\. Hover any red dot** to see the anomaly’s context.

-   NOR (Normal Operating Range)
-   SOR (Static Operating Range)

![Anomaly hover detail](https://docs.healsoftware.ai/v2.3.4/assets/media/id_30ee7aa4b8_ffcd2676f0f8-r1.png)

**4\. Click the red dot.** The Event Details popup opens with forensic details.

![Event Details popup](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ad8334e25a_65b4ff68436d-r1.png)

To see how detected anomalies roll up into Signals on the Incidents page, see [Signals and Events](user-guide-signals-events.md).

Configure detection and alerts

-   [Event Rules Configuration](availability-based-event-rules.md) — tune how events are detected and grouped.
-   [Alert Configuration](administration-alert-configuration.md) — set who gets notified, and how.

Next

-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [How Detection Works](aiops-how-detection-works.md) — the pipeline from KPIs to Signals.
-   [Event Correlation](event-correlation.md) — the event-level graph for an incident.
