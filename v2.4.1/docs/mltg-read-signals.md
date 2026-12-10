---
title: "Find and read a signal in the Classic HEAL UI"
description: "Find a signal on the Signals page and read its Timeline"
reading_time: 6
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.796Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7b977073-c64a-4af5-a0ec-8cb670264bc2"
---

In the Classic HEAL UI, the **Signals** page lists signals, which correlate related anomalies. **Lead Signals** lists the Problems and Early Warnings. The report of a signal shows the events of its anomalies in the **Timeline** pane. Use the report to check the time and the severity of each event of a KPI.

## <span id="find-signal"></span>To find a signal {#to-find-a-signal}

1.  Open the Classic HEAL UI at the address that your administrator gives you, and then, on the navigation bar, click **Signals**.
2.  In the upper-right corner of the page, make sure that the correct account is selected.
3.  Click **Lead Signals**. The following table describes the columns of the list.
    
    <div class="heal-table-scroll"><table style="break-inside:avoid;page-break-inside:avoid"><thead><tr><th>Column</th><th>Description</th></tr></thead><tbody><tr><td><strong>Type</strong></td><td><strong>EW</strong> for Early Warning or <strong>P</strong> for Problem. The type is not a severity.</td></tr><tr><td><strong>Id</strong></td><td>The identifier of the signal.</td></tr><tr><td><strong>Severity</strong></td><td><strong>Low</strong>, <strong>Warning</strong>, or <strong>Critical</strong>: the severity of the latest violating event of the signal, so it can go down as well as up. It changes only when HEAL records an event, so during Suppression it can lag the readings. Read the label, not the color.</td></tr><tr><td><strong>Description</strong></td><td>The description of the signal, which names its root cause services. Other services of the signal might not be named, and the list does not show KPIs. To find the signal for a KPI, filter the list by the application of the KPI. Then open each signal and look for the KPI in its <strong>Timeline</strong> pane, including the earlier events that each <strong>more events</strong> link shows.</td></tr><tr><td><strong>Status</strong></td><td>One of the following values:<ul><li><strong>Open</strong>: HEAL sets this status when it creates the signal.</li><li><strong>Upgraded</strong>: an Early Warning escalated to a Problem because transactions at an entry-point service became affected.</li><li><strong>Downgraded</strong>: a Problem returned to Early Warning because the violations of its entry-point transactions stopped.</li><li><strong>Closed</strong>: every anomaly of the signal closed. A saved change to thresholds or anomaly settings also closes the open anomalies in its scope, so <strong>Closed</strong> does not prove recovery. For the closure reasons, see <a href="../mltg-check-anomalies/#compare">Compare the results with the settings</a>.</li></ul></td></tr><tr><td><strong>Applications</strong></td><td>The applications of the affected services and of any downstream services.</td></tr><tr><td><strong>Anomaly Count</strong></td><td>The number of anomalies that HEAL reports for the signal. Each KPI evaluation, such as the cluster value, one instance, or one group KPI attribute, can add its own anomaly. A low count does not mean a small problem.</td></tr><tr><td><strong>Last Event Time</strong></td><td>When the most recent event of the signal occurred.</td></tr><tr><td><strong>Started On</strong> and <strong>Ended On</strong></td><td>When the signal began and when it closed. <strong>Ended On</strong> shows a dash (--) while the signal is open.</td></tr></tbody></table></div>
    
4.  In the time range list in the upper-right corner, select the length of the period, for example **Last 1 hour**. To see an earlier period, select the end of that period in the **from** box.
5.  In the time zone list, select a time zone. Use the same time zone on every screen that you compare.
6.  Optional: In the **Search By ID/Description** box, type the **Id** or the description of the signal. If you start from an incident in the New HEAL UI (UI 2.x), type the description of the incident. Then find the signal whose service and **Started On** time match those of the incident. Do not search by the **Incident Id**, which is not a signal **Id**.
7.  Optional: At the upper right of the list, click the filter icon. The **Filters** panel opens.
8.  Optional: In the **Filters** panel, set the fields that you need, and then click **Apply**. Keep the filters broad, because a narrow filter can hide the signal. The following table describes the fields.
    
    | Field | Values |
    | --- | --- |
    | **Started/Ended On** | The start and end dates and times. Before you apply them, check the time range and the time zone of the page. |
    | **Type** | Problem or Early Warning. |
    | **Severity** | Low, Warning, or Critical. |
    | **Status** | Open, Upgraded, Downgraded, or Closed. |
    | **Applications** | One or more applications. |
    
