---
title: "Setting Up Event Collection APIs On MID Server"
description: "Enable the Web Server extension and Event Collector context on the MID server."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.893Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "04c80647-faef-4948-b522-0df0ff6a2fa2"
---

Follow the below steps to set up event collection APIs on the MID server:

1.  Refer following link to enable or add a MID Web Server extension.
    
    https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event- management/task/configure-midwebserver- extension.html
    
2.  Add “**EventManagement**” under the Supported Applications tab for the MID Server.
3.  Refer following link to configure the MID Web Service Event Collector Context.
    
    https://docs.servicenow.com/bundle/rome-it-operations-management/page/product/event- management/task/configure-em-context- extension.html
    
    Once you execute all the above steps, whitelist entities in the following order:
    
4.  Applications
5.  Services
6.  KPIs
