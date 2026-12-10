---
title: "Metrics Overview & Navigation"
description: "Explains standard, custom, and computed metric types and how to reach the Manage Metrics screen."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.847Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d4bcfb0c-5062-4635-9f8c-4adbc7b50d47"
---

**Classic Control Center**

### Introduction {#introduction}

HEAL collects several metrics. Out of Box (OOB) KPIs are part of the HEAL installation. You can add custom group and non-group KPIs using APIs. All the behavior and availability KPIs that HEAL monitors are base or individual metrics. HEAL generates events and sends alerts on breach of these base metrics. You can combine multiple base metrics to define more specific event conditions, applying conditional or logical operators on multiple KPIs to generate events. With computed metrics, you can define more specific conditions by combining existing base metrics. For example, you choose any two base metrics A and B and apply a condition such as A&amp;B. All base metrics are available for the computed metrics calculation, and each must have a valid numeric value. You can combine a maximum of 10 base metrics to create a computed metric, and you can use one base metric to create multiple computed metrics. You cannot use a computed metric to calculate another computed metric.

This article covers the **Standard**, **Custom**, and **Computed** metric tabs and the tasks you perform on each.

### Navigation {#navigation}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p136-01.png" alt="HEAL Setup Topology screen showing Metrics and other options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Click on the **Setup** tab.

**2.** Select the **Topology** button.

**3.** Click **Metrics**. The **Metrics** screen is displayed.
