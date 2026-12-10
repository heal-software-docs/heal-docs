---
title: "Anomaly Detection"
description: "How HEAL learns each KPI's normal range and flags deviations."
reading_time: 1
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.352Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "13724147-9651-4c71-afcd-2832347c17ba"
---

Anomaly Detection (AD) finds KPI behavior that drifts from what is normal. The services and components HEAL monitors emit large volumes of KPIs, such as response times, error rates and resource utilization, so HEAL learns the normal behavior of each KPI and flags deviations for you.

## How it works {#how-it-works}

-   **Learned baseline.** HEAL’s ML models learn a Normal Operating Range (NOR) from each KPI’s history and keep refining it.
-   **Static thresholds.** Administrators can also set a Static Operating Range (SOR) with Low, Warning and Critical thresholds.
-   **Anomalies.** An anomaly opens when a KPI stays outside its range for the configured persistence count.
-   **Learning period.** A baseline needs roughly 70% data presence across the learning window. Until it is ready, expect no NOR-based anomalies for that KPI.

## Where you see it {#where-you-see-it}

Anomalies appear as markers on the metric charts of the incident page. Click one to open its event details, with forensic details.

Next

-   [Anomaly Detection](anomaly-detection-ad.md) in the User Guide — the screens and steps.
