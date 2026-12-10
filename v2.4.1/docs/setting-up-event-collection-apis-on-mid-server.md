---
title: "Setting Up Event Collection APIs On MID Server"
description: "Enable the Web Server extension and Event Collector context on the MID server."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.501Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "daf4bc47-b759-4fb4-b45e-07eb9066cac4"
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
