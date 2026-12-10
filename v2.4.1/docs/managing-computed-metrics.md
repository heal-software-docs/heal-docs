---
title: "Managing Computed Metrics"
description: "Change status, edit, copy, and unmap computed KPIs, including availability and core KPI variants."
reading_time: 2
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:39:00.052Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b0530b30-3ad7-4d66-b406-7881614af773"
---

**Classic Control Center** · Setup → Topology → Metrics → Computed.

### Changing Status of a Computed Metric {#changing-status-of-a-computed-metric}

**1.** Refer *Navigation*.

**2.** Click on the **Computed** tab.

**3.** Select computed metric(s).

**4.** Click **Bulk Actions**. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p177-01.png" alt="Computed metrics list with Bulk Actions selected showing Activate and Deactivate options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Activate** to make the status of those metrics **Active**.

**6.** Click **Deactivate** to make the status of those metrics **Inactive**.

**Note:** To update the status of an individual metric, click **⋮** in **Actions** for a metric.

You can activate or inactivate a KPI at the component level as well if there are multiple components associated with a KPI. If you map only one component to a KPI, you can activate or inactivate at the KPI level. You can activate or deactivate in bulk only at the KPI level.

Say you map multiple components to a KPI. If the KPI is inactive for only some of these components, the overall status of the KPI at the KPI level is **Partial** — shown as grey and green in the status column. If the KPI is inactive for all of these components, the overall status at the KPI level is **Inactive**.

### Editing a Computed Metric {#editing-a-computed-metric}

You can perform the Edit operation only at the KPI level.

**1.** Refer *Navigation*.

**2.** Click on the **Computed** tab.

**3.** Click in **Actions** for a metric. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p178-01-r1.png" alt="Computed metrics list with Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Edit**. The following screen is displayed.

#### Editing an Availability KPI {#editing-an-availability-kpi}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p178-02.png" alt="Edit Computed Metrics - Availability KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Editing a Core KPI {#editing-a-core-kpi}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p179-01.png" alt="Edit - Computed Metrics Core KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** You can edit the following fields only:

Metric Name, Metric Description, Builder Expression.

**In Builder Expression, when you create a computed Group KPI, you should select only one group in one rule.**

**6.** Update the above fields.

**7.** Click **Save** to update the computed metric. Click **Cancel** to discard the edits.

### Copying a Computed Metric {#copying-a-computed-metric}

You can perform the Copy operation only at the KPI level.

**1.** Refer *Navigation*.

**2.** Click on the **Computed** tab.

**3.** Click in **Actions** for a metric.

**4.** Select **Copy**. The following screen is displayed.

#### Copying an Availability KPI {#copying-an-availability-kpi}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p180-02.png" alt="Copy - Computed Metrics Availability KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Copying a Core KPI {#copying-a-core-kpi}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p181-01.png" alt="Copy - Computed Metrics Core KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** You can edit the following fields only:

Component, Common Version.

**6.** Update the above fields.

**7.** Click **Save** to copy the computed metric. Click **Cancel** to discard the edits.

### Unmapping a Computed KPI from a Component {#unmapping-a-computed-kpi-from-a-component}

You can map the components to computed KPIs using the Add and Copy screens.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p182-01-r1.png" alt="Computed metrics list - mapped components view 1" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p182-02-r1.png" alt="Computed metrics list - mapped components view 2 with the component-level Actions menu showing Inactivate and Unmap options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can unmap the KPI from a component if there are no active instances of the respective component. If there are one or more active instances of a component, then you cannot unmap the KPI from a component. Unmap removes the component-to-KPI mapping from the Percona database.

**Next** — After defining your standard, custom, and computed metrics, configure how HEAL raises alerts on them. See [Set the severity for availability KPIs](mltg-set-availability-severity.md) and [Set KPI thresholds for a service](mltg-set-service-thresholds.md).
