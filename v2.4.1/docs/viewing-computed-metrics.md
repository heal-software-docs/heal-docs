---
title: "Viewing Computed Metrics"
description: "View computed metrics and their expressions on the Computed tab."
reading_time: 1
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:39:00.037Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "e7482c0b-2d7d-419a-873b-ecab42beb9b4"
---

**Classic Control Center** · Setup → Topology → Metrics → Computed.

### Viewing a Computed Metric {#viewing-a-computed-metric}

**1.** Refer *Navigation*.

**2.** Click on the **Computed** tab. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p172-02-r1.png" alt="Computed metrics list view with columns Metric Name, Metric Identifier, Type, Components, Metric Type, Metric Group, Metric Category, Status and Actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Hover on the **⋮** icon to select your column preferences. When you create a computed KPI, you can view it as shown. Hover on the information icon to view the expression of the computed KPI.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p173-01-r1.png" alt="Computed metrics list with tooltip on a computed KPI information icon showing Expression CPU . CPU Busy == 1.00 &amp;&amp; DBAvailability . Listen Status == 1" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can expand or collapse an item. Click the **&gt;** icon to expand and click the **v** icon to collapse. If a KPI is mapped to multiple components, expand the item to view all the component names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p173-02-r1.png" alt="Computed metrics list with the Expression tooltip of a Fatal Errors Timedout computed KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p174-02-r1.png" alt="Computed metrics list with a KPI expanded to show mapped components SOLARIS, RHEL and AIX" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p175-01-r1.png" alt="Status column tooltip describing Active, Inactive and partially inactive metric states" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can view availability-based computed metrics as follows. Hover on the information icon to view the expression of the computed metric.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p175-02.png" alt="Computed tab listing availability-based computed metrics RCTEST, RCTEST10 and RCTEST2" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p176-01.png" alt="Monitor Services Availability Based screen listing availability metrics with Generate Events and Mark as Severe toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p176-02.png" alt="Availability Based screen with tooltip showing Expression Established Status = 0 &amp;&amp; Listen Status= 0 || (Ping Status = 1)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Computed metrics are always at the top in the above screen. You can perform various operations on them, such as Mark as Severe, Generate Events, and so on.
