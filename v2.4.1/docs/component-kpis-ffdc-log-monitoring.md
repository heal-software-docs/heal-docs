---
title: "Viewing FFDC Log Monitoring KPIs"
description: "The FFDC Log Monitoring KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.226Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7fd787f5-4f70-4b1d-bc32-bfde5646f7cc"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map WebSphere instances to the WebSphere component in the Control Center to see FFDC Log Monitoring KPIs. HEAL builds these KPIs by reading the FFDC log file you set in the `Source_File` attribute of the WebSphere component instance, so the values reflect the errors the application server wrote to that log during the selected time range.

**Invalid Request Error Count** is the number of invalid requests the application received. **Oracle Error Count** is the number of Oracle database errors recorded in the log. **Out of Memory Error Count** is the number of out-of-memory errors raised by the JVM. All three are counts for the selected instance and time range, so a flat line at zero means no matching entries were logged in that window.

**Related.** To set up FFDC Log Monitoring monitoring, see [Supporting FFDC Log Monitoring](supporting-ffdc-log-monitoring.md).
