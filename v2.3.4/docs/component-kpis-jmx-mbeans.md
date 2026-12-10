---
title: "Viewing JMX MBean KPIs"
description: "The JMX MBean KPIs shown in Service Details."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:00:41.710Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7e5af64b-73c2-40fa-be97-62026afa4c0a"
---

HEAL monitors the MBeans and attributes that the Java platform exposes out of the box, so you get JVM-level KPIs without extra instrumentation.

Two are worth calling out. **Garbage Collector – Collection Time** reports the total time spent on garbage collection, in milliseconds. **Garbage Collector – Collection Count** reports the number of garbage collection events since the JVM started.
