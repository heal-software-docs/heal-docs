---
title: "Managing Custom Metrics"
description: "Activate, deactivate, edit, copy, delete, and unmap custom metrics from the Custom tab."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.052Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "b6b87600-3379-45f6-9db5-886caf199698"
---

**Classic Control Center** · Setup → Topology → Metrics → Custom.

### Changing Status of a Custom Metric {#changing-status-of-a-custom-metric}

**1.** Refer *Navigation*.

**2.** Click on the **Custom** tab.

**3.** Select custom metric(s).

**4.** Click **Bulk Actions**. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p158-02.png" alt="Manage Metrics list with custom metrics and Bulk Actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p159-01.png" alt="Bulk Actions menu expanded showing Activate and Inactivate options for the selected custom metrics" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Activate** to make the status of those metrics **Active**.

**6.** Click **Deactivate** to make the status of those metrics **Inactive**.

**Note:** To update the status of an individual metric, click in **Actions** for a metric.

You can activate or inactivate a KPI at the component level as well if there are multiple components associated with a KPI. If you map only one component to a KPI, you activate or inactivate at the KPI level. You can activate or deactivate in bulk only at the KPI level.

For example, you map multiple components to a KPI. If the KPI is inactive for only some of these components, then the overall status of the KPI at the KPI level is Partial, i.e. Grey and Green in the status column. If the KPI is inactive for all these components, then the overall status of the KPI at the KPI level is Inactive.

### Editing a Custom Metric {#editing-a-custom-metric}

You can perform the Edit operation only at the KPI level.

**1.** Refer *Navigation*.

**2.** Click on the **Custom** tab.

**3.** Click in **Actions** for a metric. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p160-01.png" alt="Manage Metrics list with Edit option in Actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Edit**. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p160-02.png" alt="Edit - Custom Metrics screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p161-01.png" alt="Edit - Custom Metrics screen for an Availability metric scrolled to show Additional Details and the Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** You can edit the following fields only:

**Core metrics**

Status, category, name, and description of the metric. Additional details such as data type, cluster operation, instance aggregation, unit, rollup operation, cluster aggregation, and collection frequency.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p161-02.png" alt="Edit - Custom Metrics screen for a Core metric with editable additional details such as data type, cluster operation, and rollup operation" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Availability metrics**

Status, category, name, and description of the metric.

**6.** Update the above fields.

**7.** Click **Save** to update the custom metric. Click **Cancel** to discard the edits.

### Copying a Custom Metric {#copying-a-custom-metric}

You can perform the Copy operation only at the KPI level.

**1.** Refer *Navigation*.

**2.** Click on the **Custom** tab.

**3.** Click in **Actions** for a metric.

**4.** Select **Copy**. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p162-02.png" alt="Copy - Custom Metrics screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p163-01.png" alt="Copy - Custom Metrics screen for an Availability metric scrolled to show Additional Details and the Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p163-02.png" alt="Copy - Custom Metrics with warning about modifying metric values reflecting at all shared components" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** You can edit the following fields only:

Component Type, Component, Common Version.

**6.** Update the above fields.

**7.** Click **Save** to copy the custom metric. Click **Cancel** to discard the edits.

### Deleting a Custom Metric {#deleting-a-custom-metric}

You can perform the Delete operation only at the KPI level. The Delete operation removes all the KPI mappings if there are no instances associated with the component. You can delete a KPI only when you map only one component to a KPI.

**1.** Refer *Navigation*.

**2.** Click on the **Custom** tab.

**3.** Click in **Actions** for a metric.

**4.** Click **Delete**.

### Unmapping a Custom KPI from a Component {#unmapping-a-custom-kpi-from-a-component}

You can map the components to custom KPIs using the Add and Copy screens.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p165-01.png" alt="Custom KPI to component mapping list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p165-02.png" alt="Component-level Actions menu showing Activate and Unmap options for an inactive component mapped to a custom KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can unmap a component from a KPI if there are no active instances of the respective component. If there are one or more active instances of a component, then you cannot unmap that component from a KPI. Unmap removes the component-to-KPI mapping from the Percona database. If there is only one component associated with a KPI without any active instances, then you can directly delete the KPI.
