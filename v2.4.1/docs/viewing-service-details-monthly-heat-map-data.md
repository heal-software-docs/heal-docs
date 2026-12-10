---
title: "Heat Maps & Maintenance"
description: "Read service heat maps, filter to instances, and interpret maintenance markers."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.888Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d69bba66-3fab-4f78-bf30-9da6411499fc"
---

**Classic HEAL UI**

## Monthly heat map data {#monthly-heat-map-data}

If you select **Last 1 month** in the duration box, HEAL does not render heat map data for that range. You will see a message instead.

![Monthly data not available message](https://docs.healsoftware.ai/v2.4.1/assets/media/id_75be2dd49d_74f1a7088fc0.png)

## Search for instances {#search-for-instances}

When a service has many instances, use the search box to filter to one or more. After you pick instances, the heat map narrows to those.

![Instance search results](https://docs.healsoftware.ai/v2.4.1/assets/media/id_327befae01_4d9fcc8c502f.png)

## Maintenance activity {#maintenance-activity}

During maintenance, data collection can continue while threshold evaluation is suspended for the KPIs covered by the window. A KPI excluded from maintenance continues its normal evaluation. Maintenance therefore does not prove that every metric is healthy or that no signal can remain active. Heat map blocks are green when data is available and no events occur, and light gray when no data is collected. When you pick a time range that falls inside a maintenance window, the Summary section shows the `UM` icon.

The screen lists host and component instances under **Cluster Level**. Component instances may belong to different hosts, or several may share the same host. Maintenance markers indicate what is affected:

-   **UM-C.** A specific component instance is under maintenance.
-   **UM-H.** A specific host instance is under maintenance.
-   **UM-C,H.** The host and every component instance running on it are under maintenance.

![Service maintenance details](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a1e70811f0_1e4d62b51fc1.png)

A service can have multiple maintenance windows. The **Maintenance Activity** tab groups both scheduled and ad hoc windows as:

-   **Ongoing.** The current active window.
-   **Non-Recurring.** One-time maintenance dates.
-   **Recurring.** Daily, weekly, or monthly patterns.
-   **Completed.** Past windows that have already finished.

![Scheduled and ad hoc maintenance windows](https://docs.healsoftware.ai/v2.4.1/assets/media/id_08a796280f_98d6d4a7ecb1.png)

**Multi-service signals.** A covered KPI's open anomaly can close when its maintenance closing condition completes, with the reason **Maintenance window**. An excluded KPI continues its normal evaluation. Read the signal's remaining anomalies: the signal can stay open while related anomalies are active and can close when all of them have closed. Maintenance membership of every service is not the closure test. After the window, persistence counting begins again from the first new violation.

**Reading the KPIs behind a block.** Clicking a heat map block opens the Instance Detail screen, where the KPIs for that category are plotted for the cluster or the single instance you picked. See [KPI Data at Cluster and Instance Level](viewing-kpi-data-cluster-instance.md).
