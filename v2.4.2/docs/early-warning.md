---
title: "Early Warning"
description: "How HEAL detects abnormal service behavior before users are affected."
reading_time: 2
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T07:53:18.038Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "092ab4ed-e6a4-467d-92ec-dab35d0e379b"
---

HEAL's machine-learning models learn a Normal Operating Range (NOR) for every KPI from its historical behavior, so deviations are detected before they turn into user impact. An Early Warning catches patterns that may lead to a service outage: HEAL raises one when a service starts behaving abnormally but the entry-point services are still inside their SLA. The point is to act before users feel anything.

**Which Early Warning is this?** This page covers ML-based early warnings raised from learned NOR baselines. For admin-configured static-threshold (SOR) early warnings in HEAL APM, see [HEAL APM — Early Warning](heal-apm-early-warning.md).

## When an Early Warning fires {#when-an-early-warning-fires}

-   A metric breaches its Normal Operating Range (NOR).
-   Transaction volume or request count deviates significantly from historical patterns.

## View Early Warnings {#view-early-warnings}

**1\. Log in to the HEAL UI** and click the Incidents icon in the left-hand menu. The Incidents page opens.

![Incidents page](https://docs.healsoftware.ai/v2.4.2/assets/media/id_256b9cb59d_1a605b5b7613-r1.png)

**2\. Pick a service and a time duration** from the dropdowns.

**3\. Filter** by application, service, type, status, or severity.

**4\. Read the Incidents Summary.**

-   **Open events.** Total open events broken into Problem, Early Warning, and Info.
-   **Closed events.** Total closed events broken into Problem, Early Warning, and Info.
-   **Upgraded.** Total Early Warnings that have escalated to Problem incidents.

**5\. Use the incident list** below the summary. Each row shows event ID, occurrence time, status, severity, application, service, event count, last updated time, and end time.

**Tip.** Incident IDs that start with `E` are Early Warnings. That makes them easy to spot in the list.

## The Upgraded status {#the-upgraded-status}

An Early Warning is marked **Upgraded** when the impact it predicted reaches user-facing services — at that point HEAL escalates it to a Problem incident, and the original Early Warning stays linked so you can trace how the issue developed. To read the full report behind an Early Warning, see [View Early Warning Report](view-early-warning-report.md).

Configure detection and alerts

-   [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md) — tune how events are detected and grouped.
-   [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — set the Low, Warning, and Critical conditions for service KPIs.
-   [Set your signal notification preferences](mltg-set-notification-preferences.md) — set who gets notified, and how.

Next

-   [View Early Warning Report](view-early-warning-report.md) — read the full report behind a warning.
-   [How Detection Works](aiops-how-detection-works.md) — the pipeline from KPIs to Signals.
-   [Incident Details](incident-details.md) — open one incident.
