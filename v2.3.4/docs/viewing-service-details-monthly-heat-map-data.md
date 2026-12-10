---
title: "Heat Maps & Maintenance"
description: "Read service heat maps, filter to instances, and interpret maintenance markers."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:34.681Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6860eed2-eac4-408d-8d26-94909f96d886"
---

## Monthly heat map data {#monthly-heat-map-data}

If you select **Last 1 month** in the duration box, HEAL does not render heat map data for that range. You will see a message instead.

![Monthly data not available message](https://docs.healsoftware.ai/v2.3.4/assets/media/id_75be2dd49d_74f1a7088fc0.png)

## Search for instances {#search-for-instances}

When a service has many instances, use the search box to filter to one or more. After you pick instances, the heat map narrows to those.

![Instance search results](https://docs.healsoftware.ai/v2.3.4/assets/media/id_327befae01_4d9fcc8c502f.png)

## Maintenance activity {#maintenance-activity}

When a service is under maintenance, HEAL still collects and stores data but does not run SOR or NOR checks or generate signals. Heat map blocks are green when data is available and no events occur, and light gray when no data is collected. When you pick a time range that falls inside a maintenance window, the Summary section shows the `UM` icon.

The screen lists host and component instances under **Cluster Level**. Component instances may belong to different hosts, or several may share the same host. Maintenance markers indicate what is affected:

-   **UM-C.** A specific component instance is under maintenance.
-   **UM-H.** A specific host instance is under maintenance.
-   **UM-C,H.** The host and every component instance running on it are under maintenance.

![Service maintenance details](https://docs.healsoftware.ai/v2.3.4/assets/media/id_a1e70811f0_1e4d62b51fc1.png)

A service can have multiple maintenance windows. The **Maintenance Activity** tab groups both scheduled and ad hoc windows as:

-   **Ongoing.** The current active window.
-   **Non-Recurring.** One-time maintenance dates.
-   **Recurring.** Daily, weekly, or monthly patterns.
-   **Completed.** Past windows that have already finished.

![Scheduled and ad hoc maintenance windows](https://docs.healsoftware.ai/v2.3.4/assets/media/id_08a796280f_98d6d4a7ecb1.png)

**Multi-service signals.** If a signal is open just before a maintenance window starts, it closes only when every service in the signal is under maintenance. If only one service in a multi-service signal is under maintenance, the signal stays open.

## KPI data at cluster or instance level {#kpi-data-at-cluster-or-instance-level}

Click any KPI category in the overview heat map to see the metrics for that category. The dropdown next to the service name lists every instance, so you can switch between them.

![KPI data for a category](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6224b49660_dd3603486c31.png)

**1\. Events vs All.** If a category has events, **Events** is selected by default. With no events, **All** is selected. KPIs with events are listed first.

**2\. Behavior metrics by category.** A red circle next to a category name means it has at least one event. An amber circle on Config Watch means there are configuration changes.

**3\. Category search.** Find categories by name. KPIs that do not belong to any category land under **Others**.

**4\. KPI value tooltip.** Hover any dot to see the time, the KPI value, the NOR (set by the MLE), and the SOR (set by the admin in Control Center).

**5\. Event dots.** Red dots are events. Hover for specifics.

**6 and 7. Pods with and without data.** Total pods in the category that have data, and those that do not.

**8\. KPI search.** Find KPIs by name within the category.

**9\. NOR and SOR bands.** Shown as gray bands. For Last 30 minutes and Last 1 hour you see minute-level data. Beyond an hour, data is rolled up (15-minute roll-up at Last 4 hours, 1-hour roll-up at Last 24 hours) and the bands are hidden even though events still appear. When both NOR and SOR are available, NOR is selected by default and you can switch with the slider; when only one is available, the slider locks to it.

**Click Data Not Available to see pods of metrics that have no data:**

![Data not available view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_df7761ef7b_e679efcd9ee8-r1.png)

**Component KPIs.** When an instance is mapped to a component in the Control Center, HEAL also collects that component’s own KPIs. See [Component KPIs](component-kpis/index.md) for the KPIs each supported component reports.
