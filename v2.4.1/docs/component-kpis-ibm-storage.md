---
title: "Viewing IBM Storage KPIs"
description: "The IBM Storage KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.881Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0cb7d9bc-b35a-442d-9360-b5250f377555"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map SAN\_NAS instances to the IBM Storage component in the Control Center to see IBM Storage KPIs. The **Storage** category reports capacity for each disk group: **Total Capacity Of Disk Group** is the space the array presents, **Used Capacity Of Disk Group** is the space already consumed, and **Free Capacity Of Disk Group** is the space still available, all in terabytes. **Used Percentage Of Disk Group** reports the same consumption as a percentage, which lets you set one threshold that applies to disk groups of any size.

These KPIs are reported for each disk group on the instance and are also aggregated across the disk groups behind it, so a disk group that is filling up stays visible even when the array still has free space overall. The component’s availability KPIs are covered separately in [Viewing Availability KPIs](viewing-availability-kpi.md).

![IBM Storage disk group capacity KPIs aggregated at cluster level](https://docs.healsoftware.ai/v2.4.1/assets/media/id_6f054df2cc_229fe724a9a6.png)

![IBM Storage disk group capacity KPIs for a single instance](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3302ef74b5_72576e9da794.png)

**Related.** For the full list of IBM Storage KPIs and their descriptions, see [IBM Storage KPIs](supported-technologies-ibm-storage.md). To set up IBM Storage monitoring, see [Supporting IBM Storage Component](supporting-ibm-storage-component.md) and [IBM Storage (supported technology)](supported-technologies-ibm-storage.md).
