---
title: "Threshold-Based Event Rules & Common Settings"
description: "Set SOR thresholds and conditions for events, plus settings shared by all event rules."
reading_time: 5
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.079Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0824d818-bdf0-4be7-86d8-07987fe5bb4b"
---

### Threshold Based Event Rules {#threshold-based-event-rules}

This section guides you in setting Safe Operating Range (SOR) threshold and its condition to generate event.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p098-01.png" alt="Threshold Based screen with numbered callouts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| # | Description |
| --- | --- |
| 1 | This displays all the behavior KPIs that are configured for a service. If a new KPI gets added for the component, same is reflected in this list. |
| 2 | Metric Category to which the metric belongs to. |
| 3 | A KPI can be selected for the SOR event at two different levels namely **Cluster** and **Any Instance.**<br><br>1\. **Cluster Level:** Event gets generated for Clusters present in the Service for the selected KPI, once the actual KPI value breaches the Threshold values.<br>2\. **Any Instance Level:** Event gets generated for any of the instances in the Service for the selected KPI, once the actual KPI value breaches the Threshold values.<br><br>If a KPI is configured both at cluster and instance level, it is displayed twice. |
| 4 | If you turn **Mark as Severe** slider ON for a KPI, application treats all the events raised on the KPI as severe. |
| 5 | Turn ON **Generate Events** slider to generate events on the respective KPI for SOR. To disable generating events, turn OFF the slider. In this case, system does not generate any anomalies on the KPIs for SOR irrespective of whether it is system generated or user defined SOR. SOR band is not displayed in service dashboard screen. For all KPIs, **Generate Events** option is selected by default. |
| 6 | In HEAL Live mode, system automatically generates SOR for every KPI based on sufficient data availability for that KPI. System generates it after N days where N is configurable from backend. In HEAL Offline mode, HEAL generates band based on the uploaded data. Turn ON **User Defined SOR** slider to overwrite system generated SOR. You can define your own threshold values in this case. User defined SOR takes highest precedence. Whenever you want to use system generated SOR, you need to turn OFF the **User Defined SOR** slider. Now application considers the system generated SOR value for the KPI. |
| 7 | To generate user defined SOR for a KPI, you need to select the threshold operation for the KPI. |
| 8 | To generate user defined SOR for a KPI, along with threshold operation, specify the threshold value. |
| 9 | Click **Save** to save the details provided on screen to the database. |
| 10 | Click **Cancel** to discard the updates made on the screen. |
| 11 | Enter name of a metric or a category to search for the same. You can even provide partial string to search for metrics or categories holding the string. |

### Threshold Operation and Value {#threshold-operation-and-value}

HEAL supports three relational operations for SOR events.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p100-01.png" alt="Threshold Event KPI list with relational operations" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| Relational Operator | Operation | Threshold Value |
| --- | --- | --- |
| Greater Than | &gt; | Event is raised when the actual KPI value is greater than the threshold value specified in the **Values** box. |
| Less Than | &lt; | Event is raised when the actual KPI value is less than the threshold value specified in the **Values** box. |
| Not in Between | &gt;&lt; | Event is raised when the actual KPI value is not in between the set from and to value in the **Values** box. |

For the ease of the user, the **Unit** is displayed next to the **Value** option.

### Mark as Severe {#mark-as-severe}

Refer to **Mark as Severe** above.

### Bulk Actions {#bulk-actions}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p101-01.png" alt="Bulk Actions on Threshold Event KPIs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select the KPIs using the checkboxes on the left side of **Metric** column. Select an action to be performed from **Bulk Actions** combo box on that set of KPIs. You can perform following actions on more than one KPI at a time.

-   Mark as Severe
-   Unmark as Severe
-   Generate Events
-   Do not Generate Events
-   Set to System Defined SOR

**Set to System Defined SOR**

Use this option to reset metrics to default. This turns ON **Generate Events** for the selected KPIs.

### Filtering Metrics {#filtering-metrics}

You can apply filter to display a subset of metrics.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p102-01.png" alt="Service metrics list with Filters dialog box" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| # | Description |
| --- | --- |
| 1 | Click the filter icon to display **Filters** dialog box. |
| 2 | Select a category from **Metric Category** box to display metrics belonging only to the selected category. |
| 3 | A KPI can be selected for the SOR event at two different levels namely **Cluster** and **Any Instance**. Select the required level to display metrics belonging only to the respective level. |
| 4 | Select **Generate Anomalies** box to display metrics with only Generate Anomalies selected. |
| 5 | Select **User Defined SOR** box to display metrics with only user defined SOR selected. |
| 6 | Click **Apply** to set the filter. |
| 7 | Click **Reset** to clear the selected filter. |

## Common Setting for Event Rules {#common-setting-for-event-rules}

This section will guide the user to configure the common setting applicable for the Availability based and Threshold based event rules.

The values displayed in the following screen are default values pre-populated by HEAL. User can change the values as per their requirement.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p103-01.png" alt="Common Setting screen with Persistence and Suppression values - greater than or equal to 1 hour" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Persistence and Suppression values are occurrences in counts.

Values for the Persistence and Suppression vary depending on the Data Collection Frequency.

**Greater than or equal to 1 hour**

For the KPIs for which the data collection interval (frequency) is in hours (i.e. frequency is = or &gt; 1 hour), the persistence and suppression values under this section will be applied for generating the Event.

**Less than 1 hour**

For the KPIs for which the data collection interval (frequency) is in minutes (i.e. frequency is &lt; 1 hour), the persistence and suppression values under this section will be applied.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p103-01.png" alt="Common Setting screen with Persistence and Suppression values - less than 1 hour" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Post selecting the required values in each section, click on the save button.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p104-01.png" alt="Common Setting success notification message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Common Setting saved notification</figcaption></figure>

Click on the cancel button to quit making any changes.

**Note:** When user navigates to other options on the left tab, in middle of making changes **Confirm** pop-up appears with question "You have not saved your changes. Do you want to save?" with '**No**' and '**Yes**'.  
**Yes** - Returns to the same screen, allowing the user to save the changes.  
**No** - Will navigate to the option selected without saving the changes.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p104-02.png" alt="Confirm pop-up to save changes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Whenever you change values for the Persistence and Suppression, you must update the signal closing window time.

Execute following command for the same.

```bash
consul kv put service/pipeline/signalclosewindowtime <minutes>
```

&lt;minutes&gt; is the window time in minutes. This value should be the maximum value of (Persistence + Suppression) among all the services.

**Next** — Control when events are suppressed during planned downtime in [Maintenance Window](maintenance-window/index.md).
