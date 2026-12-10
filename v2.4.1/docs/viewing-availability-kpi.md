---
title: "Viewing Availability KPIs"
description: "Read instance and port availability KPIs and their up/down values."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:10:47.622Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "216ce2b6-fa01-4947-8faa-339c0f96af7c"
---

**Classic HEAL UI**

Availability KPIs show whether instances and ports are up or down. They apply at the instance level only and group together under one category called **Availability** at the top of every instance screen. A value of **1** means available; **0** is an availability violation. An enabled metric uses one selected severity and its applicable Persistence and Suppression counts before recording events. The status-bar colors below show availability and event state, not the Low, Warning and Critical severity palette.

![Availability KPI screen](https://docs.healsoftware.ai/v2.4.1/assets/media/id_f97a873f72_dc2d28258613-r1.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Group KPI.** A KPI that contains other KPIs.

**2\. KPI under a group.** One of the KPIs grouped under the parent.

**3\. Status bar.** Pick **Events** to show only KPIs that have events. The bar uses three blocks:

-   **Red.** A KPI that is unavailable and meets the persistence or suppression rules. The block sits on top of a pink block.
-   **Pink.** The KPI is unavailable for that time range.
-   **Green.** The KPI is available for that time range.

**Pink and red are blocks, not shading.** Heat-map screens use shading to reflect event counts. Availability bars do not. The colors here mean exactly what is described above.

## Hover details {#hover-details}

Hover a green block to see the time interval the KPI was available.

![Green block hover](https://docs.healsoftware.ai/v2.4.1/assets/media/id_adbea0af7f_45e281dfdfc9-r1.png)

Hover a pink or red block to see the unavailability interval, the unavailability count, and the events count for that interval.

![Pink or red block hover](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2dfa9e7754_8cfb0039e3b9-r1.png)

## Computed availability metrics {#computed-availability-metrics}

If you create an Availability Computed metric in the Control Center (for example, Server Availability), it shows alongside the regular availability KPIs.

![Computed availability metric](https://docs.healsoftware.ai/v2.4.1/assets/media/id_8da475b625_4166f71ae576-r1.png)

Click the information icon to see the computed metric expression.

![Computed metric expression](https://docs.healsoftware.ai/v2.4.1/assets/media/id_1bbf3a100b_932453eb4f2e-r1.png)

![Availability KPIs with the Events view selected](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2acca688db_3ea45e77a2ca-r1.png)

## Search for KPIs {#search-for-kpis}

Click the **Search for metrics** box, then pick the metrics you want.

![Search for metrics](https://docs.healsoftware.ai/v2.4.1/assets/media/id_03f4446627_be37aee3a655-r1.png)

![Pick metrics](https://docs.healsoftware.ai/v2.4.1/assets/media/id_7fadb0f595_cbd6754983f1-r1.png)

Data for the selected metrics appears.

![Selected metric data](https://docs.healsoftware.ai/v2.4.1/assets/media/id_13c4999673_d3a36ace31dc-r1.png)

## HEAL Host Availability {#heal-host-availability}

This KPI publishes one value per component instance and lets you tell whether a host is up or down. An unavailable reading can produce an event after the selected severity's count requirement is met. Notification delivery also depends on the configured signal subscriptions and delivery settings.

**Requirement.** Available only when the Supervisor Agent is installed and running on the target server. Not currently available for remote monitoring.

Required agent and collector versions vary by deployed HEAL release. Confirm support in Agents Overview and [Supervisor](agents-connectors-supervisor.md).

![HEAL Host Availability](https://docs.healsoftware.ai/v2.4.1/assets/media/id_fa780be9e6_d896b804e594-r1.png)

**1\. Green block.** The host is available for that time range.

**2\. Pink block.** The host is unavailable for that time range.

**3\. Red block.** The host is unavailable and meets the persistence or suppression rules. Sits on top of the pink block.

## URL Availability {#url-availability}

This KPI publishes the availability of specified URLs. An unreachable reading can produce an event after the enabled availability rule's count requirement is met. Confirm notification subscriptions and delivery separately.

-   **Gray block.** The metric was not collected for that time range.
-   **Green block.** The URL is reachable.
-   **Pink block.** The URL is unreachable.
-   **Red block.** The URL is unreachable and meets the persistence or suppression rules.

![URL Availability](https://docs.healsoftware.ai/v2.4.1/assets/media/id_abd03bdfd9_1ce3340bac19-r1.png)

## Sample components with availability KPIs {#sample-components-with-availability-kpis}

### IIB {#iib}

Map IIB component instances to IIB components in the Control Center to see IIB availability KPIs. **Integration Node Status** shows whether the IIB node is active. **Integration Server Status** shows whether the server is up.

![IIB availability KPIs](https://docs.healsoftware.ai/v2.4.1/assets/media/id_22536ffa04_473874449da3.png)

![IIB availability KPIs](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2bf9113a73_56719d7a5da2.png)

![IIB availability KPIs](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3ebae7858c_1b179868d5b9.png)

### IBM Storage {#ibm-storage}

Map IBM Storage (SAN/NAS) instances to the IBM Storage component in the Control Center to see IBM Storage availability KPIs. The Disk Group, Drive Avail Group (Mdisk), and Host Avail Group KPIs cover those components.

![IBM Storage availability KPIs](https://docs.healsoftware.ai/v2.4.1/assets/media/id_c89082c00b_8bde798b9c2d-r1.png)

![IBM Storage availability KPIs](https://docs.healsoftware.ai/v2.4.1/assets/media/id_7cad4a9ec7_1a638897080d-r1.png)

Next

-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
-   [Viewing Request Dashboard](request-dashboard/index.md) — workload request details.
-   [HEAL Health KPIs](heal-health-kpis.md) — monitor the HEAL platform itself.
