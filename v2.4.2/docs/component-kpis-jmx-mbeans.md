---
title: "Viewing JMX MBean KPIs"
description: "The JMX MBean KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.142Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2f244c81-495a-4c26-9c23-872c0cc5cebd"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

HEAL monitors the MBeans and attributes that the Java platform exposes out of the box, so you get JVM-level KPIs without extra instrumentation.

Two are worth calling out. **Garbage Collector – Collection Time** reports the total time spent on garbage collection, in milliseconds. **Garbage Collector – Collection Count** reports the number of garbage collection events since the JVM started.
