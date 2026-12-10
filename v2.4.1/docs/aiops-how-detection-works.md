---
title: "How HEAL AIOps Detection Works"
description: "How the Event and Signal Detectors turn KPI anomalies into incidents."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.070Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fda790c0-e838-43da-a637-9d6716dc9dd9"
---

HEAL AIOps turns raw monitoring metrics into a short list of incidents you can act on. Two machine-learning stages do the work: the Event Detector finds anomalous KPI behavior, and the Signal Detector correlates those anomalies into Signals that appear on the **Incidents** page.

This article explains the pipeline end to end, defines the terms you will meet everywhere else in this section, and sets expectations for how the ML baselines are trained.

## The detection pipeline {#the-detection-pipeline}

KPI data → Event Detector → Anomalies → Signal Detector → Signals

1.  Agents continuously send KPI data — CPU, memory, disk, response times, request volumes — to the HEAL platform.
2.  The **Event Detector** checks each KPI against its learned baseline and any configured thresholds. A single reading outside the expected range is a **violation**. Violating readings accumulate against the persistence count set for that severity level, and when the count is met HEAL opens an **anomaly** and records its opening **event**.
3.  The **Signal Detector** validates and correlates anomalies across KPIs, instances, and services. When related anomalies form a meaningful pattern, it raises a **Signal**.
4.  Signals surface on the **Incidents** page (Signals tab) as Early Warnings or Problems, trigger notifications, and can kick off automatic forensic collection.

Think of it as two filters: an anomaly says "something looks off on one metric"; Signals say "several things are off together, and here is the picture."

## Terminology at a glance {#terminology-at-a-glance}

-   **Violation.** One KPI value that breaches a threshold rule or falls outside its applicable expected range. The violation and the anomaly record are different things, but **Persistence 1** can record an event and open an anomaly on that first violation. Larger values require the configured consecutive count; subsequent events can update the existing anomaly.
-   **Anomaly.** What HEAL opens once a severity level's persistence count of violations is met. There is one anomaly per continuous breach of that KPI: it is updated in place as the breach carries on, and later closes. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).
-   **Event.** A point recorded on an anomaly's timeline — the opening event, update events as a suppression cycle completes or the severity changes, and the close event. Each carries the KPI, instance, value, and baseline. The severity-coloured markers on instance Behaviour charts are breaching *readings*, not events: a reading is marked as soon as it breaches, while an event is recorded only once persistence or a suppression cycle is met, so a run of markers can sit under a single event.
-   **Signal.** A validated group of correlated anomalies raised by the Signal Detector.
-   **Early Warning.** A Signal where services misbehave but entry-point services still meet their SLA — no user impact yet.
-   **Problem.** A Signal where user-facing transactions are affected.
-   **Incident.** The umbrella term for what you triage on the Incidents page — each Signal appears there with an ID, status, and severity.

## NOR vs SOR: two kinds of thresholds {#nor-vs-sor-two-kinds-of-thresholds}

The Event Detector compares KPIs against two ranges.

**NOR (Normal Operating Range).** A dynamic threshold the ML engine (MLE) learns from each KPI's history and keeps updating on a schedule. Data is split into 24 hourly groups, so each hour of the day gets its own upper and lower limits.

**SOR (Static Operating Range).** A fixed high/low range. HEAL can generate one automatically from recent values, or an admin can set it manually in the Control Center.

**Example.** A service's CPU utilization has historically run between 40% and 60% during business hours, so the learned NOR is roughly 40–60%. An admin also sets an 80% SOR ceiling. If CPU climbs to 68%, that is inside the SOR but outside the NOR, so each such reading is a violation. Once those violations accumulate to meet the persistence count, the MLE opens an anomaly, because the behavior is abnormal *for this service at this hour*, long before the static 80% limit is hit.

**Good to know.** HEAL APM early warning works on SOR thresholds; AIOps early warning works on the learned NOR. Anomaly Scores (0–1) are shown only for MLE-generated events, not SOR events.

![Metric graphs with markers for the events recorded on an anomaly, and a tooltip showing the reading's value against its operating range](https://docs.healsoftware.ai/v2.4.1/assets/media/id_aiops_p015_01-r1.png)

## What the ML needs to learn a baseline {#what-the-ml-needs-to-learn-a-baseline}

-   **Sufficient history.** The MLE needs enough KPI history to model each hour of the day reliably.
-   **Consistent data presence.** KPIs should report data roughly 70% of the time or better; sparse metrics produce weak baselines. See [Data Processing Requirements](cfg-data-processing-requirements.md).
-   **Continuous re-learning.** Baselines are not one-time. The MLE refreshes NORs on a schedule, so gradual changes in workload become the new normal instead of permanent noise.

**Newly onboarded services.** Expect fewer, less accurate detections in the first hours to days after onboarding while baselines train. SOR-based detection still works from day one; NOR-based accuracy improves as history accumulates. This is normal.

## How an Early Warning becomes a Problem {#how-an-early-warning-becomes-a-problem}

An Early Warning stays an Early Warning while the trouble is internal. HEAL keeps merging new anomalies from services along the same dependency path into it, and closes it if the metrics return to normal for a set interval.

If the impact spreads until transactions on an **entry-point service** — the user-facing front of the path — are affected, HEAL upgrades the Signal: a **Problem** is created and linked to the original Early Warning, whose status changes to **Upgraded**. That link is your head start — the Early Warning timeline shows where the trouble began before users ever felt it.

Next

-   [Anomaly Detection (AD)](anomaly-detection-ad.md) — the Event Detector in depth.
-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [Signals &amp; Events](user-guide-signals-events.md) — view events and Signals for a service.
