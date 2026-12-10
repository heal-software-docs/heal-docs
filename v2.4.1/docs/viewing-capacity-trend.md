---
title: "Viewing Capacity Trend"
description: "View historical service behavior and usage trends over time."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.312Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fc4aa8a4-1c1a-4a0c-b0db-9afed696dd50"
---

**HEAL UI** · Requires capacity and workload history for the selected application.

Use the Capacity Trend page to view the historical behavior of services and their usage trends — the transaction volumes an application has carried and how its behavior metrics tracked alongside them.

## Open Capacity Trend {#open-capacity-trend}

Go to **Ai Analysis → Capacity Trend** in the left menu.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-trend-menu.png" alt="Left navigation showing Capacity Trend and Capacity Forecasting beside the Capacity Planning page" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Capacity Trend under the Ai Analysis menu; the page is headed Capacity Planning.</figcaption></figure>

## Select the scope {#select-the-scope}

If the page reports no data or no baseline, confirm the application and selected duration. Compare the available transaction history and ask the monitoring administrator to check collection and baseline availability. Continue to the chart steps below only when data is present.

Select your **Application** and **Duration**, and select **Application Service** if that picker is displayed. Then pick a service from the tabs across the top. The Transactions chart shows the volume trend for the selected service over the chosen period; the Behaviour section below it groups the service's behavior metrics into **CPU**, **Disk\_IO**, **Memory** and **Others** tabs, covering metrics such as Heap Memory Usage, Non-Heap Memory Usage, CPU Utilization and Disk I/O.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-trend-select.png" alt="Capacity Trend page with Application, Application Service and Duration selectors and the Transactions chart" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Pick the application, service and duration; the transaction trend and behavior strips load below.</figcaption></figure>

**Tip:** Hover over any point in the graph to see metric values, transaction details, and timestamps.

## Behaviour metrics and bucketing {#behaviour-metrics-and-bucketing}

Each behavior strip shows one instance per row, with color gradients visualizing the metric's value ranges over time — each shade corresponds to a specific range of metric values.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-trend-behaviour.png" alt="Capacity Trend behaviour section with per-instance colour-gradient strips for the CPU Util metric" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Per-instance behavior strips; darker shades mark higher value ranges.</figcaption></figure>

Click a behavior KPI (for example, **Heap Memory Usage** under the Memory tab) to display its events-bucketing view. Based on the instance's values, bucketing and frequency data is displayed: hover over a point to see the day, the instance, and how the readings distribute across the value buckets.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-trend-bucketing.png" alt="Behaviour strip hover pop-up showing the day, the instance, and frequency percentages across value buckets" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Hovering a behavior bucket shows the frequency distribution across value ranges for that day.</figcaption></figure>

Next

-   [Generating Capacity Forecast](generating-capacity-forecast.md) — build a forecast on a growth plan.
-   [MLE Automatic Transaction Trend Prediction](cfg-mle-automatic-transaction-trend-prediction.md) — let MLE forecast for you.
-   [Benefits and Features](benefits-and-features.md) — why this matters.
