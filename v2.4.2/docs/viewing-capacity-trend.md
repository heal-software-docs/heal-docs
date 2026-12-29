---
title: "Viewing Capacity Trend"
description: "View historical service behavior and usage trends over time."
reading_time: 2
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T07:44:03.705Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1c422eea-30df-40ad-ab37-7c4f8577a659"
---

**HEAL UI** · Requires capacity and workload history for the selected application.

Use the Capacity Trend page to view the historical behavior of services and their usage trends — the transaction volumes an application has carried and how its behavior metrics tracked alongside them.

## Open Capacity Trend {#open-capacity-trend}

Go to **Ai Analysis → Capacity Trend** in the left menu.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-cap-trend-menu.png" alt="The Ai Analysis menu with Capacity Trend and Capacity Forecasting. Capacity Trend is highlighted."><figcaption class="fd-image-caption">Capacity Trend in the Ai Analysis menu</figcaption></figure>

## Select the scope {#select-the-scope}

If the page reports no data or no baseline, confirm the application and selected duration. Compare the available transaction history and ask the monitoring administrator to check collection and baseline availability. Continue to the chart steps below only when data is present.

Select your **Application** and **Duration**, and select **Application Service** if that picker is displayed. Then select a service in the list on the left. If the list is long, scroll down in it. The Transactions chart shows the volume trend for the selected service over the chosen period; the Behaviour section below it groups the service's behavior metrics into **CPU**, **Disk\_IO**, **Memory** and **Others** tabs, covering metrics such as Heap Memory Usage, Non-Heap Memory Usage, CPU Utilization and Disk I/O.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-cap-trend-services.png" alt="The Capacity Trend page. The services of the application are listed on the left, and the charts of the selected service are on the right."><figcaption class="fd-image-caption">The services of the application, listed on the left</figcaption></figure>

**Tip:** Hover over any point in the graph to see metric values, transaction details, and timestamps.

## Behaviour metrics and bucketing {#behaviour-metrics-and-bucketing}

Each behavior strip shows one instance per row, with color gradients visualizing the metric's value ranges over time — each shade corresponds to a specific range of metric values.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-cap-trend-behaviour.png" alt="The Behaviour section with one row for each instance and one square for each day. Darker squares mark higher values."><figcaption class="fd-image-caption">The behavior of a metric, with one row for each instance</figcaption></figure>

Click a behavior KPI (for example, **Heap Memory Usage** under the Memory tab) to display its events-bucketing view. Based on the instance's values, bucketing and frequency data is displayed: hover over a point to see the day, the instance, and how the readings distribute across the value buckets.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-cap-trend-bucketing.png" alt="The pop-up of one day, with the day, the instance and the frequency of the values in each range in percent."><figcaption class="fd-image-caption">The frequency of the values on one day</figcaption></figure>

Next

-   [Generating Capacity Forecast](generating-capacity-forecast.md) — build a forecast on a growth plan.
-   [MLE Automatic Transaction Trend Prediction](cfg-mle-automatic-transaction-trend-prediction.md) — let MLE forecast for you.
-   [Benefits and Features](benefits-and-features.md) — why this matters.
