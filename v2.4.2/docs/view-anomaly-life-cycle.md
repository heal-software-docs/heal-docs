---
title: "View the Anomaly Life Cycle"
description: "Follow an anomaly from its first event until it closes"
reading_time: 7
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T05:50:51.458Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c9d7d81a-6b8b-4dda-89b2-87fb9d5dec95"
---

In the HEAL UI, you can follow an anomaly from the event that opened it until it closes. Start from an incident, open the list of its anomalies, and then open one anomaly to see its chart, its events and the forensic data of each event.

One anomaly stays open for as long as the metric violates its threshold. HEAL records each later event on the same anomaly, and does not open a new one. If an anomaly stays open for longer than the maximum open duration, which is 6 hours by default, HEAL closes it, and opens a new one if the violation continues. For the rules, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## <span id="see-anomaly-count"></span>To see the number of anomalies of an incident {#to-see-the-number-of-anomalies-of-an-incident}

1.  On the navigation bar, click **Incidents**.
2.  Select the account, the application and the time range.
3.  In the **No of Anomalies** column, point to the colored bar of the incident. The tooltip shows the number of **High**, **Medium** and **Low** anomalies. The bar has one color for each severity, and the length of each color shows its share of the anomalies.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-count.png" alt="The Incidents page. The tooltip on the anomaly bar of an incident shows High 1, Medium 2 and Low 4."><figcaption class="fd-image-caption">The No of Anomalies column on the Incidents page</figcaption></figure>
    

While the incident is open, the numbers keep changing.

## <span id="open-anomaly-list"></span>To open the list of anomalies {#to-open-the-list-of-anomalies}

1.  On the **Incidents** page, click the colored bar in the **No of Anomalies** column. The **Anomalies** page opens, with 25 anomalies on each page.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-list.png" alt="The Anomalies page of an incident, with High, Medium and Low anomalies in the statuses Open, Ongoing and Close. The ID of the first anomaly is highlighted."><figcaption class="fd-image-caption">The Anomalies page of an incident</figcaption></figure>
    
2.  Click the **Id** of an anomaly. The **Anomaly Detail** page opens.

<div class="admonition info"><p class="admonition-title">Info</p><p>You can also change and download the list:</p><ul><li>To narrow the list, use the <strong>Application</strong> and <strong>Status</strong> filters.</li><li>To choose the columns, click the three dots at the right end of the column headings, select the columns, and click <strong>Apply</strong>.</li><li>To download the list, click the download icon.</li></ul></div>

The list has these columns:

| Column | Description |
| --- | --- |
| Id | The identifier of the anomaly. It starts with `AE`. |
| Start Time, Updated time | When the anomaly started, and when HEAL last updated it. |
| Metric, Metric Attribute | The KPI, and the attribute of a group KPI, for example the disk `dm-0`. `ALL` means that the KPI has no separate attributes. |
| Severity | **High**, **Medium** or **Low**. |
| Events | The number of events of this severity since the incident started. The Anomaly Detail page can list more events, because it shows all the events of the anomaly. |
| Status | The stage of the life cycle; see the next table. |
| Applications | The application that the anomaly belongs to. |
| Threshold Level | Where the threshold is set, for example **Instance** or **Service**. |

The status shows the stage of the life cycle:

| Anomaly status | Meaning |
| --- | --- |
| Open | The metric violated its threshold, and the first event opened the anomaly. |
| Ongoing | The violation continues. HEAL adds events to the anomaly. |
| Close | The anomaly is closed. HEAL adds no more events to it. |

## <span id="anomaly-details"></span>To see the details of an anomaly {#to-see-the-details-of-an-anomaly}

1.  On the **Anomalies** page, click the **Id** of the anomaly. The top of the **Anomaly Detail** page shows the start time, the end time, the status, the service, the metric and its unit, and the type and level of the threshold. **Ended On** stays empty until the anomaly closes.
2.  Read the chart. The line shows the values of the metric, and the colored markers on the line are the events of the anomaly. To see the time, the instance and the value of a point, point to it.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-event-marker.png" alt="The Anomaly Detail page with the chart of the memory utilization. The marker of the first event is highlighted, and its tooltip shows the time, the instance and the value 84.56."><figcaption class="fd-image-caption">An event on the chart of an anomaly</figcaption></figure>
    
