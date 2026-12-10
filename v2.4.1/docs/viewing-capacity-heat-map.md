---
title: "Viewing Capacity Heat Map"
description: "Weekly view of how often capacity KPIs approach their configured limits."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.683Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "61dacfa4-d0b1-4a12-ab29-ca53713c7a97"
---

**Classic HEAL UI** · Requires capacity KPI baselines.

**Interface note:** The screenshots below show the classic interface. In the current interface, historical workload and behavior trends live under **Ai Analysis → Capacity Trend** — see [Viewing Capacity Trend](viewing-capacity-trend.md).

The Capacity Heat Map shows a weekly view of how often application or infrastructure capacity gets close to its configured limits. Only Capacity KPIs feed it. Each Capacity KPI represents a resource limit in the application’s infrastructure or code.

## Open the heat map {#open-the-heat-map}

**1\. Open the Application Summary page.** See [Application Summary](application-summary.md).

**2\. Click View Capacity Heat Map.**

## Capacity KPI categories {#capacity-kpi-categories}

**Infrastructure level.**

-   **CPU.** KPIs for CPU consumption.
-   **Memory.** KPIs for memory consumption.
-   **I/O.** KPIs for I/O levels.

**Application level.**

-   **Application.** KPIs for virtual resources like thread pool, DB connection pool, DB locks, and DB sessions.

![Capacity Heat Map](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a8a5ba23ee_c0af287abc90.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Application name.** The application this heat map is for.

**2\. CF Baseline Timestamp.** The timestamp of the last completed CF baseline. The duration defaults to the number of months covered by the last baseline. Available views: 1, 2, or 3 months. The baseline starts at the displayed date and time and goes back 60 days.

**Heads up.** If a CF baseline ran for 1, 2, or 3 months and a particular month has no data, the application shows zero data for that week.

**3\. Workload Mix.** A combination of transactions of different types. Shows volume growth over selected data points using a stacked bar of the top 10 transactions.

**4\. Bubble size in Capacity KPIs.** The bubble size shows frequency, that is, how often the KPI value approached its maximum limit during the week. Hover any bubble to see five frequency buckets, with the first being the most severe and the last the least.

**5\. Bubble color in Capacity KPIs.** Five shades of red. The darker the shade, the closer the KPI is to its limit.

## Interactions {#interactions}

**1\. Baseline run months.** Hover the information icon to see when the baseline was run.

![Baseline run months tooltip](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b57071c967_89de7d9612e7.png)

**2\. Total volume graph.** Daily total transaction volume. Hover any point for the date and average volume.

![Total volume graph](https://docs.healsoftware.ai/v2.4.1/assets/media/id_5367f74efe_172fb22d7306.png)

**3\. Month selection.** Pick the first, second, or third month relative to the date and time.

![Month selection](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3c891f8713_dec12c6e3eef.png)

**4\. Disabled month.** A month with no MLE baseline is disabled.

![Disabled month](https://docs.healsoftware.ai/v2.4.1/assets/media/id_56de4d0e1c_56de57e65b03.png)

**5\. Bubble selection.** Click any bubble to open a popup with:

-   A list of services for the application. Click any service to open its details.
-   A list of every instance behind that service.
-   A breakdown of heat for each host and component-level capacity KPI for that capacity limit.

![Bubble selection popup](https://docs.healsoftware.ai/v2.4.1/assets/media/id_9d9e787ceb_4ec9b2ffcbdf.png)

**6\. Instance-level bubble.** Hover any bubble at the instance level to see:

-   Service instance name.
-   Host or component-level KPI name.
-   KPI frequency.

![Instance-level bubble hover](https://docs.healsoftware.ai/v2.4.1/assets/media/id_0189cafd6f_ffca45f2e068.png)

**7\. Transaction mix selection.** Pick a transaction mix for one week to drill in. Shows the top 10 transactions in a stacked bar. Hover any transaction to see its average weekly volume and average response time in milliseconds.

![Transaction mix](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b5e799b761_21cef40a48b2.png)

**8\. Workload Mix tooltip.** Hover a partial transaction name in the Workload Mix to see the full name.

![Workload Mix tooltip](https://docs.healsoftware.ai/v2.4.1/assets/media/id_68b322de22_5e115921edcb.png)

**9\. Mix section info icon.** Hover for more details on the mix.

![Mix section info](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ced568444e_1e1e71c29088.png)

**10\. Capacity Categories info icon.** Hover for more details on the categories.

![Capacity Categories info](https://docs.healsoftware.ai/v2.4.1/assets/media/id_95617e3da8_cd16052dc346.png)

Next

-   [Generating Capacity Forecast](generating-capacity-forecast.md) — build a forecast on a growth plan.
-   [Capacity Forecasting](capacity-forecasting/index.md) — full feature walkthrough.
-   [Application Summary](application-summary.md) — application-level drill-down.
