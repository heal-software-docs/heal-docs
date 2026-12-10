---
title: "Generating Capacity Forecast"
description: "Forecast which services a planned transaction growth will affect."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.739Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "a55b7145-d666-4804-8960-c297d6bf9d3f"
---

**HEAL UI** · Requires capacity-forecasting data and MLE results for the selected application.

Capacity Forecasting predicts how a planned growth in transaction volume will affect the services behind an application. Enter a growth plan and a headroom allowance, generate the forecast, and HEAL shows which services will or might be affected, down to each instance and metric.

## Open Capacity Forecasting {#open-capacity-forecasting}

1.  In the left menu, go to **Ai Analysis → Capacity Forecasting**. The page breadcrumb reads **Capacity Planning &gt; Capacity Forecasting**.
2.  Select the **Application**, then the **Application Service** where displayed.

When forecasting data is available, the screen shows the **ML Enabled Forecasting** panel, the transaction table and the **Generate Capacity Forecast** button. If it instead reports no baseline data, the inputs may be absent. Return to [Capacity Trend](viewing-capacity-trend.md) to confirm the intended application and available history, and ask the monitoring administrator to check baseline availability before continuing. An unavailable forecast is not a prediction that capacity is sufficient.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mup45gfm_12tb20bit.png" alt="Capacity Forecasting with numbered callouts for the growth plan, CPU and memory headroom, transaction projections, export and Generate Capacity Forecast controls."><figcaption class="fd-image-caption"><span style="font-size:14px;font-style:italic;letter-spacing:-0.17px;background-color:rgb(250, 250, 248)">The Capacity Forecasting screen: the Application and Application Service pickers, the ML Enabled Forecasting panel, the transaction table and the Generate Capacity Forecast button.</span></figcaption></figure>

What’s on the screen

### ML Enabled Forecasting panel {#ml-enabled-forecasting-panel}

The panel holds the forecast inputs. Click the arrow at its top-right corner to collapse or expand it.

**1\. Enter Growth Plan.** How you enter the expected increase in transaction volume:

-   **Per Transaction.** Set a separate growth percentage for each transaction in the table’s **Projected Growth (%)** column.
-   **OverAll(%).** Apply one growth percentage to every transaction. Set it in the box under the option with **−** and **+**, or type it. The box is unavailable while **Per Transaction** is selected.

**2\. Headroom Allowance.** The share of CPU and memory capacity to keep in reserve for spikes. HEAL applies it as a safety factor of 100% − headroom, so a 40% headroom plans for at most 60% utilization.

-   **CPU Util(%).** CPU headroom, in percent.
-   **Memory Util(%).** Memory headroom, in percent.

Change either value with **−** and **+**, or type it. Both are 50 in the example. For worked CPU and memory sizing, see [MLE Automatic Transaction Trend Prediction](cfg-mle-automatic-transaction-trend-prediction.md).

### Transaction table {#transaction-table}

**3\. Download.** The download icon above the table, at the right, saves the table as an XLSX file with the five columns below.

**4\. Transaction.** The transaction name. Click the sort icon beside the heading to sort the list.

**5\. Current Peak Throughput (tpm).** The transaction’s highest volume in the analysed period, in transactions per minute.

**6\. Analysed growth trend.** A sparkline of the growth trend HEAL calculated for the transaction.

**7\. Projected Growth (%).** The growth to apply to the transaction under a **Per Transaction** plan. Change it with **−** and **+**, or type it.

**8\. Projected Peak Throughput (tpm).** The current peak raised by the projected growth. It equals **Current Peak Throughput** when the growth is 0%, as in the example. For instance, 425 tpm with 20% growth projects 510 tpm.

Projected Growth % = ((Projected Peak Throughput – Current Peak Throughput) \* 100) / Current Peak Throughput

**9\. Generate Capacity Forecast.** The button below the table. It runs the forecast for the growth plan and headroom you set.

## Generate the forecast {#generate-the-forecast}

1.  Under **Enter Growth Plan**, choose **Per Transaction** and set each transaction’s **Projected Growth (%)**, or choose **OverAll(%)** and set one percentage for all transactions.
2.  Under **Headroom Allowance**, set **CPU Util(%)** and **Memory Util(%)**.
3.  Check the **Projected Peak Throughput (tpm)** column. To keep a copy of the plan, click the download icon above the table.
4.  Click **Generate Capacity Forecast**. The **APPLICATION** card appears below the button.

