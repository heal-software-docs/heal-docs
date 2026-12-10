---
title: "Read the KPI charts of an instance or a cluster"
description: "See each KPI reading and any Low, Warning, or Critical marker"
reading_time: 7
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.803Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "16b64242-7eef-4123-aa43-dad77be3ea0d"
---

In the Classic HEAL UI, the KPI charts of an instance or a cluster plot the readings of each KPI over the selected time range. A reading appears as a small point or as a marker, a square in the color of a severity level. Use the charts to check the readings behind an anomaly, or the readings of a KPI that has no anomaly.

## <span id="open-from-signal"></span>To open the charts from a signal {#to-open-the-charts-from-a-signal}

-   In the **Timeline** pane of the signal report, click the instance name in the entry for the KPI. The charts open with that KPI in view. A name that ends in \_cluster, such as HOST\_15\_cluster, opens the cluster-level charts.

If the KPI has no entry for the instance or the cluster that you want, even among the earlier events, use the Health Summary instead. To find the signal, see [Find and read a signal in the Classic HEAL UI](mltg-read-signals.md).

## <span id="open-from-health-summary"></span>To open the charts from the Health Summary {#to-open-the-charts-from-the-health-summary}

1.  Open the Classic HEAL UI at the address that your administrator gives you, and then, on the navigation bar, click **Services**.
2.  In the upper-right corner of the page, make sure that the correct account is selected.
3.  Click **Applications**, and then click the pod of the application. The Application Summary opens.
4.  In the Service Dependency Map, click the service. The Service Details page opens.
5.  In the Health Summary heat map, find the block of the KPI category for the instance that you want, or for the cluster. If the service has host instances only, the cluster-level blocks are at the top. To see the number of events in a block, point to it.
6.  Click the block. The charts open for that instance or the cluster, with that category selected.

## <span id="find-chart"></span>To find the chart of a KPI {#to-find-the-chart-of-a-kpi}

1.  Click the **Behaviour - VM / Host** tab for a host KPI, such as CPU Util, or the **Behaviour - Component** tab for a component KPI.
2.  In the time range list at the top of the page, select **Last 30 mins** or **Last 1 hour**, which show each reading. A range shorter than the collection interval of the KPI might show no reading. If the chart shows too few readings, for example for a KPI collected every hour, select a longer range. Longer ranges combine readings: a 4-hour range into one point for every 15 minutes, and a 24-hour range into one point for every hour. If the KPI is collected more often than that, do not count a point as one reading.
3.  In the time zone list, select a time zone. Use the same time zone on every screen that you compare.
4.  Optional: To see an earlier period, select the end of that period in the **from** box.
5.  In the **Metric Categories** list on the left, select the category of the KPI. A red dot beside a category means that it has events in the period.
6.  Click **All** to show every KPI in the category. **Events**, which is selected when the category has events, shows only the KPIs that recorded an event.
7.  Optional: Click the **Search for metrics** box, and then select the KPIs that you want to see. If you then open the charts of the cluster or of another instance, HEAL shows the same KPIs.
8.  If the chart has an SOR / NOR toggle, select **SOR** (Static Operating Range), which the configured Low, Warning, and Critical thresholds define. **NOR** (Normal Operating Range), which the Machine Learning Engine learns, is the default when a KPI has both.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-kpi-charts-severity-markers.png" alt="KPI charts with All selected. The header shows Total Metrics 6, Data Not Available 2, and the Severity legend for Low, Warning, and Critical. The CPU Util, CPU Busy, CPU IO Wait, and Load Average charts each have an SOR / NOR toggle and plot small points and gold, orange, and red squares between 15:15 and 16:11. The CTX Switches and Run Queue Length cards show only a title." style="max-width:100%;height:auto"><figcaption>Readings appear as small points and as squares. Gold, orange, and red are the colors of the Low, Warning, and Critical levels.</figcaption></figure>

## <span id="read-chart"></span>To read a chart {#to-read-a-chart}

1.  At the top of the page, check the **Severity** legend. Gold and orange are close shades, so compare each square with the legend. The following table describes the marks on a chart.
    
    | Mark | Meaning |
    | --- | --- |
    | Small point | A reading without a marker. Do not assume that the reading is normal. Compare its value with the saved condition of each level. A value equal to a bound is not a violation. The conditions are on the **Monitoring Thresholds** page or, for an instance threshold, in the **Set Threshold** dialog box of the KPI. |
    | Gold square | A Low violation. Low is a breach, not a normal state. |
    | Orange square | A Warning violation. |
    | Red square | A Critical violation. |
    | Card with only a title | The KPI has no data in the period, which does not mean that it is normal. **Data Not Available** shows the number of these KPIs. |
    
