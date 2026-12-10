---
title: "KPI in Heat Map"
description: "Read each KPI cell in the Forecasting Result heat map."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.938Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "ddec3c1a-7752-4f0e-b227-0d6a815eb881"
---

**HEAL UI** · Generate a forecast before opening its result heat map.

In the **Forecasting Result** panel, each heat-map cell is one KPI (metric) on one instance of the selected service, colored by its forecast state. Hover over a cell to see its details.

## Open the Forecasting Result {#open-the-forecasting-result}

1.  Go to **Ai Analysis → Capacity Forecasting**, select the **Application** and **Application Service**, set **Enter Growth Plan** and **Headroom Allowance**, and click **Generate Capacity Forecast**. For the full steps, see [Generating Capacity Forecast](generating-capacity-forecast.md).
2.  Click the arrow at the right of the **APPLICATION** card to expand it.
3.  Click a service chip. The **Forecasting Result** panel opens on the right, with the service’s name under **SERVICE**.
4.  Choose **All** to show every row and column of the heat map, or **Problematic** to show only the instances and KPIs with at least one **Will Affect** or **Might Affect** cell.

<figure style="text-align: center; margin: 16px 0 24px"><img decoding="async" src="https://docs.healsoftware.ai/v2.4.1/assets/media/cap-fc241-heatmap.png" alt="The Forecasting Result panel in the All view: the service under SERVICE, the All | Problematic toggle, the four-state legend and the Instances/Metrics heat map." style="max-width: 100%; height: auto; border: 1px solid #d6e4f0; border-radius: 6px"><figcaption style="font-size: 0.9em; margin-top: 6px">The Forecasting Result panel in the All view.</figcaption></figure>

## Read a cell {#read-a-cell}

The corner label **Instances/Metrics** names the two axes:

-   **Rows.** One row per instance of the service. A cluster can appear as its own row.
-   **Columns.** One column per metric (KPI), with the metric names running vertically.
-   **Color.** The forecast state of that KPI on that instance, matching the legend above the heat map.

### Legend {#legend}

| Color | State | Meaning |
| --- | --- | --- |
| Red | **Will Affect** | The planned growth is predicted to affect the infrastructure. |
| Amber | **Might Affect** | The planned growth may affect the infrastructure. |
| Green | **Ok** | Not predicted to be affected. |
| Grey | **NA** | Not applicable: KPI is not mapped to that instance. |

### Example {#example}

In the figure above, **CPU Usage** will be affected on Instance 3 and Instance 4, and **Memory Util** might be affected on Instance 1 and Instance 2. Grey cells mark KPIs that are not mapped to the instance, such as CPU Usage on Instance 1 and Instance 2. Choose **Problematic** and only those two KPIs and four instances remain.

## KPI pop-up {#kpi-pop-up}

Hover over a cell to display a pop-up with these fields:

-   **Kpi.** The name of the metric.
-   **Instance.** The instance the value belongs to.
-   **Host IP Address.** The IP address of the host the instance runs on.
-   **Actual.** The current value of the metric.
-   **Predicted.** The projected value at the planned growth.
-   **Projected Growth.** The change from Actual to Predicted, as a percentage of Actual.

**Interface note.** These fields are from the earlier layout of the Forecasting Result panel. The v2.4.1 pop-up may label or order them differently.

Next

-   [Generating Capacity Forecast](generating-capacity-forecast.md) — build a forecast on a growth plan.
-   [MLE Automatic Transaction Trend Prediction](cfg-mle-automatic-transaction-trend-prediction.md) — how headroom sizes CPU cores and memory.
-   [Viewing Capacity Trend](viewing-capacity-trend.md) — the history behind the forecast.
