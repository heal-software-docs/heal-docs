---
title: "Set or remove a threshold for an instance KPI"
description: "Give one KPI on one instance its own threshold, or remove it"
reading_time: 4
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.601Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4251c628-fa32-4a3e-ab89-52e6b40631ca"
---

By default, a KPI on a host or component instance uses the threshold of its service. To give one KPI on one instance different values, save a threshold for it in its **Set Threshold** dialog box. The saved threshold replaces the threshold, Persistence, and Suppression of the service for that KPI on that instance only. It is a full replacement: a level or a value that you leave out does not come from the service threshold.

The instance threshold applies to the readings of that instance. It does not change the **clusters** row of the service, which evaluates the cluster-level value. The instance still uses the Closing Window and Max Data Breaks values of its service, application, or account. Levels that are disabled at a parent scope stay unavailable.

## Before you begin {#before-you-begin}

Check the service threshold first. If it meets your need, do not save an instance threshold. For more information, see [Set KPI thresholds for a service](mltg-set-service-thresholds.md).

**Caution:** Saving an instance threshold closes the open anomaly for that KPI on that instance, even if the KPI is still breaching. A signal whose anomalies all close also closes, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="open-metrics"></span>To open the Metrics page for an instance {#to-open-the-metrics-page-for-an-instance}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Control Center** (the gear icon). To see the name of an icon, point to it.
2.  Click **Topology**, and then click the **Services** card.
3.  In the upper-right corner of the page, make sure that the correct account is selected.
4.  In the row for the service, click the three-dot **Actions** button, and then click **Component Instances**.
    
    <figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-component-instances.png" alt="The Component Instances page for App-1 and Ser-1. The list shows Host-1 and Host-2 with their host address, host type, and OS version, and a three-dot Actions button in each row." style="max-width:100%;height:auto"><figcaption>The Component Instances page of a service. This example shows host rows.</figcaption></figure>
    
5.  Find the row for the instance. If the rows are component instances, use the row whose mapped host is the host that you need. In that row, click the three-dot **Actions** button.
6.  For a host KPI, such as CPU Util, in the host section of the menu, click **Metric Details**. For a component KPI, in the component section, click **Metric Details**.
7.  In the **Instance** list, select the specific host or component instance, not **All**.
8.  In the search box, type the name of the KPI.
9.  In the row for the KPI, check the columns that the following table describes.
    
    | Column | What to check |
    | --- | --- |
    | **Metric Group** and **Attributes Discovered** | Whether the KPI is a group KPI with attributes. For a group KPI, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md). |
    | **Collection Interval (min)** | How often HEAL collects the KPI. Persistence and Suppression count readings at this interval. |
    

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-metrics-list.png" alt="The Metrics page for App-1, Ser-1, and instance Host-1, searched for CPU. The grid has the columns Metric Name, Metric Group, Metric Type, Attributes Discovered, Mapped To Instance, Producer, Collection Interval (min), and Actions." style="max-width:100%;height:auto"><figcaption>The Metrics page of an instance.</figcaption></figure>

## <span id="set-instance-threshold"></span>To set a threshold for an instance KPI {#to-set-a-threshold-for-an-instance-kpi}

1.  In the row for the KPI, click the three-dot **Actions** button, and then click **Set Threshold**. The **Set Threshold** dialog box opens. Use the same command to create a threshold or to change one.
    
    <figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-metric-row-menu.png" alt="The Actions menu of a KPI on the Metrics page, with the Set Threshold and Delete Threshold commands." style="max-width:100%;height:auto"><figcaption>The Actions menu of a KPI.</figcaption></figure>
    
2.  In the summary at the top of the dialog box, check the **Unit**. Type all threshold values in this unit.
3.  Select the check box for each level that you want: **Low**, **Warning**, or **Critical**. Include every level that you need for this KPI on this instance, even a level that the service threshold already has.
4.  For each selected level, complete the fields that the following table describes. To keep the timing of the service, copy the Persistence and Suppression values from the **Anomaly Settings** tab of the service. Use the card that matches the collection interval of the KPI. For more information, see [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md).
    
    | Field | What to enter |
    | --- | --- |
    | **Persistence** | The number of consecutive violations of the level that record an event, from 1 through 1440. |
    | **Suppression** | After an event, the number of further violations of the level that do not record an event, from 0 through 1440. |
    | **Threshold Value** | An operation and a value. The operations are **&gt;** (greater than), **&lt;** (less than), and **&lt;&gt;** (not between). For **&lt;&gt;**, type the lower value first and then the upper value. |
    
5.  Make sure that the levels leave a normal range, that is, a range of values that matches no level. If they do not, the save fails.
6.  Click **Save**.
7.  To verify, repeat step 1, and then check the saved values.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-set-threshold-dialog-cpu-io-wait.png" alt="The Set Threshold dialog box for CPU IO Wait, unit Percentage, with Low, Warning, and Critical selected. Persistence is 3, 2, and 1. Suppression is 2, 1, and 0. Threshold Value is less than 40, greater than 60, and not between 20 and 80." style="max-width:100%;height:auto"><figcaption>A threshold for one KPI on one instance. The values show each operation; they are not a recommended threshold.</figcaption></figure>

To discard unsaved changes, click **Reset**. Reset restores the values that the dialog box opened with. If you close the dialog box without saving, HEAL does not create an instance threshold. An empty dialog box does not mean that monitoring is off: without an instance threshold, the KPI uses the service threshold.

## <span id="remove-instance-threshold"></span>To remove an instance threshold {#to-remove-an-instance-threshold}

1.  Optional: Open the **Set Threshold** dialog box of the KPI, and then record the current values so that you can restore them later.
2.  In the row for the KPI, click the three-dot **Actions** button, and then click **Delete Threshold**.
3.  Confirm the deletion.
4.  On the **Monitoring Thresholds** page, check the service threshold that now applies to the KPI.

After you delete an instance threshold, the KPI uses the threshold of its service again. Deleting an instance threshold does not turn off monitoring.

## Next step {#next-step}

Continue with the task that applies:

-   For a group KPI, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md).
-   Otherwise, see [Set your signal notification preferences](mltg-set-notification-preferences.md).