2.  Point to a reading. The tooltip shows the time and the value with its unit, but not the severity.
3.  If the KPI has an anomaly, compare the marker times with the event times on the **Timeline** of its signal, in the same time zone. The value in a Timeline entry is the reading at the time of the event, not necessarily the latest reading.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-kpi-chart-reading-tooltip.png" alt="KPI charts with Events selected. The header shows Total Metrics 4, Data Not Available 0, and the Severity legend for Low, Warning, and Critical. The pointer is on a gold square of the CPU Util chart, and the tooltip reads 15:53 CPU Util: 28 Percentage. The CPU Busy chart shows small points and gold, orange, and red squares, the CPU IO Wait chart shows small points and gold and orange squares, and the Load Average chart shows one small point and one orange square, between 15:30 and 15:58." style="max-width:100%;height:auto"><figcaption>The tooltip of a reading shows its time and value, but not its severity.</figcaption></figure>

The charts do not draw the Low, Warning, and Critical thresholds. To find the violations, compare the value of each reading with the saved condition of each level. Count the violating readings, not the markers. Persistence and Suppression decide which violations record events. A run of violating readings with no anomaly usually means that Persistence was not met. For more information, see [A KPI breaches, but no anomaly opens](mltg-troubleshoot.md#no-anomaly).

## <span id="cluster-instance"></span>Cluster and instance charts {#cluster-and-instance-charts}

The cluster-level charts plot the cluster value, which HEAL aggregates from the instances. HEAL evaluates the cluster value with its own rule, the **clusters** row of the KPI on the **Component Based** tab of the **Monitoring Thresholds** page. The cluster value can be normal while one instance breaches. Cluster data can also arrive later than instance data. Compare readings that have the same time on the two charts, not the latest reading of each. For more information, see [Cluster and instance evaluations](mltg-how-heal-evaluates-thresholds.md#clusters-instances).

## <span id="availability"></span>To read the bars of an availability KPI {#to-read-the-bars-of-an-availability-kpi}

1.  In the **Metric Categories** list, select **Availability**. Availability KPIs apply to instances only, and each one has a status bar. The following table describes the legend of the bars.
    
    | Legend item | What a block of the bar means |
    | --- | --- |
    | **Metric Not Collected** (gray) | HEAL did not collect the KPI in that interval. |
    | **Metric Not Available** (pink) | The KPI was unavailable in that interval. |
    | **Metric Available** (green) | The KPI was available in that interval. |
    | **Event** (red) | The KPI was unavailable and met the Persistence or Suppression rule, so HEAL recorded an event. |
    
2.  Optional: To see the interval, the unavailability count, and the event count of a pink or red block, point to it.
3.  If the bar has a red Event block, in the **Timeline** pane of the signal report, read the severity of the event. Its entry has the form *Metric* for *Instance* is Down, *severity*, *state*. The red of an Event block shows that HEAL recorded an event. It does not show the severity of the event, and it does not mean Critical.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-kpi-availability-bars.png" alt="The availability view with All selected, Total 8, and the legend Metric Not Collected, Metric Not Available, Metric Available, and Event. The Host Availability bar is pink from 18:15 through 18:45 with red Event blocks on it, and light gray after 18:45." style="max-width:100%;height:auto"><figcaption>A Host Availability bar. The red Event blocks sit on the pink Metric Not Available block.</figcaption></figure>

To change the severity of an availability KPI, see [Set the severity for availability KPIs](mltg-set-availability-severity.md).

**Note:** The following colors and marks on these screens do not show a severity level:

-   The shading of the Health Summary heat map, which shows the number of events.
-   The red and green halves of a service capsule in the Service Dependency Map, which show whether the service has events.
-   The UM icon in the Service Dependency Map, which marks a service, or some of its instances, under maintenance.
-   The amber dot on the ConfigWatch category in **Metric Categories**, which means that configuration changes were detected.
-   The attribute legend on a group KPI chart, which identifies the attributes plotted together.

## Next step {#next-step}

Continue with the task that applies:

-   If the readings and events do not match your settings, see [Troubleshoot multi-level thresholds](mltg-troubleshoot.md).
-   To see how violations become events and anomalies, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).
