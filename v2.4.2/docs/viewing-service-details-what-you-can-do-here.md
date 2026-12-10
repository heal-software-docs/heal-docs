---
title: "Service Details Overview"
description: "Read a service's health, instances, KPIs, and events from the Service Details view."
reading_time: 4
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.035Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9462df39-34de-40c9-ba6d-7633eb9743bc"
---

**Classic HEAL UI**

## What you can do here {#what-you-can-do-here}

-   Read the health of one service at a glance.
-   See every instance running behind the service.
-   Track workload and behavior KPIs at cluster and instance level.
-   Spot performance issues and drill into the events behind them.
-   Follow maintenance activity for the service.

## Open Service Details {#open-service-details}

In the [Application Summary](application-summary.md) Service Dependency Map, click any service.

**Access note.** You can only open services that belong to applications assigned to your account.

![Service Details screen](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f4e4d90be1_6fb0975e45a1-r1.png)

## What's on the screen {#what-s-on-the-screen}

**1\. Service selection.** Switch between services. The service you opened is selected by default.

**2\. Summary tab.** Quick view of service health and performance.

**3\. Maintenance Activity tab.** Track maintenance progress and any issues raised during it. See *Maintenance activity* below.

**4\. Data overview.** A description of what is shown.

**5\. Legends.** Color-coded key for the data on the dashboard. See *Legends* below.

**6\. View NA category.** Show or hide categories that are Not Available. Off by default for readability.

**7\. Help.** Open the in-screen help for the dashboard.

**8\. Instances.** Listed alphabetically. If a service uses host instances only, only those appear in the heat map, with cluster-level data on top. Scroll across to see all instances when there are more than fit on screen, and hover a component instance to see the host it runs on.

**9\. Metric categories.** Listed alphabetically. Workload and behavior KPIs at VM/host level and component level.

**10\. Block.** Each block is one category for one instance or cluster, so you can see how categories spread across instances.

**11\. Hover event display.** Hover any block to see the event count for that KPI category at that instance or cluster level.

**Last login.** Every screen shows the date and time of your last login in the top-right corner.

## Events, KPIs, and operating ranges {#events-kpis-and-operating-ranges}

For configured thresholds, a KPI value that breaches an enabled threshold level is a **violation**. It becomes a recorded event only when the applicable Persistence or Suppression condition is met. The first eligible event opens an anomaly if none is already open for that evaluation; later events can update the same anomaly. Read heat-map counts separately from chart readings and signal anomaly counts. HEAL groups KPIs into two types:

-   **Workload KPIs.** The volume of load an instance is serving (requests and responses), plus request status and response time.
-   **Behavior KPIs.** How the monitored instances behave, split into **performance metrics** (numeric data from component and host instances) and **availability metrics** (up-or-down state of instances and ports, binary 0 or 1).

Numeric KPI pods can offer an **SOR / NOR** selector. Availability metrics use binary readings and one selected severity rather than numeric bands:

|   | Normal Operating Range (NOR) | Static Operating Range (SOR) |
| --- | --- | --- |
| How it is set | Learned by the Machine Learning Engine (MLE) from historical behavior and kept current automatically. | Up to three administrator-configured severity rules: Low, Warning and Critical, each with its own operator and value. |
| Nature | Dynamic; adapts as the service's normal behavior changes. | Fixed until an admin changes it. |
| On this screen | Select NOR, where available, to inspect the learned-range view. Read the selected label and the metric details; the v2.4.1 KPI charts shown in this guide do not draw threshold bands. | Select SOR to inspect configured-threshold evaluation. Event timing uses the applicable per-severity Persistence and Suppression settings, which can be configured at application, service or instance/KPI scope. |

**Learn more.** For threshold matching and event timing, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md). For learned-range detection, see [How Detection Works](aiops-how-detection-works.md) and [Anomaly Detection](anomaly-detection-ad.md).

## The overview heat map {#the-overview-heat-map}

![Overview heat map](https://docs.healsoftware.ai/v2.4.2/assets/media/id_0fc17cd3f7_42e947b452ad-r1.png)

-   Instances and KPI categories are listed alphabetically; instances with events come before those without, and events are sorted highest to lowest.
-   If the service has host instances only, the heat map shows those with cluster on top, and displays "No component instance is mapped to this service".
-   Each block is one category for one instance or cluster. Hover a block for the event count; gray blocks mean the category is not applicable at that level.
-   The default time window is the last 1 hour. Active problems appear as a comma-separated list.

**Service with no events:**

![Service Details with no events](https://docs.healsoftware.ai/v2.4.2/assets/media/id_8c9f595050_1bdba23c4433-r1.png)

**Hover a block with events, at cluster level and at instance level:**

![Hover at cluster level](https://docs.healsoftware.ai/v2.4.2/assets/media/id_59cabc46dc_f5a464abf636-r1.png)

![Hover at instance level](https://docs.healsoftware.ai/v2.4.2/assets/media/id_fa642f2a3f_b37d366ea423-r1.png)

**Hover a component instance to see the host it runs on:**

![Component instance hover showing host](https://docs.healsoftware.ai/v2.4.2/assets/media/id_9e974da519_86513653e2d5-r1.png)

**No data for the selected time range:**

![No data message](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f0b05afb22_48d2a51e7a1b-r1.png)

**Scroll across when there are more instances than fit on screen:**

![Scrolling across instances](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f07e69a1c1_161a7d3c5d89.png)

## Show or hide NA categories {#show-or-hide-na-categories}

NA (Not Available) categories are hidden by default for readability. Switch the slider to ON to show every category at both cluster and instance level, even when its KPIs are NA.

![NA categories hidden](https://docs.healsoftware.ai/v2.4.2/assets/media/id_2b09086241_94b85560a4f7-r1.png)

![NA categories shown](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e86bf3588d_80d68e377343-r1.png)
