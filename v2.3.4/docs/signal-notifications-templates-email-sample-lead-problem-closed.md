---
title: "Email sample: Lead Problem Closed"
description: "Email sample: Lead Problem Closed in Signal Notifications Templates."
reading_time: 5
updated: "Jul 16, 2026"
updated_iso: "2026-07-16T09:16:48.389Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4fef0bcf-05de-4e64-b897-2fc190a7c0fc"
---

## Email sample: Lead Problem Closed {#email-sample-lead-problem-closed}

Dear User,

Problem is CLOSED on application(s) App-Service-02-DR, OnlineBanking-DR.

For the detailed overview, please select here.

Impacted Entry Point Service: App-Service-02-DR

Suggested Root Cause at App-Service-01-DR

Severity: Severe

Started On: 2020-12-30 22:15:00 (GMT +09:00)

Ended On: 2020-12-30 22:25:20 (GMT +09:00)

Top 1 request events:  
Service: App-Service-02-DR  
Affected request: GET#/txn/server01.aspx|srv=App-Service-02-DR|acc=2  
Affected KPIs: Fail (Default), Slow Percentage (Default), Slow (Default), Response Time (Default), Volume (Default)  
Events: 88  
Latest event: 2020-12-30 22:07:00 (GMT +09:00)

Top 1 instance events:  
Service: App-Service-01-DR  
Affected instance: RHEL\_App\_Host\_01\_Inst\_1-DR  
Affected KPIs: Total Process Count (Default), CPU Util (Severe), CPU Util (Default), Listen Status (Default), Ping Status (Default), Process Running (Default), and others  
Events: 158  
Latest event: 2020-12-30 22:15:00 (GMT +09:00)

Signal summary so far:  
App-Service-01-DR: 27 severe, 131 default events. 4 affected instances.  
App-Service-02-DR: 0 severe, 88 default events. 10 affected requests.

Total 246 event(s) were detected on this Problem

Appreciate your efforts!

## SMS templates {#sms-templates}

Every variable used in email templates also works in SMS.

### Lead Signal Open {#lead-signal-open}

&lt;Signal Type&gt; \[&lt;Signal ID&gt;: &lt;Description&gt;\] &lt;Status&gt; on application(s) &lt;Application Names&gt;. Affected Service(s): &lt;Affected Service&gt;, Affected Application(s): &lt;Affected Application&gt;. For the detailed overview, please log in to HEAL and open the Signal list.

### Lead Signal Upgraded or Closed {#lead-signal-upgraded-or-closed}

&lt;Signal Type&gt; \[&lt;Signal ID&gt;: &lt;Description&gt;\] &lt;Status&gt; on application(s) &lt;Application Names&gt;. For the detailed overview, please log in to HEAL and open the Signal list. Appreciate your efforts!

### Info Signal {#info-signal}

&lt;Signal Type&gt; \[&lt;Signal ID&gt;: &lt;Description&gt;\] signal detected on metric category &lt;KPI category&gt; in service &lt;Affected Service&gt; on Application(s): &lt;Affected Application&gt;. For the detailed overview, please log in to HEAL and view the Info Signal list.

### Info Signal for Config Watch KPIs {#info-signal-for-config-watch-kpis}

{Signal\_Type} \[{Signal\_ID}: Events detected in category {KPI\_Category} for service {Affected\_ServiceNames}\] on Application(s): {Affected\_ApplicationNames}

Status: {Signal\_Status}

{Latest\_Events\_SMS}. For the detailed overview, please log in to HEAL and view the Info Signal list.

### Batch Problem Open {#batch-problem-open}

Batch Problem \[{Batch\_Job\_Group}: Batch Job {Batch\_Job}, Event detected: {batch\_job\_status}, Current Status: {batch\_job\_status}\] open on application {App\_Names}. Actual Duration: {Actual\_Duration}, unit: {KPI\_Unit}, Expected Duration: {Expected\_Duration}. For the detailed overview, please log in to HEAL and view the Signal list.

### Batch Problem Closed {#batch-problem-closed}

Batch Problem \[{Batch\_Job\_Group}: Batch Job {Batch\_Job}, Event detected: {batch\_job\_status}, Current Status: {batch\_job\_status}\] closed on application {App\_Names}. Actual Duration: {Actual\_Duration}, unit: {KPI\_Unit}, Expected Duration: {Expected\_Duration}. For the detailed overview, please log in to HEAL and view the Signal list.

## SMS sample: Lead Problem (Open, Updates) {#sms-sample-lead-problem-open-updates}

