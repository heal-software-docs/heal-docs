---
title: "MLE Automatic Transaction Trend Prediction"
description: "Let MLE automatically predict transaction trends instead of entering volumes manually."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.867Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "4d875f44-d49d-469a-bc5f-38a0c2d7aba6"
---

## MLE Automatic Transaction Trend Prediction {#mle-automatic-transaction-trend-prediction}

By default, the Allow MLE to identify transactions Automatically slider is disabled requiring you to manually adjust the slider in the Projected Growth column to input the transaction volume.

However, if you enable this slider, MLE automatically predicts the transaction trend, eliminating the need for manual input. MLE also automatically forecasts the Peak Throughput for the transactions.

The projected growth for the transactions is calculated as follows:

```bash
Projected Growth % = ((Projected Peak Throughput – Current Peak Throughput)*100)/Current Peak Throughput
```

### Selecting the Forecast Duration {#selecting-the-forecast-duration}

On the Capacity Forecast screen, you can find a dropdown menu labeled “Forecast Duration”. Click on the dropdown to view the available durations.

Select your desired duration, with options available up to 1 year (based on the duration you select, MLE automatically predicts the percentage growth for the transaction using historical trends).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/capforecast-p028-01.png" alt="Capacity Forecast For Application screen with the Forecast Duration dropdown open showing available durations" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Selecting the Forecast Duration from the dropdown on the Capacity Forecast screen.</figcaption></figure>

### CPU Core and Memory Allocation Projections {#cpu-core-and-memory-allocation-projections}

To project the number of CPU cores and memory required for each host within a service to meet workload demands.

**1.** In the Capacity Forecast For Application screen, the Headroom Allowance setting is available as in the below screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg" alt="Capacity Forecast For Application screen highlighting the Headroom Allowance settings for CPU Util (%) and Mem Util (%)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Headroom Allowance settings on the Capacity Forecast For Application screen.</figcaption></figure>

#### Headroom Allowance {#headroom-allowance}

The Headroom allowance can set values for the following:

-   CPU Util (%)
-   Mem Util (%)

The “**Headroom allowance**” parameter seen in the UI is essentially based on the concept of a safety factor (the safety factor is calculated as, 100% - Headroom%).

**2.** Click on the Generate Capacity Forecast for this Growth Plan in the below screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/capforecast-p029-01.png" alt="Capacity Forecast For Application screen showing the Headroom Allowance configuration and the Generate Capacity Forecast for this Growth Plan button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Generating the Capacity Forecast for the Growth Plan with the configured Headroom Allowance.</figcaption></figure>

**3.** The data is obtained as in the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg" alt="Capacity Forecast screen showing the transaction list with projected throughput and the Capacity Forecast heat map for required cores" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Capacity Forecast results with the projected CPU core data and heat map.</figcaption></figure>

#### CPU Core Projections {#cpu-core-projections}

**Incorporating Safety Factor**: A predetermined percentage used to provide additional capacity beyond the expected workload to accommodate variability.

Adjust the total workload by dividing by the safety factor to determine the required number of cores.

**For Example:**

Utilization Level: 70%

Current Cores: 6 (c1 through c6, each at 70% utilization)

Total Workload: 420 units (calculated as 6 cores \* 70 units per core)

**Desired Utilization level**: Reduce to 60%

**Calculation for Required Cores:**

**Analogy**: Determine the number of workers (cores) needed if each works at 50% efficiency to complete the same workload.

**Method**: Distribute the same 420 units of work equally among X cores to achieve 50% utilization per core.

**Result**: 420/60=7. Hence 7 cores are required to maintain the desired workload with reduced CPU utilization.

Hover over the instance level to view the projected value.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg" alt="Capacity Forecast screen with the heat map and a hover pop-up showing the projected CPU core value at the instance level" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Hovering over the instance level to view the projected CPU core value.</figcaption></figure>

### Memory Utilization Projections {#memory-utilization-projections}

Setting a Safety Factor:

-   **Safety Factor**: 85% CPU usage is the upper limit.
-   **Objective**: Ensure sufficient headroom (15% in this case) to handle occasional workload spikes.
-   **Projections**: If a user wishes to keep CPU usage below 85%, the calculation must determine the appropriate number of CPU cores to allocate based on the adjusted safety factor.

**For Example:** Current Scenario,

-   **Utilization**: 110% of 100 GB RAM, equivalent to 110 GB.
-   **Safety Factor**: 80% (Desired maximum utilization level to not exceed).
-   **Objective**: Calculate the necessary memory allocation to not exceed 80% utilization.

**Calculation:**

**Formula**: (80/100) \* X GB = 110 GB

**Solving for X**: X = 110 GB \* (80/100) = 137.5 GB

**Result**: To maintain a peak utilization at or below 80%, 137.5 GB of RAM should be allocated (providing a 20% safety margin).

Hover over the instance level to view the projected value.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg" alt="Capacity Forecast screen with the heat map and a hover pop-up showing the projected memory utilization value at the instance level" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Hovering over the instance level to view the projected memory value.</figcaption></figure>
