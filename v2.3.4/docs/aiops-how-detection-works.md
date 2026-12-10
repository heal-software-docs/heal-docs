---
title: "How HEAL AIOps Detection Works"
description: "How the Event and Signal Detectors turn KPI anomalies into incidents."
reading_time: 4
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.892Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "aa32c7eb-afe2-4562-92ba-4e5e3ee60584"
---

HEAL AIOps turns raw monitoring metrics into a short list of incidents you can act on. Two machine-learning stages do the work: the Event Detector finds anomalous KPI behavior, and the Signal Detector correlates those anomalies into Signals that appear on the **Incidents** page.

This article explains the pipeline end to end, defines the terms you will meet everywhere else in this section, and sets expectations for how the ML baselines are trained.

## The detection pipeline {#the-detection-pipeline}

KPI data → Event Detector → Events → Signal Detector → Signals

1.  Agents continuously send KPI data — CPU, memory, disk, response times, request volumes — to the HEAL platform.
2.  The **Event Detector** checks each KPI against its learned baseline and any configured thresholds. When a value falls outside the expected range, it raises an **event**.
3.  The **Signal Detector** validates and correlates events across KPIs, instances, and services. When related events form a meaningful pattern, it raises a **Signal**.
4.  Signals surface on the **Incidents** page (Signals tab) as Early Warnings or Problems, trigger notifications, and can kick off automatic forensic collection.

Think of it as two filters: events say "something looks off on one metric"; Signals say "several things are off together, and here is the picture."

## Terminology at a glance {#terminology-at-a-glance}

-   **Anomaly.** A KPI value outside its expected range — the red dots on metric graphs.
-   **Event.** An anomaly the Event Detector has recorded, with the KPI, instance, value, and baseline attached.
-   **Signal.** A validated group of correlated events raised by the Signal Detector.
-   **Early Warning.** A Signal where services misbehave but entry-point services still meet their SLA — no user impact yet.
-   **Problem.** A Signal where user-facing transactions are affected.
-   **Incident.** The umbrella term for what you triage on the Incidents page — each Signal appears there with an ID, status, and severity.

## NOR vs SOR: two kinds of thresholds {#nor-vs-sor-two-kinds-of-thresholds}

The Event Detector compares KPIs against two ranges.

**NOR (Normal Operating Range).** A dynamic threshold the ML engine (MLE) learns from each KPI's history and keeps updating on a schedule. Data is split into 24 hourly groups, so each hour of the day gets its own upper and lower limits.

**SOR (Static Operating Range).** A fixed high/low range. HEAL can generate one automatically from recent values, or an admin can set it manually in the Control Center.

**Example.** A service's CPU utilization has historically run between 40% and 60% during business hours, so the learned NOR is roughly 40–60%. An admin also sets an 80% SOR ceiling. If CPU climbs to 68%, that is inside the SOR but outside the NOR — the MLE raises an event because the behavior is abnormal *for this service at this hour*, long before the static 80% limit is hit.

**Good to know.** HEAL APM early warning works on SOR thresholds; AIOps early warning works on the learned NOR. Anomaly Scores (0–1) are shown only for MLE-generated events, not SOR events.

![Metric graphs with red dots marking anomalies and a tooltip showing the anomaly value against its operating range](https://docs.healsoftware.ai/v2.3.4/assets/media/id_aiops_p015_01-r1.png)

## What the ML needs to learn a baseline {#what-the-ml-needs-to-learn-a-baseline}

-   **Sufficient history.** The MLE needs enough KPI history to model each hour of the day reliably.
-   **Consistent data presence.** KPIs should report data roughly 70% of the time or better; sparse metrics produce weak baselines. See [Data Processing Requirements](cfg-data-processing-requirements.md).
-   **Continuous re-learning.** Baselines are not one-time. The MLE refreshes NORs on a schedule, so gradual changes in workload become the new normal instead of permanent noise.

**Newly onboarded services.** Expect fewer, less accurate detections in the first hours to days after onboarding while baselines train. SOR-based detection still works from day one; NOR-based accuracy improves as history accumulates. This is normal.

## How an Early Warning becomes a Problem {#how-an-early-warning-becomes-a-problem}

An Early Warning stays an Early Warning while the trouble is internal. HEAL keeps merging new events from services along the same dependency path into it, and closes it if the metrics return to normal for a set interval.

If the impact spreads until transactions on an **entry-point service** — the user-facing front of the path — are affected, HEAL upgrades the Signal: a **Problem** is created and linked to the original Early Warning, whose status changes to **Upgraded**. That link is your head start — the Early Warning timeline shows where the trouble began before users ever felt it.

Next

-   [Anomaly Detection (AD)](anomaly-detection-ad.md) — the Event Detector in depth.
-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [Signals &amp; Events](user-guide-signals-events.md) — view events and Signals for a service.
