---
title: "Viewing FFDC Log Monitoring KPIs"
description: "The FFDC Log Monitoring KPIs shown in Service Details."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T12:38:15.403Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8c97b37f-448b-474c-b4fe-066607b38607"
---

Map WebSphere instances to the WebSphere component in the Control Center to see FFDC Log Monitoring KPIs. HEAL builds these KPIs by reading the FFDC log file you set in the `Source_File` attribute of the WebSphere component instance, so the values reflect the errors the application server wrote to that log during the selected time range.

**Invalid Request Error Count** is the number of invalid requests the application received. **Oracle Error Count** is the number of Oracle database errors recorded in the log. **Out of Memory Error Count** is the number of out-of-memory errors raised by the JVM. All three are counts for the selected instance and time range, so a flat line at zero means no matching entries were logged in that window.

**Related.** To set up FFDC Log Monitoring monitoring, see [Supporting FFDC Log Monitoring](supporting-ffdc-log-monitoring.md).
