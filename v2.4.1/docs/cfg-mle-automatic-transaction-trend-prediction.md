---
title: "MLE Automatic Transaction Trend Prediction"
description: "ML-enabled forecasting, the growth formula and headroom sizing."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.660Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "6000e199-5309-4bf5-b92a-b011f433d1d5"
---

**HEAL UI** · Requires capacity-forecasting data and MLE results for the selected application.

## MLE Automatic Transaction Trend Prediction {#mle-automatic-transaction-trend-prediction}

Capacity forecasting runs on HEAL’s Machine Learning Engine (MLE). In v2.4.1 it is built into the Capacity Forecasting screen: the forecast inputs sit in the **ML Enabled Forecasting** panel, and the **Analysed growth trend** column shows the growth trend calculated for each transaction. Enter the growth plan and the headroom allowance, then click **Generate Capacity Forecast**. For the full walkthrough, see [Generating Capacity Forecast](generating-capacity-forecast.md).

Earlier versions of this screen had an **MLE detection** toggle with a **Duration** picker and an **Apply** button. The v2.4.1 screen opens directly with the **ML Enabled Forecasting** panel.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-fc241-inputs.png" alt="The ML Enabled Forecasting panel holds the growth plan (Per Transaction or OverAll(%)) and the Headroom Allowance (CPU Util(%) and Memory Util(%))." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The projected growth for the transactions is calculated as follows:

```bash
Projected Growth % = ((Projected Peak Throughput – Current Peak Throughput)*100)/Current Peak Throughput
```

### CPU Core and Memory Allocation Projections {#cpu-core-and-memory-allocation-projections}

Use the **Headroom Allowance** to project the CPU cores and memory each host in a service needs for the planned workload.

Headroom works as a safety factor: **safety factor = 100% − Headroom %**, the highest utilization to plan for. A 15% headroom, for example, caps planned utilization at 85% and leaves room for occasional spikes. The required capacity is the current load divided by the safety factor.

1.  In the **ML Enabled Forecasting** panel, set **CPU Util(%)** and **Memory Util(%)** under **Headroom Allowance**.
2.  Enter the growth plan and click **Generate Capacity Forecast**.
3.  Open a service’s **Forecasting Result** and hover over an instance’s cell to view the projected value.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-fc241-result-all.png" alt="The Forecasting Result for one service. Hover over a cell to view the projected value." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### CPU Core Projections {#cpu-core-projections}

-   **Current:** 6 cores at 70% utilization, a workload of 6 × 70 = 420 units.
-   **Target:** 60% utilization (a 40% headroom).
-   **Required cores:** 420 ÷ 60 = **7 cores**, each carrying the same workload at 60%.

#### Memory Utilization Projections {#memory-utilization-projections}

-   **Current:** 110 GB in use, which is 110% of a 100 GB allocation.
-   **Target:** 80% utilization (a 20% headroom).
-   **Required memory:** (80/100) × X = 110 GB, so X = 110 ÷ 0.8 = **137.5 GB**.
