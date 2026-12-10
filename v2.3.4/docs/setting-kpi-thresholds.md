---
title: "Setting KPI Thresholds"
description: "Set warning and critical threshold values for KPIs at the instance level."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:06.755Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5f9c8081-f2cb-42b8-8130-75e960c054a6"
---

## Threshold at Instance KPI Level {#threshold-at-instance-kpi-level}

You can set different thresholds on group and non-group KPIs for different instances of a service. You can delete thresholds on group and non-group KPIs selectively.

You can set thresholds for individual attributes of a group KPI. If you need to set same threshold for all the attributes of a group KPI, then select ALL and set the threshold. Application applies the same to all the attributes. Application checks for instance level KPI thresholds for a particular KPI attribute. If they are unavailable, then service level KPI thresholds are used. Application gives priority to instance level KPI thresholds. You can set threshold severity at the instance level for KPIs.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p248-01.png" alt="HEAL Services page showing groups and a list of service instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p248-02.png" alt="HEAL Services instances list with details such as type, vulnerabilities, criticality and created by" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p249-01.png" alt="Manage Service Instances screen listing two component instances with no instance selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p249-02.png" alt="Manage Service Instances screen with one component instance selected using the checkbox" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p250-01.png" alt="Manage Service Instances with Bulk Actions menu open showing Edit Component (Metric Details, Group Values) and Edit Host (Metric Details, Group Values) options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p250-02.png" alt="Edit Metric Details screen for the host instance listing KPIs with Metric Group, Attributes Discovered, Mapped to Instance, Producer and Collection Interval columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p251-01.png" alt="Edit Metric Details screen for the instance showing the KPI list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p251-02.png" alt="Edit Metric Details with the Actions menu opened for a KPI showing the Set Threshold option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p252-01.png" alt="Set Threshold - Close Wait dialog in its initial state showing the message that thresholds are not defined for attributes, with the Add Attribute button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p252-02.png" alt="Set Threshold - Close Wait dialog with Add Attribute row showing Attribute Value, Generate Events, Mark as Severe, Operation and Value fields with Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p253-01.png" alt="Set Threshold - Close Wait dialog with Add Attribute and Attribute Value dropdown open showing ZZ and ALL" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p253-02.png" alt="Set Threshold - Close Wait dialog with attribute value ZZ selected and Value 50 Count" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p254-01.png" alt="Edit Metric Details list view with threshold attributes saved successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p254-02.png" alt="Edit Metric Details list view with action menu options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p255-01.png" alt="Set Threshold - Available Size Host (MB) dialog with attribute value /dev, Generate Events and Mark as Severe enabled, value 20000.00 Megabytes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p255-02.png" alt="Set Threshold - Available Size Host (MB) dialog with second attribute row added, Select/Enter Attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p256-01.png" alt="Set Threshold - Available Size Host (MB) dialog with second attribute dropdown open listing attribute values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p256-02.png" alt="Set Threshold dialog showing tooltip Cannot disable events for new attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p257-01.png" alt="Set Threshold dialog showing operation between with Enter MIN or MAX value validation 340.00 to 670" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p257-02.png" alt="Set Threshold dialog with range operation configured 340.00 to 670.00 Megabytes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p258-01.png" alt="Edit Metric Details list view with threshold attributes updated successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p258-02.png" alt="Set Threshold - Available Size Host (MB) dialog with Add Attribute search box showing partial search" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can search for the attributes by partial or full name of the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p259-01.png" alt="Set Threshold - Available Size Host (MB) dialog with attribute search results" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p259-02.png" alt="Set Threshold - CPU Busy dialog with Generate Events and Mark as Severe enabled, operation and value 50.00 Percentage, over Edit Metric Details list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p260-01.png" alt="Edit Metric Details list with success message: thresholds updated successfully" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p260-02.png" alt="Edit Metric Details list with Set Persistence/Suppression option in Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p261-01.png" alt="Edit Metric Details screen with Confirm dialog: Are you sure you want to delete threshold details?" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p261-02.png" alt="Edit Metric Details list with success message: Metric threshold details deleted successfully" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
