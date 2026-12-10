---
title: "Excluding or Including KPIs from Maintenance"
description: "Exclude KPIs from maintenance so they keep generating events and signals."
reading_time: 2
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.231Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "c9574a43-6ff1-407d-908e-55644587acd2"
---

**Classic Control Center**

### Introduction {#introduction}

You can include or exclude KPIs in or from maintenance. You can perform this activity across multiple instances and KPIs.

A KPI that is included in maintenance — the default — is not evaluated while the instance or the service it is mapped to is in a maintenance window. Its readings are not compared with its threshold levels, so violations are ignored: no level's persistence count advances and no anomaly opens, however far the KPI moves.

When you exclude a KPI from maintenance, HEAL keeps evaluating that KPI even while its instance or service is in maintenance. Its violations are counted, its persistence and suppression run as usual, and its anomalies open, update and close on the ordinary rules. Exclude the KPIs that must keep alerting through the window — typically those belonging to components the planned work does not touch.

**Note:** If an anomaly is already open on an included KPI when a maintenance window starts, its violations stop being counted, so the closing window counts down as though the readings had returned to normal and the anomaly closes with the maintenance window recorded as the reason — whether or not the underlying condition is resolved. An anomaly open on an excluded KPI is not closed by the window. For what happens to violation counting when the window ends, see [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md); for the lifecycle itself, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

### Navigation {#navigation}

**1.** Click on the **Setup** tab and select **Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p322-01-r1.png" alt="Setup Monitoring screen showing Manage with 9 Applications and 39 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Services**.

Application displays **Setup Services** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p323-01-r1.png" alt="Setup Services screen listing services with applications, types and counts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select a service. Application displays **Manage Service - &lt;service name&gt;** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p323-02-r1.png" alt="Manage Service screen showing instances and configuration options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p324-01-r1.png" alt="Manage Service screen with Actions menu open for an instance showing Edit Component and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Actions** for an instance.

Click **Metric Details** in **Edit Component** or **Edit Host** section.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p324-02-r1.png" alt="Edit Metric Details screen listing metric names, metric groups, producers and collection intervals" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Excluding From Maintenance {#excluding-from-maintenance}

**1.** Click **Actions** for a KPI.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p325-01-r1.png" alt="Edit Metric Details screen with Actions menu showing Exclude from Maintenance option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Exclude from Maintenance** to remove a KPI from maintenance.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p325-02-r1.png" alt="Edit Metric Details screen with confirmation message after excluding KPI from maintenance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Including In Maintenance {#including-in-maintenance}

**1.** Click **Actions** for a KPI.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p326-01-r1.png" alt="Edit Metric Details screen with Actions menu showing Include in Maintenance option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Include in Maintenance** to include a KPI in maintenance.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p326-02-r1.png" alt="Edit Metric Details screen with confirmation message after including KPI in maintenance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Bulk Include or Exclude {#bulk-include-or-exclude}

Currently it is unavailable.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p327-01-r1.png" alt="Edit Metric Details screen listing KPIs with metric groups and producers, with two KPIs selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p327-02-r1.png" alt="Edit Metric Details screen with a selected KPI row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
