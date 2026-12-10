---
title: "KPI Data at Cluster and Instance Level"
description: "Read KPI trends for a cluster or a single instance, the severity marks on them, and how roll-up sets the data interval for each time range."
reading_time: 9
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.491Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3cdaceef-2dad-426a-8a2b-c5b5222318e6"
---

**Classic HEAL UI**

The Instance Detail screen is where you read the actual KPI trends behind a service — every metric HEAL collects for one host or component, plotted over the time range you choose, with each threshold breach marked on the line in the color of the severity level it broke. This page explains how to open it, how cluster-level and instance-level readings differ, and how to read what is on the chart.

## Open the KPI data {#open-the-kpi-data}

There are three ways in, and they all land on the same screen:

-   **From the heat map.** On [Service Details](viewing-service-details-what-you-can-do-here.md), click any block in the overview heat map. The block you click fixes both the instance and the metric category you land on.
-   **From the instance list.** Open the **Services** tab, click through to the service's **Health Summary**, and select the instance you want to inspect.
-   **From a signal.** On the timeline of a Problem or Early Warning report, click the instance name in an event line — for example `HOST_15_cluster` or `HOST_16` — to open that instance with the violated KPI in view. See [Viewing a Problem Report](view-problem-report.md).

The screen header names the service, and the strip under the tabs identifies the instance itself: **Instance Name**, **Component**, **Description**, **Component Id**, **Interface\_list** and **Containername**. Click the **…** at the end of that strip for the remaining attributes.

## Cluster level and instance level {#cluster-level-and-instance-level}

A component that runs as a cluster reports the same KPI at two levels, and HEAL keeps them separate all the way through:

| Level | What the reading covers | How it is named |
| --- | --- | --- |
| **Cluster level** | The cluster taken as a whole, across every instance in it. | The host or component name with a `_cluster` suffix. |
| **Instance level** | One host or component instance on its own. | The instance name. |

The distinction is not only a display choice. Thresholds are configured per level — the Component Based threshold grid in the Control Center carries a **Level** column with *clusters* and *instances* rows for the same metric — so one KPI can be watched at a strict level on the cluster and a looser one on each instance, or watched at only one of the two. See [Set KPI thresholds for a service](mltg-set-service-thresholds.md#component-kpi).

**Two entries for one KPI is normal.** Because both levels are evaluated independently, a clustered component can show an anomaly for the cluster and another for an instance on the same KPI at the same time, and the two can disagree — the cluster-level value can sit inside its range while one instance is well outside its own. They are not duplicates, and neither is the “real” one. See [Reading an Anomaly](reading-an-anomaly.md).

## Choose the tab for the KPI type {#choose-the-tab-for-the-kpi-type}

Three tabs sit across the top of the screen, and they decide which family of KPIs the categories below belong to:

-   **Workload.** The load the instance is serving — requests and responses, request status, and response time.
-   **Behaviour – VM / Host.** How the host behaves: CPU, memory, disk, network, file handles, host availability, host-level ConfigWatch.
-   **Behaviour – Component.** How the application component behaves: component properties and version, component-level ConfigWatch and File Watcher, and the KPIs specific to the mapped component type.

**Component KPIs.** When an instance is mapped to a component in the Control Center, HEAL also collects that component’s own KPIs and they appear on the **Behaviour – Component** tab. See [Component KPIs](component-kpis/index.md) for what each supported component reports.

## What’s on the screen {#what-rsquo-s-on-the-screen}

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mtvvrynv_zvkzhdc1b-r1.png" alt="Instance Detail screen with the Metric Categories sidebar, severity legend, and CPU metric pods showing severity-coloured breach points"><figcaption class="fd-image-caption">Instance Detail — Behaviour – VM / Host, CPU category</figcaption></figure>

-   **Time range.** The picker in the header sets the window for every chart on the screen, with a **from** date and a timezone beside it.
-   **Metric Categories.** The left sidebar lists the categories available on the selected tab, alphabetically. A **red dot** beside a category means it has at least one event in the current window; an amber dot on ConfigWatch means configuration changes were detected. Use the search icon in the sidebar header to find a category by full or partial name. KPIs that belong to no category are grouped under **Others**.
-   **Total Metrics** and **Data Not Available.** The total number of metrics in the selected category, and the number without data in the window. Click **Data Not Available** to list the metrics with no data.
-   **Severity legend.** The key for the marks on every chart — **Low**, **Warning** and **Critical**, the three multi-level threshold severities.
-   **Events / All.** **Events** narrows the pods to KPIs that raised an event in the window; **All** shows every KPI in the category. If the category has events, **Events** is selected when you arrive; if it has none, **All** is. KPIs with events are listed first either way.
-   **Search for metrics.** Filters the pods within the selected category by KPI name.

## Read a KPI pod {#read-a-kpi-pod}

Each pod is one KPI, titled with its name and unit — for example **CPU Util (Percentage)**. The line is the KPI’s trend across the selected window; small points are ordinary readings.

### Breaches are colored by severity {#breaches-are-colored-by-severity}

A reading that breached a threshold is drawn as a larger square in the color of the level it broke, so you can see which level was in force at each point without opening anything:

| Mark | Meaning |
| --- | --- |
| Small plain point | A collected reading that broke no threshold. |
| Amber square | A reading that breached the **Low** level. |
| Orange square | A reading that breached the **Warning** level. |
| Red square | A reading that breached the **Critical** level. |

**Read the legend, not the hue — and remember Low is not Normal.** A gold Low marker is the mildest band of a real breach, not a healthy reading; a reading that matched no enabled threshold is drawn as a plain point instead. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md) for the full color key. Low and Warning are adjacent shades of amber and orange and are easy to confuse at a glance, especially on a projector or a color-managed display. Check the legend at the top of the screen and the recorded event severity in the anomaly timeline before you act; the point tooltip can show only a timestamp and metric value.

