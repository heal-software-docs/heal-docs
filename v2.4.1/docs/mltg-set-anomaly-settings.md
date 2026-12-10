---
title: "Set anomaly settings for an application or a service"
description: "Set levels, Persistence, Suppression, and closure counts"
reading_time: 5
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.506Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d9a9dafc-11b6-4c24-a088-77b5b1abc01a"
---

Anomaly settings decide which severity levels an application or a service can use, how many violations record an event, and when an anomaly closes.

A new application starts with the values of its account, and a new service starts with the values of its application. If the same values apply to all services of an application, set them for the application before you add its services. To give one service different values, set them for the service. A value that you save for a service replaces the application value for that service.

## Before you begin {#before-you-begin}

Check the following before you start:

-   Make sure that each level that you need is available from the parent scope. For example, if Warning is disabled for application App-1, Warning is unavailable in the anomaly settings of App-1's services, such as Ser-1. To use Warning for Ser-1, select it for App-1 first.
-   Find the collection interval of the KPIs that the settings apply to. The interval decides which **Anomaly Configurations** card a KPI uses. The **Collection Interval (min)** column on the Metrics page of an instance shows it. For more information, see [To open the Metrics page for an instance](mltg-set-instance-kpi-threshold.md#open-metrics). If the collection interval of a KPI changes later, review the Persistence and Suppression values that apply to it.

**Caution:** Saving anomaly settings closes the open anomalies in that application or service, even if KPIs are still breaching. Signals whose anomalies all close also close, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="open-application"></span>To open the anomaly settings for an application {#to-open-the-anomaly-settings-for-an-application}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Control Center** (the gear icon). To see the name of an icon, point to it.
2.  Click **Topology**, and then click the **Applications** card.
3.  In the upper-right corner of the page, make sure that the correct account is selected.
4.  On the **Application** tab, click **List**.
5.  In the row for the application, click the three-dot **Actions** button, and then click **Anomaly Settings**. The **Set Threshold** dialog box opens. Despite its title, it contains the anomaly settings of the application, not KPI thresholds. It has the same fields as the **Anomaly Settings** tab of a service.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-application-row-menu.png" alt="The Application tab in Topology with the Actions menu of App-1 open, showing the Edit application and Anomaly Settings commands." style="max-width:100%;height:auto"><figcaption>The Actions menu of an application.</figcaption></figure>

## <span id="open-service"></span>To open the anomaly settings for a service {#to-open-the-anomaly-settings-for-a-service}

1.  In the New HEAL UI, on the navigation bar, click **Control Center**.
2.  Click **Monitoring**, and then click the **Thresholds** card.
3.  In the upper-right corner of the page, make sure that the correct account is selected.
4.  In the **Application** list, select the application, and then, in the **Service** list, select the service.
5.  Click the **Anomaly Settings** tab.

## <span id="set-the-anomaly-settings"></span>To set the anomaly settings {#to-set-the-anomaly-settings}

1.  Under **Severity Levels**, select the check box for each level to use, and clear the others. A level that is unavailable is disabled at a parent scope. When you clear a level, its **Persistence** and **Suppression** boxes become unavailable but keep their values.
2.  Under **Anomaly Configurations**, type the **Persistence** and **Suppression** values for each selected level in the card that matches the collection interval of your KPIs. If the application or service has KPIs of both kinds, set both cards, with values suited to each interval. Otherwise, check the values in the other card. The banner **Occurrence in counts for persistence and suppression** means that these values count readings, not minutes. The following table describes the cards.
    
    | Card | Used by KPIs collected |
    | --- | --- |
    | **Greater than or equal to 1hr** | Every hour or less often, for example every hour or every 4 hours |
    | **Less than 1hr** | More often than every hour, for example every minute or every 30 minutes |
    
    The following table describes the fields.
    
    | Field | What to enter |
    | --- | --- |
    | **Persistence** | The number of consecutive violations of the level that record an event, from 1 through 1440. If no anomaly is open, the event opens one. With 1, the first violation records the event. |
    | **Suppression** | After an event, the number of further violations of the level that do not record an event, from 0 through 1440. The next violation records an update event on the same anomaly. With 0, every further violation of the level records an event. |
    
    The same count takes longer at a longer interval. For example, with Persistence 5, HEAL records the event at the fifth consecutive violation. That is 4 minutes after the first violation for a KPI collected every minute, and 4 hours after it for an hourly KPI. For a worked example, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).
    
    **Tip:** Use higher Persistence and Suppression values for Low and lower values for Critical. Your configuration then reacts faster as severity rises.
    
3.  In the **Closing Window** box, check the value, and change it if needed. It is the number of consecutive normal readings that close an open anomaly, from 1 through 1440. The unit **Occurrences** beside this box and the **Max Data Breaks** box means readings, not minutes. A violation before the count completes restarts the count.
4.  In the **Max Data Breaks** box, check the value, and change it if needed. It is the number of consecutive missing readings to tolerate, from 1 through 1440. For example, with a value of 3, an open anomaly closes on the fourth consecutive missing reading. Missing readings are not normal readings: they freeze the violation counts.
5.  In the dialog box, or at the bottom of the service tab, click **Save**.
6.  To verify, open the anomaly settings again, and then check the saved values. If you changed an application, also check the anomaly settings of its services.

To discard unsaved changes, click **Reset**. Reset restores the values that the dialog box or tab opened with.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-anomaly-settings-service.png" alt="The Anomaly Settings tab for application App-1 and service Ser-1, with the banner Occurrence in counts for persistence and suppression, the Severity Levels check boxes, the two Anomaly Configurations cards with Persistence and Suppression boxes for Low, Warning, and Critical, and the Closing Window and Max Data Breaks boxes." style="max-width:100%;height:auto"><figcaption>The Anomaly Settings tab of a service. The values shown are examples.</figcaption></figure>

## Next step {#next-step}

[Set KPI thresholds for a service](mltg-set-service-thresholds.md)
