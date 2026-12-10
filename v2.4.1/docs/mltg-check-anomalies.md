---
title: "Check anomalies after you change thresholds"
description: "Compare live anomalies with your saved threshold settings"
reading_time: 6
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.789Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3a4ceeb2-a3c1-46d5-b63e-82962fded55d"
---

After you save thresholds or anomaly settings, compare real anomalies with the saved settings. Use breaches that occur on their own. You cannot set the values that a KPI reports, even in a user acceptance testing (UAT) environment.

## Before you begin {#before-you-begin}

Record the following settings for the KPI that you check:

-   The enabled levels, with their operations and values.
-   Whether the KPI has an instance threshold or uses the service threshold. To see an instance threshold, open the **Set Threshold** dialog box of the KPI on the instance. For more information, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).
-   The collection interval of the KPI, and the Persistence and Suppression values that apply. An instance threshold has its own values. Otherwise, the values come from the **Anomaly Configurations** card that matches the collection interval.
-   The Closing Window and Max Data Breaks values that apply to the service.

**Important:** Do not change any settings while you check. A save closes the open anomalies in its scope.

## <span id="find-incident"></span>To find the incident {#to-find-the-incident}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Incidents**.
2.  In the upper-right corner of the page, make sure that the correct account is selected.
3.  In the **Application** list, select the application, and then, in the **Service** list, select the service.
4.  In the time range list in the upper-right corner, select a range that covers the period after your change.
5.  Keep the **Type**, **Status**, and **Severity** filters broad until you find the incident. A narrow filter can hide it. The **OPEN**, **CLOSED**, **UPGRADED**, and **DOWNGRADED** cards summarize the open and closed incidents, the Early Warnings that were upgraded, and the Problems that were downgraded.
6.  Click the **Incident Id** of the incident.
7.  Make sure that the incident matches your change. Other incident types and states might show different details. A closed Early Warning incident shows the following details:
    -   **Started On**, **Ended On**, and **Status**: the incident covers the period after your change.
    -   **Impacted Entities**: the application and service are the ones that you changed.
    -   **Category Wise Anomalies**: the category of your KPI is listed.
    -   **Sequence of events**: the events fall in the period after your change.
8.  Record the description, the service, and the **Started On** time of the incident. You use them to find the signal in the Classic HEAL UI.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-practical-incidents-20261005.png" alt="The Incidents page with the Application, Service, Type, Status, and Severity filters, a time range of Last 1 month, summary cards for open, closed, upgraded, and downgraded incidents, and a list of incidents with clickable Incident Id values." style="max-width:100%;height:auto"><figcaption>The Incidents page, filtered to closed Early Warning incidents. Names and IDs are examples.</figcaption></figure>

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-practical-incident-details-20261005.png" alt="A closed Early Warning incident showing Started On, Ended On, and Status, the Impacted Entities cards for one application and one service, and Category Wise Anomalies with the CPU category." style="max-width:100%;height:auto"><figcaption>The details of a closed Early Warning incident.</figcaption></figure>

An empty incident list does not show that the configuration failed. Check the KPI readings for the same period, starting at step 5 of the following procedure.

## <span id="record-events-readings"></span>To record the events and readings of the KPI {#to-record-the-events-and-readings-of-the-kpi}

1.  Open the Classic HEAL UI at the address that your administrator gives you, and then, on the navigation bar, click **Signals**.
2.  In the upper-right corner of the page, make sure that the correct account is selected.
3.  Find the signal by the description, the service, and the **Started On** time that you recorded, and then click its **Id**. Do not search by the **Incident Id**, which is not a signal **Id**. For more information, see [Find and read a signal in the Classic HEAL UI](mltg-read-signals.md).
4.  In the **Timeline** pane of the signal report, click the **more events** link of the service to show its earlier events. For each event of the KPI and instance, record the time, the value, the severity, and the state.
5.  To open the KPI charts, click the instance name in a Timeline entry of the KPI for the instance or the cluster that you check. If there is no such entry, even among the earlier events, for example because no incident opened, open the charts from the Health Summary instead. For more information, see [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md).
6.  In the time range list, select **Last 30 mins** or **Last 1 hour**, which show each reading. A range shorter than the collection interval of the KPI might show no reading. If the chart shows too few readings, for example for a KPI collected every hour, select a longer range. Longer ranges combine readings: a 4-hour range into one point for every 15 minutes, and a 24-hour range into one point for every hour. If the KPI is collected more often than that, do not count a point as one reading.
7.  In the time zone list, select a time zone. Use the same time zone on every screen that you compare.
8.  Optional: To see an earlier period, select the end of that period in the **from** box.
9.  Point to each reading of the KPI in the period, and then record its time and value.
10.  Compare the events and the readings with the settings that you recorded. Count the violating readings, not the markers. Persistence and Suppression decide which violations record events. For the expected results, see [Compare the results with the settings](#compare).

## <span id="compare"></span>Compare the results with the settings {#compare-the-results-with-the-settings}

The following table lists what to expect for each part of an anomaly, and when no anomaly opens. For a worked example, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

| Check | Expected result |
| --- | --- |
| No anomaly | Correct while no level has a run of consecutive violations as long as its Persistence count. If a run reaches Persistence and no anomaly opens, see [A KPI breaches, but no anomaly opens](mltg-troubleshoot.md#no-anomaly). |
| First event | On the violation that completes the Persistence count of the level. The start time of the anomaly is the time of the first violation, not of the event. |
| Updates | While the breach continues, the level does not record an event for its Suppression count of violations. The next violation records an update event. With Suppression 0, every further violation of the level records an event. |
| Severity | If several levels are due on the same reading, the event has the highest of their severities. The severity can go down as well as up on the same anomaly. |
| Close | After the Closing Window count of consecutive normal readings, or on the next missing reading after Max Data Breaks consecutive missing readings. |

The anomaly records why it closed. Read the reason in the description of the anomaly or in its **Close** entry on the Timeline. A closed anomaly does not prove recovery. The following table lists the causes and what the anomaly shows.

| Cause | What the anomaly shows |
| --- | --- |
| Readings stayed normal for the Closing Window. | **Violations are stopped** |
| Missing readings exceeded Max Data Breaks. This is a data gap, not a recovery. | **Data collection stopped** |
| A maintenance window started. HEAL ignores violations during maintenance. For more information, see [What happens during a maintenance window](mltg-how-heal-evaluates-thresholds.md#maintenance). | **Maintenance window** |
| Someone saved a change to the settings in scope. | A closure for a configuration change |
| The anomaly was open longer than the maximum open duration, which is 6 hours by default. HEAL operations set this value; it is not in the UI. | A closure for the maximum duration |

## Next step {#next-step}

If a result differs from what you expect, see [Troubleshoot multi-level thresholds](mltg-troubleshoot.md).