**A colored point is a violation, not an anomaly.** A violation opens an anomaly only if the level’s persistence requirement is met; with Persistence 1, the first violation can open one. A run of colored points with no corresponding anomaly usually means persistence was never satisfied. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

### Hover, switch range, expand {#hover-switch-range-expand}

-   **Hover a point** for its timestamp and KPI value. When event details are available, compare their recorded time, value, condition and severity with the anomaly timeline. A chart reading may have no event because Persistence was not met or Suppression held the update; forensics appear only when captured for a recorded event.
-   **SOR / NOR toggle.** Switches the pod between the **Static Operating Range** set by an administrator in the Control Center and the **Normal Operating Range** learned by the Machine Learning Engine. When both exist for a KPI, NOR is selected by default; when only one exists, the toggle stays on it.
-   **Expand icon.** Opens the pod full-screen for a closer look at a busy chart.
-   **Hover the KPI name** in the pod header for its description. Where none is configured, the tooltip reads “KPI description not available”.

**Threshold bands are not drawn in this release.** The SOR and NOR ranges govern which readings breach and are reported in the event details, but the bands themselves are not plotted behind the line on these charts. Use the displayed values and recorded event conditions to check the rule.

## Time range and roll-up {#time-range-and-roll-up}

How much detail you get depends on the window you pick:

-   **Last 30 minutes** and **Last 1 hour** plot minute-level data.
-   Beyond an hour the data is rolled up — a 15-minute roll-up at **Last 4 hours**, an hourly roll-up at **Last 24 hours**.
-   Events still appear on rolled-up charts, so a breach is never hidden by the roll-up; only the resolution of the line changes.

Roll-up applies to the collated KPI data. It runs as scheduled roll-up jobs that an administrator enables; see [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md).

### Data interval and data points for each time range {#data-interval-and-data-points-for-each-time-range}

The table below defines the UI data viewing interval and expected number of data points for each data range:

| Time range | Collation interval | Data points | Collation duration |
| --- | --- | --- | --- |
| Last 30 minutes | Every 1 minute | 30 | 1 min |
| Last 1 hour | Every 1 minute | 60 | 1 min |
| Last 4 hours | Every 15 minutes | 16 | 15 min |
| Last 12 hours | Every 30 minutes | 24 | 30 min |
| Last 24 hours | Every 60 minutes (1 hour) | 24 | 60 min |
| Last 1 week | Every 1440 minutes (1 day) | 7 | 1440 min |
| Last 1 month | Every 1440 minutes (1 day) | 30/31 (based on the selected month); 28 (February) / 29 (February leap year) | 1440 min |

### Time ranges you can view for older dates {#time-ranges-you-can-view-for-older-dates}

Data is aggregated (rolled up) over time to balance detail and performance. The following table provides information on the type of data available for a specific duration:

| Selected date | Collation interval | Time ranges available | Time ranges not available |
| --- | --- | --- | --- |
| Present day – last 7 days | Every 1 min (high granularity) | 30 min, 1 hr, 4 hr, 12 hr, 1 day, 1 week, and 1 month | NA |
| Last 8 days – last 14 days | Every 15 min | 4 hr, 12 hr, 1 day, 1 week, and 1 month | 30 min &amp; 1 hr |
| Last 15 days – last 21 days | Every 30 minutes | 12 hr, 1 day, 1 week, and 1 month | 30 min to 4 hrs |
| Last 22 days – last 28 days | Every 60 minutes (1 hour) | 1 day, 1 week, and 1 month | 30 min to 12 hrs |
| Last 29 days – last 365 days | Every 1440 minutes (1 day) | 1 week and 1 month | 30 min to 1 day |

**Note:** To see roll-up details for a particular day, choose a date within the specified duration above.

### View roll-up data for a selected date {#view-roll-up-data-for-a-selected-date}

To view the roll-up data, select a specific date and time range to analyze:

1.  Select a specific date. This can be today or a past date.
2.  Choose a time duration. Options include the last 30 minutes, 1 hour, 4 hours, 12 hours, 24 hours, 1 week, or 1 month.
3.  If the chosen time duration is not available for the selected date, a pop-up message appears to inform you.

For the date and time picker, see [Setting Date and Time](setting-date-and-time.md).

### Metrics with no data {#metrics-with-no-data}

Metrics with no data in the window are not plotted. Click **Data Not Available** to see them:

![Data not available view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_df7761ef7b_e679efcd9ee8-r1.png)

**An empty chart is not proof of health.** No data can mean the agent stopped reporting, the collection interval is longer than the window you picked, or the instance is under maintenance. Widen the range before you conclude a KPI is quiet. For what maintenance does to collection and signals, see [Heat Maps &amp; Maintenance](viewing-service-details-monthly-heat-map-data.md).

Next

-   [Searching and Analyzing KPIs](viewing-service-details-search-metrics-and-categories.md) — select metrics, read event details, and work with group KPIs.
-   [Heat Maps &amp; Maintenance](viewing-service-details-monthly-heat-map-data.md) — the heat map this screen drills down from, and maintenance windows.
-   [Reading an Anomaly](reading-an-anomaly.md) — what happens when these breaches become an anomaly.
-   [About multi-level thresholds](mltg-about-multi-level-thresholds.md) — the three severity levels behind the colors.
