---
title: "KPI Persistence & Suppression"
description: "Configure persistence and suppression for instance-level KPIs to control event noise."
reading_time: 1
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:07:58.504Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "98eb8bc3-1406-4231-909b-da76f5972e05"
---

## Persistence and Suppression at Instance KPI Level {#persistence-and-suppression-at-instance-kpi-level}

You can set different persistence and suppression on group and non-group KPIs for different instances of a service.

You can set persistence and suppression for individual attributes of a group KPI. If you need to set same persistence and suppression for all the attributes of a group KPI, then select ALL and set the values. Application applies the same to all the attributes. Application checks for instance level KPI persistence and suppression for a particular KPI attribute. If they are unavailable, then service level KPI persistence and suppression are used. Application gives priority to instance level KPI persistence and suppression.

If you delete instance level KPI thresholds for a particular KPI, then HEAL does not raise events for that instance KPI configuration. For other KPIs which you mapped to the same instance, if you do not configure threshold and persistence, suppression then application uses service level KPI configurations.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p262-01.png" alt="Edit Metric Details screen at the instance KPI level showing metric list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p263-01.png" alt="Edit Metric Details screen with Set Threshold dialog open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p263-02.png" alt="Edit Metric Details screen with Set Threshold dialog open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p264-01.png" alt="Edit Metric Details screen with Persistence/Suppression details updated success message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p264-02.png" alt="Edit Metric Details list with metric selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p265-01.png" alt="Set Threshold - Available Size Host (MB) dialog with Attribute Value, Persistence, and Suppression columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p265-02.png" alt="Set Threshold dialog with Attribute Value, Persistence, and Suppression columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p266-01-r1.png" alt="Edit Metric Details screen showing Persistence/Suppression details updated successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
