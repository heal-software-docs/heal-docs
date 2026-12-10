---
title: "Viewing WebSphere KPIs"
description: "The WebSphere KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.123Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7cefcca2-0ac1-4f19-8ff9-a3a7c5e0fdf5"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map WebSphere instances to the WebSphere component in the Control Center to see WebSphere KPIs. The **Memory** KPIs track JVM memory consumption in megabytes: **JVM Heap Size** is the heap configured for the JVM, **JVM Used Memory** and **Heap Memory Usage** report how much of that heap the application is actually holding, and **NonHeap Memory Usage** covers memory allocated outside the heap. Compare **JVM Used Memory** with **JVM Heap Size** to see how much of the heap is in use.

The **CPU** KPIs report processor consumption as a percentage. **JVM CPU Usage** is the share of CPU the JVM consumed since the last collection, and **Process CPU Load** is the load of the operating system process running the server. The **Was Error Log** KPIs count errors and exceptions read out of the WebSphere logs, including **Java Null Pointer Exception**, **Java Out Of Memory Error**, **Java Not Serializable Exception**, **Java SQL Exception**, **Network Error**, and **Session Db Error**. The remaining categories cover the rest of the application server — **Threads**, **Connection Pool**, **DataSource**, **Sessions**, **Servlets**, **EJB**, **Transaction**, **GC Count**, **GC-Stats**, and **Availability**. Log-derived categories depend on the log monitoring rules configured for the instance, so the exact list varies by deployment.

**Related.** For the full list of WebSphere KPIs and their descriptions, see [IBM WebSphere KPIs](supported-technologies-websphere.md). To set up WebSphere monitoring, see [Supporting WebSphere Component](supporting-websphere-component.md) and [IBM WebSphere (supported technology)](supported-technologies-websphere.md).
