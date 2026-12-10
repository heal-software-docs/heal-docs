---
title: "Editing KPI Metric Details"
description: "Update KPI metric details for component and host instances from the Control Center."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.818Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "564fda6e-ca64-49da-85ac-ad8d174205c7"
---

### Introduction {#introduction}

You can update the details of KPIs for component and host instances using Control Center UI.

### Navigation {#navigation}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p218-01.png" alt="Configuration screenshot"></figure>

**1.** Click on **Setup** tab.

**2.** Select **Monitoring**.

**3.** Click **Services**. Application displays **Setup Services** screen.

<figure style=" text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p226-01.png" alt="Setup Services screen listing services in the Name column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click on the name of the service in **Name** column. Application displays **Manage Service** screen.

**5.** Click **Configuration** -&gt; **Instances**.

Application displays the list of component and host instance names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p226-02.png" alt="Manage Service screen showing the list of component and host instance names" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select an instance. Click **Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p227-01.png" alt="Manage Service screen with the Actions menu showing Edit Host and Edit Component options with Attributes, Metric Details and Group Values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Select **Metric Details** in **Edit Host** or **Edit Component** section.

**8.** You may select multiple instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p227-02.png" alt="Manage Service screen with multiple instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Click **Bulk Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p228-01.png" alt="Manage Service screen with the Bulk Actions dropdown showing Edit Component and Edit Host with Metric Details and Group Values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**10.** Select **Metric Details** in **Edit Host** or **Edit Component** section.

### Edit Metric Details of a Single Metric {#edit-metric-details-of-a-single-metric}

**1.** Refer **Navigation**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p229-01.png" alt="Edit Metric Details screen listing metrics with Metric Group, Attributes Discovered, Mapped to Instance and Producer columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can map or unmap a metric to or from the instance respectively.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p229-02.png" alt="Edit Metric Details screen showing metrics that can be mapped or unmapped" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

HEAL auto discovers few metrics. You can add few metrics. Metrics can be part of group KPIs or non-group KPIs.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p230-01.png" alt="Edit Metric Details screen with a metric selected, Bulk Actions box and Edit Details option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select a metric. Click **Bulk Actions** box. Click **Edit Details**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p230-02.png" alt="Edit Metric Details screen with a metric selected showing Producer and Collection Interval" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Producer and Collection Interval are associated with a metric. You can update values of these fields.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p231-01.png" alt="Edit Details dialog for Active Connection High Count showing Producer dropdown" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p231-02.png" alt="Edit Details dialog for Active Connection High Count with Producer value selected and Map / Unmap Metric toggle" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Edit Metric Details of Multiple Metrics {#edit-metric-details-of-multiple-metrics}

You can select multiple metrics and edit the details in one go.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p232-01.png" alt="Edit Metric Details screen with multiple metrics selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If the metrics you select have different values for the producer and collection interval, then application displays empty value in **Producer** and **Collection Interval** boxes. You can either map these metrics to the instance or unmap those from the instance. Say, you select two metrics. One metric is mapped to the instance. Other metric is unmapped from the instance. In this case, in **Edit Details** screen, application displays the **Map/Unmap Metric** toggle in the center.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p232-02.png" alt="Edit Details screen showing the Map/Unmap Metric toggle in the center" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p233-01.png" alt="Edit Details dialog with Producer Select showing No data and Map / Unmap Metric toggle" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p233-02.png" alt="Edit Details dialog showing Producer and Collection Interval for selected metrics" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p234-01.png" alt="Edit Details dialog showing Producer, Collection Interval and Map/Unmap Metric fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Edit Metric Details of Multiple Instances {#edit-metric-details-of-multiple-instances}

You can select multiple instances in **Instances** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p226-02.png" alt="Manage Service Instances screen with multiple instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p235-02.png" alt="Manage Service Instances screen with instances selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Bulk Actions** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p236-01.png" alt="Manage Service Instances screen with Bulk Actions menu open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select **Edit Component Metric Details** or **Edit Host Metric Details**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p236-02.png" alt="Edit Metric Details screen for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

"Metric is mapped with only some of the instances selected" is applicable only when you select multiple instances. This is applicable when a metric is mapped to one or more instances but not to all the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p237-01.png" alt="Edit Metric Details screen for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p237-02.png" alt="Edit Metric Details screen with common producer selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In **Edit Metric Details** screen, you can select the producer which is common among the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p238-01.png" alt="Edit Metric Details dialog showing common producer selection for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you select multiple instances, hover over the instance count in the top to view the names of the instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p238-02.png" alt="Edit Metric Details screen with instance names tooltip on the instance count" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p239-01.png" alt="Add Metric Details screen listing metric groups and attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
