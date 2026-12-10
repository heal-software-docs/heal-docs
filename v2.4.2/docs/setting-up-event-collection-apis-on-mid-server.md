---
title: "Setting Up Event Collection APIs on MID Server"
description: "Enable the Web Server extension and Event Collector on MID Server."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.814Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "93cbbddc-3a77-4dc4-b6ab-a1541ba63a88"
---

Follow these steps to set up the event collection APIs on the MID Server:

1.  Enable or add a MID Web Server extension. For the procedure, see the ServiceNow documentation:
    
    [https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event-management/task/configure-midwebserver-extension.html](https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event-management/task/configure-midwebserver-extension.html)
    
2.  Add `EventManagement` under the **Supported Applications** tab of the MID Server.
3.  Configure the MID Web Service Event Collector Context. For the procedure, see the ServiceNow documentation:
    
    [https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event-management/task/configure-em-context-extension.html](https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event-management/task/configure-em-context-extension.html)
    
4.  After you complete all the steps above, whitelist the entities in the following order:
    1.  Applications
    2.  Services
    3.  KPIs
