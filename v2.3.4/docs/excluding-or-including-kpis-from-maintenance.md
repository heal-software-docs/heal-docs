---
title: "Excluding Or Including KPIs from Maintenance"
description: "Exclude KPIs from maintenance so they keep generating events and signals."
reading_time: 1
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:34.275Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "106df965-4661-4c0d-95fc-fee3c1e6fbb2"
---

### Introduction {#introduction}

You can include or exclude KPIs in or from maintenance. You can perform this activity across multiple instances and KPIs. When you exclude a KPI from maintenance, then even if the instance or the service to which the KPI is mapped to is in maintenance, HEAL sends the data to MLE and Signals for that KPI. HEAL generates events and signals for this KPI.

### Navigation {#navigation}

**1.** Click on the **Setup** tab and select **Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p322-01-r1.png" alt="Setup Monitoring screen showing Manage with 9 Applications and 39 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Services**.

Application displays **Setup Services** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p323-01-r1.png" alt="Setup Services screen listing services with applications, types and counts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select a service. Application displays **Manage Service - &lt;service name&gt;** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p323-02-r1.png" alt="Manage Service screen showing instances and configuration options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p324-01-r1.png" alt="Manage Service screen with Actions menu open for an instance showing Edit Component and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Actions** for an instance.

Click **Metric Details** in **Edit Component** or **Edit Host** section.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p324-02-r1.png" alt="Edit Metric Details screen listing metric names, metric groups, producers and collection intervals" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Excluding From Maintenance {#excluding-from-maintenance}

**1.** Click **Actions** for a KPI.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p325-01-r1.png" alt="Edit Metric Details screen with Actions menu showing Exclude from Maintenance option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Click **Exclude from Maintenance** to remove a KPI from maintenance.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p325-02-r1.png" alt="Edit Metric Details screen with confirmation message after excluding KPI from maintenance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Including In Maintenance {#including-in-maintenance}

**1.** Click **Actions** for a KPI.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p326-01-r1.png" alt="Edit Metric Details screen with Actions menu showing Include in Maintenance option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Include in Maintenance** to include a KPI in maintenance.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p326-02-r1.png" alt="Edit Metric Details screen with confirmation message after including KPI in maintenance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Bulk Include or Exclude {#bulk-include-or-exclude}

Currently it is unavailable.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p327-01-r1.png" alt="Edit Metric Details screen listing KPIs with metric groups and producers, with two KPIs selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p327-02-r1.png" alt="Edit Metric Details screen with a selected KPI row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