9.  Click the **Id** of the signal. The signal report opens.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-signals-list-noid.png" alt="The Signals page of the Classic HEAL UI for the Demo account, with Lead Signals selected and the Search By ID/Description box at the left. The time range list, set to Last 1 hour, the from box, and the time zone list are in the upper-right corner, and the filter icon is at the upper right of the list. The list has the columns Type, Id, Severity, Description, Status, Applications, Anomaly Count, Last Event Time, Started On, and Ended On. Its one row is an EW signal with Severity Warning, a description that names Ser-1 as the root cause service, Status Open, Applications App-1, App-1, and a dash in Ended On." style="max-width:100%;height:auto"><figcaption>The Lead Signals list with one open Early Warning signal.</figcaption></figure>

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-signals-filter-panel.png" alt="The Filters panel of Lead Signals, with the Started/Ended On date and time boxes, the Type, Severity, Status, and Applications lists, and the Apply and Reset buttons." style="max-width:100%;height:auto"><figcaption>The Filters panel of Lead Signals.</figcaption></figure>

## <span id="read-report"></span>To read a signal report {#to-read-a-signal-report}

1.  In the time zone list at the right of the report header, select the time zone that you use on the other screens. Every time on the report uses this time zone.
2.  In the report header, read **Status**, **Severity**, **Started**, and **Ended**. The following table describes them.
    
    | Item | Meaning |
    | --- | --- |
    | **Status** | The status of the signal as a whole, with the same values as in the list. |
    | **Severity** | The severity of the latest violating event of the signal, from any service. It can be lower than the severity of an earlier event. |
    | **Started** and **Ended** | When the signal began and when it closed. **Ended** shows a dash (--) while the signal is open. |
    
3.  In the **Timeline** pane, read the latest event of each service. Each service has its own block, so read every block, not only the first one. You see only the services of applications that you have access to.
4.  To see the earlier events of a service, click its **more events** link, for example **84 more events**. The earlier events are listed with the newest first, each with its time. To read the events in the order that they occurred, start at the bottom.
5.  For each event of the KPI that you check, record the time, the instance, the value, the expected clause, the severity, and the state. One service block can list the entries of several instances, so keep the entries of each instance separate. The following table describes the entries.
    
    | Item | How to read it |
    | --- | --- |
    | Entry for a threshold event | The entry has the form *Metric* for *Instance* is *value unit* (expected *expectation*), *severity*, *state*. For example: CPU\_UTIL for SolarisHost is 28 Percentage (expected 40 Percentage and above), Low, Ongoing. |
    | Entry for an availability event | The entry has the form *Metric* for *Instance* is Down, *severity*, *state*, with no value or expected clause. For example: Host Availability for Host-1 is Down, Critical, Ongoing. |
    | Time | The event timestamp that the **Timeline** pane shows with the entry. It uses the time zone of the report. |
    | Instance name | A link to the charts of the instance. An entry whose instance name ends in \_cluster, such as HOST\_15\_cluster, belongs to the cluster evaluation. An entry with a plain name, such as HOST\_16, belongs to one instance. HEAL evaluates the two separately, so one KPI can have both entries, and they are not duplicates. Compare them at the same reading time. For more information, see [Cluster and instance evaluations](mltg-how-heal-evaluates-thresholds.md#clusters-instances). |
    | Value | One reading, recorded with the event. It is not an average, and it is not necessarily the latest reading. |
    | Expected clause | Where the reading was expected to be for the level that recorded the event. It is not the breach condition. For example, expected 40 Percentage and above comes from the condition &lt; 40. A range, such as expected 20-80 Percentage, comes from the condition &lt;&gt; 20 and 80. |
    | Severity | The severity of this event. Earlier events can have other severities. |
    | State | The state recorded with the event, such as **Ongoing** or **Close**. A **Close** entry is the event that closed the anomaly, and it does not prove recovery. A closed anomaly does not reopen: if the same KPI breaches again, the later entries belong to a new anomaly. The signal does not close while its other anomalies are open. The state is separate from the header **Status**: for example, the header shows **Open** while the entries show **Ongoing**. |
    
6.  To see the readings of the KPI, click the instance name in the entry. The charts of the instance open with the KPI in view. A name that ends in \_cluster opens the cluster-level charts.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-anomaly-report.png" alt="A signal report in the Classic HEAL UI. The header shows Status Open, Severity Warning, and a dash for Ended, with the time zone list at the right, and the Impact Summary names Ser-1 as the root cause service. The Timeline pane shows the latest event of three services: Host Availability for Host-1 is Down, Critical, Ongoing for Ser-2; Host Availability for Host-4 is Down, Warning, Ongoing for Ser-1, the most recent of the three; and Host Availability for Host-8 is Down, Low, Ongoing for Ser-3. Their links read 84 more events, 79 more events, and 33 more events. The map area reads No Service Dependency Map Found, and the Related Signals panel shows None for each type of signal." style="max-width:100%;height:auto"><figcaption>A signal report. The header shows Warning, the severity of the latest violating event, although Ser-2 has an earlier Critical event.</figcaption></figure>

## Next step {#next-step}

To check the readings of the KPI around each event, see [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md).
