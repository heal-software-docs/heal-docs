---
title: "Capacity Forecasting"
description: "Forecast capacity metric trends to plan infrastructure ahead of demand."
heal_count: 5
---

Capacity Forecasting predicts resource usage trends and infrastructure needs from historical behavior. You can forecast manually with your own growth assumptions or let the Machine Learning Engine (MLE) do it for you — this page explains what each capability offers and where to find it.

**Prerequisites.** Capacity Forecasting needs baselining to be complete and roughly 70% data presence for the selected duration. See [Data Processing Requirements](../cfg-data-processing-requirements.md).

## Capacity Trend {#capacity-trend}

Use the Capacity Trend page to see historical service behavior and usage trends. Open **Capacity Planning &gt; Capacity Trend**, pick the **Application**, **Service**, and **Duration**, and view transaction trends alongside behavior metrics such as:

-   Heap memory usage
-   Non-heap memory usage
-   CPU utilization
-   Disk I/O

![Capacity Trend metrics view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b75a0e70a6_70f86f6cc972.jpg)

**Tip.** Hover any point in the graph to see the metric value, transaction details, and timestamp.

## Behavior metric {#behavior-metric}

Clicking a behavior KPI — for example **Heap Memory Usage** in the Memory section — opens a frequency view of that KPI: the values observed over the selected duration are grouped into buckets, and the chart shows how often the KPI landed in each bucket. This distribution tells you where the KPI normally sits and how often it strays toward its upper range — a distribution skewed toward high buckets signals a capacity risk even if the average looks healthy. Hover any point for the exact value and timestamp; the bucketing recalculates when you switch instances.

![Behavior metric event bucketing](https://docs.healsoftware.ai/v2.3.4/assets/media/id_14542fa502_1dd73d77eb5e.jpg)

## Generate a Capacity Forecast {#generate-a-capacity-forecast}

Manual forecasting gives you full control over the growth assumptions: you build a workload mix (top taxing transactions for a week, or top transactions stressing a chosen capacity KPI), set a percentage growth plan per transaction or overall, and generate a forecast heat map that compares current values against projected values for each metric and instance. See [Generating Capacity Forecast](../generating-capacity-forecast.md) for the full step-by-step.

![Capacity Forecast heat map](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0f67ca80c6_d2697ae0a8f9.png)

For what the heat-map colors mean, see [Viewing Capacity Heat Map](../viewing-capacity-heat-map.md).

## Use the MLE for auto-forecasting {#use-the-mle-for-auto-forecasting}

If you would rather not guess growth numbers, switch on the **MLE Detection** toggle and pick only a **Duration**: the MLE predicts growth for each transaction from historical throughput, estimates future throughput, and loads the same capacity forecast heat map automatically. It is the fastest way to a defensible forecast when you have no planned workload change in mind. The toggle and its options are covered in the [full step-by-step](../generating-capacity-forecast.md).

Next

-   [Generating Capacity Forecast](../generating-capacity-forecast.md) — full step-by-step for manual and MLE forecasts.
-   [Viewing Capacity Heat Map](../viewing-capacity-heat-map.md) — reading the heat-map colors and weekly trend.
-   [Capacity Forecasting Benefits and Features](../benefits-and-features.md) — why this matters.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>5 articles</span></div><div class="heal-category-links"><a href="../benefits-and-features/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Benefits and Features</span></a><a href="../viewing-capacity-heat-map/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Viewing Capacity Heat Map</span></a><a href="../cfg-kpi-in-heat-map/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>KPI in Heat Map</span></a><a href="../generating-capacity-forecast/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Generating Capacity Forecast</span></a><a href="../cfg-mle-automatic-transaction-trend-prediction/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>MLE Automatic Transaction Trend Prediction</span></a></div></section></nav>
