---
title: "Viewing ML Insights in Signal Reports"
description: "See the top ten metrics for services in a Problem or Early Warning report."
reading_time: 1
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:35.293Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f66ac00d-ecde-44ac-beaf-373024e6d545"
---

**Classic HEAL UI**

ML Insights inside an Early Warning or Problem report shows the top ten most important metrics for the services on the timeline.

**Screenshot context.** These captures illustrate the ML Insights controls. Their report headers use earlier severity labels Severe and Default. In v2.4.1, read severity as **Low**, **Warning** or **Critical**; see [Signal Severity, Status &amp; Filters](navigating-signal-tab-signal-severity.md).

## View ML Insights {#view-ml-insights}

In the Early Warning or Problem report, click **ML Insights**. HEAL lists the top ten metrics tied to the services in the timeline.

![ML Insights inside a signal report](https://docs.healsoftware.ai/v2.4.1/assets/media/id_5a05fe78a6_54ccfd35adc3-r1.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Metric.** Name of the key performance metric.

**2\. Instance / Transaction Name.** The instance or transaction the metric belongs to.

**3\. Service.** The service the metric belongs to.

**4\. Last Violation.** When the most recent violation happened.

**5\. Value.** Actual and expected values at the time of the last violation.

## No significant metrics {#no-significant-metrics}

If no significant metrics are linked to the services on the timeline, HEAL shows this view.

![No significant metrics view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_75adde5b4c_b27c65d5c31b-r1.png)

Next

-   [Viewing MLE Insights Dashboard](viewing-mle-insights-dashboard.md) — the standalone ML Insights dashboard.
-   [Root Cause Analysis](using-the-root-cause-walk.md) — trace the cause of a signal.
-   [View Solution Recommendation](view-solution-recommendation.md) — suggested fixes.