3.  To see the details of an event, click its marker; see [To see an event and its forensic data](view-anomaly-life-cycle.md#event-details).

## <span id="event-details"></span>To see an event and its forensic data {#to-see-an-event-and-its-forensic-data}

When a metric violates its threshold, HEAL can run commands on the host and keep their output, for example the list of running processes. This forensic data helps you to find the cause. The **Event Details** window shows an event together with its forensic data.

1.  On the **Anomaly Detail** page, open the event in one of these ways:
    
    -   On the chart, click the colored marker of the event.
    -   In the [list of events](view-anomaly-life-cycle.md#anomaly-events), click **View** in the **Forensics** column.
    
    The **Event Details** window opens on the right. Its title shows the ID and the time of the event.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-event-details.png" alt="The Event Details window with the Event card, the Forensic Details card and the first rows of the collected forensic data."><figcaption class="fd-image-caption">The Event Details window</figcaption></figure>
    
2.  Read the **Event** card and the **Forensic Details** card. The table after these steps describes them.
3.  Under **Forensic data collected as follows**, click the arrow of a row to see the output of that command.
    
    <figure class="fd-image-figure my-4" style="max-width:460px"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-forensic-data.png" alt="The collected forensic data. The row with the running processes and their memory use is open. Its arrow and its download icon are highlighted."><figcaption class="fd-image-caption">The output of a command in the forensic data</figcaption></figure>
    
4.  To save the output as a file, click the download icon of the row. If the output is long, the window shows only a part of it. Download the file to see all of it.
5.  To close the window, click **×**.

The window has these parts:

| Part | What it shows |
| --- | --- |
| Event | The services, the instance, the event score, and a description with the expected and the actual value of the metric. |
| Forensic Details | The metric category and the service for which HEAL collected the data, and the component name, the component type, the host address and the component instance. |
| Forensic data collected as follows | One row for each command, with the time. The commands depend on the metric category. For a memory event, for example, the rows show the running processes with their memory use, the tree of processes and the virtual memory statistics. |

If HEAL collected no forensic data for the event, the window shows only the two cards. An administrator sets up the collection; see [Configuring Forensic Action Instance Wise](configuring-forensic-action-instance-wise.md).

## <span id="severity-bands"></span>To see the thresholds on the chart {#to-see-the-thresholds-on-the-chart}

1.  On the **Anomaly Detail** page, turn on **Severity Bands**. The legend below the chart shows the color of each level: **LOW**, **WARNING** (Medium) and **HIGH**.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-bands.png" alt="The chart of an anomaly with Severity Bands turned on. The bands end at 20, 80 and 98 percent."><figcaption class="fd-image-caption">The severity bands on the chart of an anomaly</figcaption></figure>
    
2.  Compare the line with the bands. Each band ends at the threshold of its level.

In the example, the administrator set the [thresholds](mltg-set-service-thresholds.md) to 20% for Low, 80% for Warning and 98% for High. The first event has the value 84.56%. This is above the Low and the Warning threshold but below the High threshold, so the event is Medium. A value above 98% is High.

The chart shows bands only for metrics that have thresholds, and only for the levels that are enabled. For example, if only High is enabled with the value 60, there is one band from 0 to 60.

## <span id="anomaly-events"></span>To see all the events of an anomaly {#to-see-all-the-events-of-an-anomaly}

1.  On the **Anomaly Detail** page, click the list icon above the chart. The events are listed with the newest first, 25 on each page.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-events.png" alt="All 11 events of an anomaly, from Open to Close, with the columns Id, Event Time, Event Status, Value, Severity, Threshold, Event Score and Forensics. The list icon and the View link of the first event are highlighted."><figcaption class="fd-image-caption">The events of an anomaly</figcaption></figure>
    
2.  To see the forensic data of an event, click **View** in the **Forensics** column.
3.  To go back to the chart, click the chart icon.

<div class="admonition info"><p class="admonition-title">Info</p><p>To download the events, click the download icon.</p></div>

The list has these columns:

| Column | Description |
| --- | --- |
| Id | The ID of the anomaly, followed by the number of the event. The numbers go up by one with each event. |
| Event Time | When the event occurred. |
| Event Status | **Open** for the first event of the anomaly, **Update** for the later events, and **Close** for the event that closes the anomaly. |
| Value | The value of the metric at the time of the event. |
| Severity | The severity code of the event: `433` is High, `432` is Medium and `431` is Low. |
| Threshold | The expected values at the level that the event violated. For example, `<80%` means that a value below 80% was expected. |
| Event Score | How far the value is from the threshold. A higher score means a larger deviation. |
| Forensics | **View** opens the forensic data of the event. Dashes mean that there is none. |

## <span id="search-by-id"></span>To search by ID {#to-search-by-id}

You can search with a part of an ID on the Incidents page, on the Anomalies page and in the list of events. You no longer need the complete ID.

1.  In the search box, type at least five characters from any part of the ID, for example its last five digits. Uppercase and lowercase letters give the same result.
2.  Select an ID from the list of matches.
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-alc-search.png" alt="The search box of the Anomalies page with the text 29974 and a list of matching anomaly IDs below it."><figcaption class="fd-image-caption">Matching IDs for a part of an ID</figcaption></figure>
