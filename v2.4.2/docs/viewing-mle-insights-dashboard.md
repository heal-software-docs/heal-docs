---
title: "Viewing the ML Insights Dashboard"
description: "Rank and compare the most relevant metrics for an account or application."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.495Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a7bd2bc3-126b-4a3f-9ff5-d518c28e8938"
---

**Classic HEAL UI** · Requires MLE results for the selected scope.

The Machine Learning Engine (MLE) finds the most important metrics for an account or application. The **ML Insights** dashboard shows them in a graph and ranks them using a relevance score.

**Not the same as ML Insights in a signal report.** This dashboard is the account- or application-wide **ML Insights** tab that ranks your most important metrics. The ML Insights view inside a Problem or Early Warning report is scoped to that one signal — see [View ML Insights](view-ml-insights.md).

## How relevance is calculated {#how-relevance-is-calculated}

The MLE computes two scores from the past 30 days, both normalized between 0 (least important) and 1 (most important).

**Impact score.** The likelihood (conditional probability) that a metric causes a problem signal when the MLE detects a violation in its value.

**Significance score.** How often variations in the metric value lead to an event.

**Relevance score formula.**

if Impact Score &gt; 0:  
Relevance Score = 1 + Impact Score  
else:  
Relevance Score = Significance Score

**Relevance ranges from 0 to 2.** When a metric has impact, its relevance is `1 + impact score` (1 to 2); when it has no impact, relevance equals its significance score (0 to 1). Higher relevance means the metric matters more, so metrics that drive problems always rank above metrics that are merely significant.

## Open ML Insights {#open-ml-insights}

Click **ML Insights** in the top navigation. Services and instances are sorted by relevance score (highest first), so the dropdowns default to the most relevant entries.

![ML Insights dashboard](https://docs.healsoftware.ai/v2.4.2/assets/media/id_4b2a9c6aba_e7025d4b86e8.png)

## View top metrics {#view-top-metrics}

Pick the application, service, and one or more instances, then click **Apply**. HEAL shows the top 10 most important metrics for the selection. Each instance is one pod, with the top 10 behavior metrics shown per instance plus the top 10 workload metrics.

![Top metrics view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a32a95d3da_bfbcb4baea27.png)

## Workload metrics {#workload-metrics}

Hover any workload metric section for details.

**Total Volume.** Top five successful transactions with the highest impact value.

**Response Time.** Top five transactions with the highest response time and impact value.

**Failed Volume.** Top five failed transactions with the highest impact value.

**Slow Volume.** Top five slow transactions with the highest impact value.

**Slow Percentage.** Top five transactions with the highest slowness percentage and impact value.

![Workload metric detail](https://docs.healsoftware.ai/v2.4.2/assets/media/id_46f17a2796_8b86d7cd9d9b.png)

## Behavior metrics {#behavior-metrics}

Hover any behavior metric section in an instance pod to see the number of violations, events, and problems linked to that metric.

![Behavior metric detail](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f9414e0d82_c2f616b9c492.png)

## No high-impact metrics {#no-high-impact-metrics}

If the selected instances have no high-impact metrics, the dashboard shows this view.

![No high-impact metrics view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_8e47d6f77f_4781c659639e.png)

Next

-   [The Reports Tab](reports-tab-overview.md) — generate, download, and email reports.
-   [View ML Insights](view-ml-insights.md) — the Signal tab's ML Insights view.
-   [Navigating Signal Tab](signals-list/index.md) — problems and early warnings.
