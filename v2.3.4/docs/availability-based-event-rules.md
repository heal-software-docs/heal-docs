---
title: "Availability-Based Event Rules"
description: "Configure Safe Operating Range event rules for availability KPIs."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.068Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fed47013-aada-4035-9269-abdac7146754"
---

This section guides to configure, manage, and disable the Event Rules. This covers manual configuration of Safe Operating Range for Behavior and Availability KPIs for event and common setting for SOR events.

### Prerequisites {#prerequisites}

Component &amp; Host instances are created.

### Navigation Path {#navigation-path}

Event Rules configuration section can be reached by the following steps

**1.** Log on to HEAL Control Center UI.

**2.** Click on the **Setup** tab and select the **Services** option

**3.** **Setup Services** screen is displayed. Click the **&lt;Service Name&gt;** for which the Event Rules need to be configured.

**4.** **Manage Service - &lt;Service Name&gt;** screen is displayed with **Classification** option selected as default.

**5.** Expand the Event Rules option to start configuring the rules for Event.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p094-01.png" alt="Manage Service screen with Classification option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Availability Based Event Rules {#availability-based-event-rules}

Availability KPI values are binary (0 or 1), hence configuration of threshold value is not required. Event is raised when the KPI value is 0 for any instances under the service.

Click **Availability Based** option under the **Event Rules** to display following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p094-02.png" alt="Availability Based Event Rules screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| # | Description |
| --- | --- |
| 1 | This displays all the availability KPIs configured for a service. If a new KPI gets added for a component, same is reflected in this list. |
| 2 | You should turn **Generate Events** slider ON to generate events on the respective KPI for SOR. To disable generating events, turn off the slider. In this case, system will not generate any events on the KPIs for SOR. For all KPIs, **Generate Events** option is selected by default. |
| 3 | If you turn **Mark as Severe** slider ON for a KPI, application treats all the events raised on the KPI as severe. |
| 4 | Click **Save** to save the details to the database. |
| 5 | Click **Cancel** to discard the changes made on the screen. |
| 6 | Enter name of a metric to search for the same. You can even provide partial string to search for metrics holding the string. |

#### Mark as Severe {#mark-as-severe}

HEAL application keeps a severity flag for Signals. If a Problem contains in failure in end user transactions, application marks it as "severe". However, if a Problem contains only slowdown in end user transactions, then it is not marked as "severe".

For a KPI, you can mark events as severe using **Mark as Severe** slider. In that case, application treats any event raised via this manual rule as "severe". Any Signal containing at least one severe event is also marked "severe".

Severe flag is applicable only to SOR based availability and threshold rules.

**Note:** Clustering concept is not applicable for Availability KPI. Selecting the KPI in this section is applied for all the instances in the selected Service.  
  
Current release of HEAL does not support setting the Availability KPI for a specific instance.

#### Bulk Actions {#bulk-actions}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p096-01.png" alt="Availability Based screen with Bulk Actions dropdown open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select the KPIs using the checkboxes on the left side of **Metric** column. Select an action to be performed from **Bulk Actions** combo box on that set of KPIs. You can perform following actions on more than one KPI at a time.

-   Mark as Severe
-   Unmark as Severe
-   Generate Events
-   Do not Generate Events

#### Filtering Metrics {#filtering-metrics}

You can apply filter to display a subset of metrics.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p097-01.png" alt="Manage Service screen with Filters dialog box" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| # | Description |
| --- | --- |
| 1 | Click the filter icon to display **Filters** dialog box. |
| 2 | Select **Generate Events** box to display metrics with only Generate Anomalies selected. |
| 3 | Click **Apply** to set the filter. |
| 4 | Click **Reset** to clear the selected filter. |
