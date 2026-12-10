---
title: "Editing KPI Metric Details"
description: "Open component and host metric thresholds in Control Center, and edit mapping, producer and collection settings through their collection procedures."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.392Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "654edbfe-4d05-4a9b-b306-76e1724c55f8"
---

Use **Control Center &gt; Topology &gt; Services** to open a component or host instance's metrics and configure its threshold levels. The separate collection editor controls metric mapping, producers and collection intervals. Choose the procedure for the setting you need to change.

| Task | Where to work |
| --- | --- |
| Set Low, Warning or Critical thresholds for an instance KPI | [Control Center: Component Instances &gt; Metric Details &gt; Set Threshold](#instance-thresholds) |
| Set different thresholds for group KPI attributes | The same **Set Threshold** dialog; see [group KPI threshold blocks and ALL](editing-group-values.md#configure-group-kpi-thresholds). |
| Map or unmap metrics, select producers, or change collection intervals | [Setup: the collection settings editor](#collection-navigation), including its bulk controls described below. |

## <span id="instance-thresholds"></span>Configure a component or host KPI threshold {#configure-a-component-or-host-kpi-threshold}

1.  Open **Control Center &gt; Topology &gt; Services**.
2.  Find the service, open its three-dot **Actions** menu, and select **Component Instances**.
3.  Find the required instance and open its **Actions** menu. Choose **Metric Details** under **Edit Components** for a component KPI, or the **Metric Details** entry under **Edit Hosts** for a host KPI.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-component-instances.png" alt="Control Center Component Instances list with host rows and Actions buttons" style="max-width:100%;height:auto;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption>Open the Actions menu for the required instance. This example shows host rows; choose the component or host Metric Details entry appropriate to your KPI.</figcaption></figure>

4.  On the **Metrics** page, confirm the application and service. In **Instance**, select the particular host or component instance whose KPI you need to configure. If the list initially shows **All**, choose the intended instance before opening **Set Threshold**.
5.  Search for the KPI and open its row's **Actions** menu. Select **Set Threshold**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-metric-row-menu.png" alt="Control Center instance Metrics list with the Set Threshold and Delete Threshold actions" style="max-width:100%;height:auto;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption>The example selects Host-1. Set Threshold opens the local configuration for the selected metric.</figcaption></figure>

6.  Review the metric, unit and description. Enable the required **Low**, **Warning** and **Critical** levels, and enter each level's persistence, suppression, operation and threshold value.
7.  For a group KPI, configure its attribute blocks and any **ALL** fallback; see [Configure group KPI thresholds](editing-group-values.md#configure-group-kpi-thresholds).
8.  Select **Save**, then reopen **Set Threshold** to confirm the saved configuration.

If no local threshold is saved, the metric uses the applicable service-level threshold. **Delete Threshold** removes the local configuration so that the applicable wider configuration can take effect. Closing Window and Max Data Breaks are configured above the metric; they are not fields in this dialog. For the full settings and inheritance rules, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).

## <span id="collection-settings"></span>Edit metric collection settings {#edit-metric-collection-settings}

**Classic Control Center** — use this interface for the following Setup collection procedures. The threshold procedure above uses **HEAL UI → Control Center**.

The following **Setup** procedures and screenshots describe collection settings: whether a metric is mapped to an instance, its producer and its collection interval. Their **Edit Details** and **Bulk Actions** controls apply to collection. To change threshold levels, use [the Control Center threshold procedure above](#instance-thresholds).

### <span id="collection-navigation"></span>Open the collection settings editor {#open-the-collection-settings-editor}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p218-01.png" alt="Setup navigation for the metric collection settings editor" style="max-width:100%;height:auto"></figure>

**1.** Click on **Setup** tab.

**2.** Select **Monitoring**.

**3.** Click **Services**. Application displays **Setup Services** screen.

<figure style=" text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-01.png" alt="Setup Services screen listing services in the Name column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click on the name of the service in **Name** column. Application displays **Manage Service** screen.

**5.** Click **Configuration** -&gt; **Instances**.

Application displays the list of component and host instance names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-02.png" alt="Manage Service screen showing the list of component and host instance names" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select an instance. Click **Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p227-01.png" alt="Manage Service screen with the Actions menu showing Edit Host and Edit Component options with Attributes, Metric Details and Group Values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Select **Metric Details** in **Edit Host** or **Edit Component** section.

**8.** You may select multiple instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p227-02.png" alt="Manage Service screen with multiple instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Click **Bulk Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p228-01.png" alt="Manage Service screen with the Bulk Actions dropdown showing Edit Component and Edit Host with Metric Details and Group Values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**10.** Select **Metric Details** in **Edit Host** or **Edit Component** section.

### <span id="single-metric-collection"></span>Edit collection details for one metric {#edit-collection-details-for-one-metric}

**1.** Open the [collection settings editor](#collection-navigation).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p229-01.png" alt="Edit Metric Details screen listing metrics with Metric Group, Attributes Discovered, Mapped to Instance and Producer columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can map or unmap a metric to or from the instance respectively.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p229-02.png" alt="Edit Metric Details screen showing metrics that can be mapped or unmapped" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

HEAL auto discovers few metrics. You can add few metrics. Metrics can be part of group KPIs or non-group KPIs.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p230-01.png" alt="Edit Metric Details screen with a metric selected, Bulk Actions box and Edit Details option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select a metric. Click **Bulk Actions** box. Click **Edit Details**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p230-02.png" alt="Edit Metric Details screen with a metric selected showing Producer and Collection Interval" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Producer and Collection Interval are associated with a metric. You can update values of these fields.

**Note:** Changing the collection interval changes what every anomaly counter means for this metric. Persistence, suppression, closing window and max data breaks are counted in collection occurrences, not minutes, so the same persistence of five readings spans four minutes at a one-minute interval and forty at a ten-minute one. The interval also decides which of the two **Anomaly Configurations** buckets applies, **Greater than or equal to 1hr** or **Less than 1hr**; a metric collected at exactly one hour uses the **Greater than or equal to 1hr** bucket. Review the persistence and suppression values after changing an interval: see [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p231-01.png" alt="Edit Details dialog for Active Connection High Count showing Producer dropdown" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p231-02.png" alt="Edit Details dialog for Active Connection High Count with Producer value selected and Map / Unmap Metric toggle" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### <span id="multiple-metric-collection"></span>Edit collection details for multiple metrics {#edit-collection-details-for-multiple-metrics}

You can select multiple metrics and edit the details in one go.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p232-01.png" alt="Edit Metric Details screen with multiple metrics selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If the metrics you select have different values for the producer and collection interval, then application displays empty value in **Producer** and **Collection Interval** boxes. You can either map these metrics to the instance or unmap those from the instance. Say, you select two metrics. One metric is mapped to the instance. Other metric is unmapped from the instance. In this case, in **Edit Details** screen, application displays the **Map/Unmap Metric** toggle in the center.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p232-02.png" alt="Edit Details screen showing the Map/Unmap Metric toggle in the center" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p233-01.png" alt="Edit Details dialog with Producer Select showing No data and Map / Unmap Metric toggle" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p233-02.png" alt="Edit Details dialog showing Producer and Collection Interval for selected metrics" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p234-01.png" alt="Edit Details dialog showing Producer, Collection Interval and Map/Unmap Metric fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### <span id="multiple-instance-collection"></span>Edit collection details for multiple instances {#edit-collection-details-for-multiple-instances}

You can select multiple instances in **Instances** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-02.png" alt="Manage Service Instances screen with multiple instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p235-02.png" alt="Manage Service Instances screen with instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Bulk Actions** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p236-01.png" alt="Manage Service Instances screen with Bulk Actions menu open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select **Edit Component Metric Details** or **Edit Host Metric Details**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p236-02.png" alt="Edit Metric Details screen for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

"Metric is mapped with only some of the instances selected" is applicable only when you select multiple instances. This is applicable when a metric is mapped to one or more instances but not to all the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p237-01.png" alt="Edit Metric Details screen for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p237-02.png" alt="Edit Metric Details screen with common producer selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In **Edit Metric Details** screen, you can select the producer which is common among the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p238-01.png" alt="Edit Metric Details dialog showing common producer selection for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you select multiple instances, hover over the instance count in the top to view the names of the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p238-02.png" alt="Edit Metric Details screen with instance names tooltip on the instance count" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p239-01.png" alt="Add Metric Details screen listing metric groups and attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