Problem \[112558: Travel Web transactions failing\] open on application(s) Travels. Affected Service(s): Travel Web, Affected Applications: (none). For the detailed overview, please log in to HEAL and open the Signal list.

Problem \[112558: Travel Web transactions failing\] update on application(s) Travels. Affected Service(s): Hotels, Hotel Inventory, Affected Applications: (none). For the detailed overview, please log in to HEAL and open the Signal list.

Problem \[112558: Travel Web transactions failing\] update on application(s) Travels. Affected Service(s): Bookings, Affected Applications: Flights. For the detailed overview, please log in to HEAL and open the Signal list.

## SMS sample: Early Warning (Open, Updates) {#sms-sample-early-warning-open-updates}

Early Warning \[112556: Metric breaches in services can potentially impact Travels application(s)\] open on application(s) Travels. Affected Service(s): Travel Web, Affected Applications: (none). For the detailed overview, please log in to HEAL and open the Signal list.

Early Warning \[112556: Metric breaches in services can potentially impact Travels application(s)\] update on application(s) Travels. Affected Service(s): Hotels, Hotel Inventory, Affected Applications: (none). For the detailed overview, please log in to HEAL and open the Signal list.

Early Warning \[112556: Metric breaches in services can potentially impact Travels application(s)\] update on application(s) Travels. Affected Service(s): Bookings, Affected Applications: Flights. For the detailed overview, please log in to HEAL and open the Signal list.

## SMS samples: closed signals {#sms-samples-closed-signals}

### Lead Problem Closed {#lead-problem-closed}

Problem \[112558: Travel Web transactions failing\] closed on application(s) Travels. For the detailed overview, please log in to HEAL and open the Signal list. Appreciate your efforts!

### Early Warning Closed {#early-warning-closed}

Early Warning \[112556: Metric breaches in services can potentially impact Travels application(s)\] closed on application(s) Travels. For the detailed overview, please log in to HEAL and open the Signal list. Appreciate your efforts!

## SMS samples: Info Signals {#sms-samples-info-signals}

### Info Signal detected {#info-signal-detected}

Info \[I-2-94-2-26874081: Info: Transaction performance may get affected due to issues in services\] signal detected on metric category Uptime\_info in service Web-Service-01-DR on Application(s): OnlineBanking-DR. For the detailed overview, please log in to HEAL and view the Info Signal list.

### Property Watch sample {#property-watch-sample}

Info \[I-2-56-4-26990982: Events detected in category Config for service DB-Service-01-DR\] on Application(s): OnlineBanking-DR  
Status: OPEN  
Instance Name: RHEL\_DB\_Host\_01\_Inst\_1-DR  
KPI name: File Watch  
File name: /home/user/ConfigDataDR/agent\_config.properties  
Operation: Modified  
New Value: db2dc77382d03161175918c9b771d8b4  
Old Value: 4e90699ed82c62fddb5c507d4941c306  
Time: 2021-04-26 23:14:00.

For the detailed overview, please log in to HEAL and view the Info Signal list.

### File Watch sample {#file-watch-sample}

Info \[I-8-56-99-26995358: Events detected in category Config for service App-Example-Service\] on Application(s): OnlineBanking  
Status: OPEN  
Instance Name: RHEL\_Finacle\_Host\_01\_Inst\_1  
KPI name: File Watch  
File name: /opt/appnomic/ConfigData/alert.properties  
Operation: Added  
New Value: d41d8cd98f00b204e9800998ecf8427e  
Old Value: NA  
Time: 2021-04-30 03:36:00.

For the detailed overview, please log in to HEAL and view the Info Signal list.

## SMS samples: Batch Problem {#sms-samples-batch-problem}

### Batch Problem Open {#batch-problem-open-2}

Batch Problem \[test00: Batch Job test000410, Event detected: OPEN, Current Status: OPEN\] open on application OnlineBanking-DR. Actual Duration: , unit: Milliseconds, Expected Duration: . For the detailed overview, please log in to HEAL and view the Signal list.

### Batch Problem Closed {#batch-problem-closed-2}

Batch Problem \[test00: Batch Job test000410, Event detected: CLOSED, Current Status: CLOSED\] closed on application OnlineBanking-DR. Actual Duration: , unit: Milliseconds, Expected Duration: . For the detailed overview, please log in to HEAL and view the Signal list.

Next

-   [Signal Notifications](signal-notifications.md) — set per-user notification preferences.
-   [Navigating Signal Tab](signals-list/index.md) — problems and early warnings.
-   [Viewing Forensics](viewing-forensics.md) — event-level forensics data.