## See which services are affected {#see-which-services-are-affected}

The **APPLICATION** card names the application and counts the services the forecast predicts will be impacted, for example **1 Services predicted as Impactful for this application**.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mup4agqy_hm3sg69zm.png" alt="Generated capacity forecast with the application result row highlighted, showing one service predicted to be impacted and an expand control."><figcaption class="fd-image-caption"><span style="font-size:14px;font-style:italic;letter-spacing:-0.17px;background-color:rgb(250, 250, 248)">The APPLICATION card after the forecast runs: 1 Services predicted as Impactful for this application.</span></figcaption></figure>

Click on the application card to expand it.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mup4eulg_iax3d37at.png" alt="Expanded application forecast showing one affected database service and the Will Affect and Might Affect counts."><figcaption class="fd-image-caption"><span style="font-size:14px;font-style:italic;letter-spacing:-0.17px;background-color:rgb(250, 250, 248)">The expanded APPLICATION card: the Will Affect and Might Affect legend counts services, and each chip is one impacted service.</span></figcaption></figure>

-   **Legend.** **Will Affect** and **Might Affect**, each followed by the number of services in that state. The example shows **Will Affect 1** and **Might Affect 0**.
-   **Service chips.** One chip per impacted service, colored by its state.

Click a service chip to open its **Forecasting Result**.

## Read the Forecasting Result {#read-the-forecasting-result}

The **Forecasting Result** panel opens on the right for the selected service.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mup4xi2a_gx0dzy71f.png" alt="Forecasting Result panel showing an instance-by-metric heat map, All and Problematic filters, export controls, and the Will Affect, Might Affect, Ok and NA legend."><figcaption class="fd-image-caption"><span style="font-size:14px;font-style:italic;letter-spacing:-0.17px;background-color:rgb(250, 250, 248)">The Forecasting Result panel in the All view: every instance and metric of the service, colored Will Affect, Might Affect, Ok or NA.</span></figcaption></figure>

**1\. Download.** The icon at the top of the panel downloads the forecasting result.  
**2\. SERVICE.** The service name, with a dot in its state color. The download icon beside it downloads that service’s result.  
**3\. All | Problematic.** **All** shows every instance and metric of the service. **Problematic** shows only the instances and metrics with at least one **Will Affect** or **Might Affect** cell. The selected option is highlighted.  
**4\. Legend.** The four cell states, explained below.  
**5\. Heat map (Instances/Metrics).** One row per instance of the service, and a cluster can appear as its own row. One column per metric, with the metric names running vertically. Each cell is colored by its state.  

### Legend {#legend}

| Color | State | Meaning |
| --- | --- | --- |
| Red | **Will Affect** | The planned growth is predicted to affect the infrastructure. |
| Amber | **Might Affect** | The planned growth may affect the infrastructure. |
| Green | **Ok** | Not predicted to be affected. |
| Grey | **NA** | Not applicable: KPI is not mapped to that instance. |

The **APPLICATION** card counts services in the first two states. The heat map colors every cell with one of all four.

### Problematic view {#problematic-view}

<figure style="text-align:center;margin:16px 0 24px"><img decoding="async" src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-fc241-result-problematic.png" alt="The Forecasting Result panel in the Problematic view: only the rows and columns with a Will Affect or Might Affect cell." style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"></figure>

In the example, **CPU Usage** will be affected on Instance 3 and Instance 4, and **Memory Util** might be affected on Instance 1 and Instance 2. Every other cell is **Ok** or **NA**, so **Problematic** drops the Cluster row and the Physical Reads, Physical Writes, CPU Util and Load Average columns.

Hover over a cell for the metric’s details. See [KPI in Heat Map](cfg-kpi-in-heat-map.md).

Next

-   [KPI in Heat Map](cfg-kpi-in-heat-map.md) — the details behind a heat-map cell.
-   [MLE Automatic Transaction Trend Prediction](cfg-mle-automatic-transaction-trend-prediction.md) — how headroom sizes CPU cores and memory.
-   [Viewing Capacity Trend](viewing-capacity-trend.md) — the history behind the forecast.
-   [Benefits and Features](benefits-and-features.md) — why this matters.
