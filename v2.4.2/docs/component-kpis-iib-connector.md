---
title: "Viewing IIB Connector KPIs"
description: "The IIB Connector KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.823Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5e0bfc9e-4905-4dc8-bea4-009b3a8cfe9c"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map IIB component instances to the IIB component in the Control Center to see IIB Connector KPIs. The Connector KPIs describe how each message flow behaves: how often it runs, how much CPU and elapsed time it consumes, and how much message data it processes. Most of them are reported per message flow, so you can compare one flow against another on the same instance.

Volume is covered by **Count Of Invocations**, **Total Input Messages**, **Total Size Of Input Messages**, **Maximum Size Of Input Messages**, and **Minimum Size Of Input Messages**. Processing cost is covered by **Total CPU Time**, **Maximum CPU Time**, **Minimum CPU Time**, **Total Elapsed Time**, **Maximum Elapsed Time**, and **Minimum Elapsed Time**, while **CPU Time Waiting For Input Message** and **Elapsed Time Waiting For Input Message** separate the time a flow spends waiting for work from the time it spends doing it. **Number Of Threads In Pool** and **Times Maximum Number Of Threads Reached** show whether a flow is thread constrained, and **Total Number Of MQ Errors**, **Total Number Of Messages With Errors**, **Total Number Of Errors Processing Messages**, **Total Number Of Commits**, and **Total Number Of Backouts** show whether messages are completing or failing.

**Related.** For the full list of IIB Connector KPIs and their descriptions, see [IBM Integration Bus (IIB) KPIs](supported-technologies-iib.md). To set up IIB Connector monitoring, see [Supporting IIB Connector](supporting-iib-connector.md) and [IBM Integration Bus (IIB) (supported technology)](supported-technologies-iib.md).
