---
title: "Standard Metrics & Filtering"
description: "Browse HEAL's out-of-the-box metrics and filter the list by component, type, and status."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.753Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d3131f7e-eaa7-44d7-97de-9e034b2c02e3"
---

**Classic Control Center** · Setup → Topology → Metrics → Standard.

### Standard Metrics {#standard-metrics}

**1.** Refer *Navigation*.

**2.** Click on the **Standard** tab. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p137-01.png" alt="Manage Metrics Standard tab listing standard metrics" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can expand or collapse an item to view all the names of the agents installed on a specific host. Click the **+** (plus) icon to expand and click the **−** (minus) icon to collapse. If a KPI is mapped to multiple components, expand the item to view all the component names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p137-02.png" alt="Manage Metrics Standard tab with the Available Size Host (MB) metric expanded to show all mapped OS components" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p138-01.png" alt="Manage Metrics screen showing all OOB metrics with their details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can view all the OOB metrics. This displays the names of all the OOB metrics, their unique identifiers, the components to which these metrics belong, their common version, the type of the metrics (Core, Availability, FileWatch, ConfigWatch), the group names to which the metrics belong, the category names to which the metrics belong, and the status of the metrics (active or inactive).

Click the **⋮** (three-dot) icon to select more columns to display on the screen. Select the respective box to add a column to the screen. Clear the respective box to remove a column from the screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p138-02.png" alt="Manage Metrics screen with column selection panel open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   **Data Type** - Data type of KPI value. It is based on the type of KPI.  
    Availability: Integer  
    Core: Integer, Float or Text  
    FileWatch: Text  
    ConfigWatch: Integer, Float or Text.
-   **Cluster Operation** - Aggregation operation performed on component instances and/or cluster level data.  
    Should be Sum, Average or None.
-   **Rollup Operation** - Aggregation of clusterOperation performed hourly, daily, or monthly.  
    Should be Sum, Average, Last, Max, or None.
-   **Collection Interval** - Time duration in seconds between two consecutive KPI data collections.  
    The default value is 60 seconds. It should be a multiple of 60.

### Filtering Metrics {#filtering-metrics}

**1.** Refer *Navigation*.

**2.** Click the **filter** (funnel) icon to filter metrics. The application displays the Filters panel.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p140-01.png" alt="Manage Metrics with filter panel - select the component" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the Filters panel, set any combination of the following criteria:

-   Select the component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p140-02.png" alt="Manage Metrics Filters panel with the Component drop-down open listing components such as Zookeeper, Weblogic, WebSphere and WINDOWS" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   Select the type(s) of metrics.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p141-01.png" alt="Manage Metrics Filters panel with the Metric Type drop-down open listing Core, Availability, ConfigWatch, FileWatch and Forensic" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   Select the group(s) of metrics.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p141-02.png" alt="Manage Metrics Filters panel with the Metric Group drop-down open listing groups such as Port Utilization, Communication Status and Modified Status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   Select the categories of metrics.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p142-01.png" alt="Manage Metrics Filters panel with the Metric Category drop-down open listing categories such as Heal_Health_KPIs, Network Utilization and Transaction" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   Select the data types.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p142-02.png" alt="Manage Metrics Filters panel with the Data Type drop-down open listing Integer, Float and Text" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   Select the value types.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p143-01.png" alt="Manage Metrics Standard tab with Filters panel showing Component, Metric Type, Metric Group, Metric Category, Status, Data Type and Value Type filters" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Apply**. The application displays the metrics as per the filter criteria.
