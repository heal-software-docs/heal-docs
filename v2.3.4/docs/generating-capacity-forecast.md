---
title: "Generating Capacity Forecast"
description: "Pick a workload mix and growth plan to see how capacity KPIs trend at projected volume."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.688Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5fd2f59e-d03b-45fb-9abd-7f6e52fcc4f4"
---

Generate a Capacity Forecast for an application by picking a workload mix and entering a growth plan. The forecast shows how the application’s capacity KPIs will trend at the projected volume.

## Open the forecast generator {#open-the-forecast-generator}

**1\. Open the Application Summary page.** See [Application Summary](application-summary.md).

**2\. Click Generate Capacity Forecast** in the Growth Plan-Based Forecast section.

![Generate Capacity Forecast screen](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1303d8dd96_9a8b41f795b2.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Select Workload Mix.** Two ways to build the mix:

-   **From a Week.** Lists the top “taxing” transactions for the selected week.
-   **For a Capacity Metric.** Lists the top transactions putting the most stress on the selected Capacity KPI.

**2\. Enter Growth Plan.** Enter a growth plan for any listed transaction, or set an overall percentage increase for all transactions.

**3\. Transaction.** The list updates based on the selected Workload Mix. If workload data is unavailable, you see the instances in the transactions instead.

**4\. Peak Throughput.** The highest transaction volume in the analyzed period.

**5\. Analysed Growth Trend.** A sparkline of the daily volume of each transaction for the selected week.

**6\. Growth Plan.** A slider that goes up to 1000 percent.

**7\. Projected Peak Throughput.** Calculated from the current volume and the projected percentage increase.

**8\. Generate Capacity Forecast.** Click **Generate Capacity Forecast for this Growth Plan** to load the heat map.

**9\. Allow MLE to identify transactions automatically.** Switch on to let the MLE classify and pick transactions for you.

## Generate the forecast {#generate-the-forecast}

**1\. Click Generate Capacity Forecast for this Growth Plan.** The Capacity Forecast heat map loads at the bottom of the screen.

### Download the forecast {#download-the-forecast}

Click the download icon to save the details as an XLSX file with these columns:

-   Transaction
-   Current Peak Throughput (tpm)
-   Analysed Growth Trend
-   Projected Growth (%)
-   Projected Peak Throughput (tpm)

![Generated Capacity Forecast](https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg)

## KPI in the heat map {#kpi-in-the-heat-map}

Hover any KPI in the heat map to see:

-   **Instance Name.** The instance the KPI is for.
-   **KPI Name.** The metric name.
-   **Current Value.** The current value of the metric.
-   **Projected Value.** The projected value at the planned growth.
-   Projected Peak Throughput (tpm)

![KPI hover in the heat map](https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg)

## MLE automatic transaction trend prediction {#mle-automatic-transaction-trend-prediction}

By default, the **Allow MLE to identify transactions automatically** slider is off, so you set the transaction volume yourself in the **Projected Growth** column.

Switch the slider on and the MLE predicts the transaction trend for you and forecasts the Peak Throughput automatically.

**Projected growth formula.**

Projected Growth % = ((Projected Peak Throughput – Current Peak Throughput) \* 100) / Current Peak Throughput

### Forecast duration {#forecast-duration}

-   On the Capacity Forecast screen, open the **Forecast Duration** dropdown.
-   Pick a duration up to 1 year.
-   The MLE predicts the percentage growth for the transaction from historical trends, scaled to the duration you selected.

![Forecast duration selector](https://docs.healsoftware.ai/v2.3.4/assets/media/id_7e725b9112_065977e473d2.png)

Next

-   [Viewing Capacity Heat Map](viewing-capacity-heat-map.md) — weekly capacity trend.
-   [Capacity Forecasting](capacity-forecasting/index.md) — full feature walkthrough.
-   [Benefits and Features](benefits-and-features.md) — why this matters.
