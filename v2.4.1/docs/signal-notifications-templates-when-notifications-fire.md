---
title: "When notifications fire"
description: "When notifications fire in Signal Notifications Templates."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.533Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ab038fcf-403a-4612-8464-a4f478be53dd"
---

## When notifications fire {#when-notifications-fire}

There are two Lead Signal types: Early Warning and Problem. HEAL sends a notification when:

-   A signal is created (status Open).
-   A new service is added to the timeline (status Open).
-   A signal is upgraded (status Upgraded).
-   A signal is closed (status Closed).
-   A new Critical event is added to the timeline (status Open).
-   Signal severity changes (status Open).
-   A signal is open for long or open for too long (regular reminders, status Open).

You only get notifications for services in applications assigned to you.

From v2.4.1, notification preferences expose three severity levels per signal type — Low, Warning and Critical — in place of the earlier Severe and Default. For what the three levels mean, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md#threshold-levels); for how users register against them, see [Set your signal notification preferences](mltg-set-notification-preferences.md).

## Template variables {#template-variables}

Use any of these variables across the templates.

-   Signal ID
-   Signal Description (impact summary)
-   Signal Type (Problem or Early Warning)
-   Severity (Critical, Warning, or Low) — a signal takes the severity of its latest violating event, so this value can go down as well as up between notifications for the same signal
-   Status (Open, Upgraded, or Closed)
-   Application Names (an entry-level service may belong to multiple)
-   Related Signal IDs
-   Started On (with time zone)
-   Ended On (with time zone)
-   User Name
-   Organization Name
-   Impacted Entry-Point Service (NA for Early Warnings)
-   Root Cause Services (can be multiple)
-   Affected Services (newest services added to the timeline that triggered this notification)
-   Affected Applications (applications tagged to the affected services, not the signal’s primary application)
-   Total Events Count (across the signal’s life)
-   Latest Event Count (on this update)
-   Latest Event Time (with time zone)
-   Latest Event details: Service Name, Instance Name, Request Name, Host Address, KPI Name, KPI Attribute, Value, Unit, Operation, Lower Threshold, Upper Threshold

## Scenario walkthrough {#scenario-walkthrough}

Two users, two applications.

-   **Jack.** Assigned to Application A1 (Travels) with services S1 (Travel Web), S2 (Hotels), S3 (Hotel Inventory), S4 (Bookings), and S5 (Booking DB).
-   **Joe.** Assigned to Application A2 (Flights) with service S4 (Bookings).

**Signal opens.** S1 has transaction failures. Five events on S1. Latest event count is one. Status is Open. Jack gets the notification.

**Signal update 1.** Three events on S2 and two on S3. S2 and S3 join the timeline. Two more events on S1. Latest event count is three. Status is Open. Jack gets the notification.

**Signal update 2.** Four events on S4. S4 joins the timeline. Two more events on S1 and S2. Latest event count is four. S4 is part of A1 and A2. Status is Open. Jack and Joe both get the notification.

**Signal closes.** Jack and Joe both get the close notification.

## Email templates {#email-templates}

### Lead Problem Open {#lead-problem-open}

Dear User,

{Events\_Changes\_Descriptions}

{Signal\_Type} is {Signal\_Status} on application(s) {App\_Names}.

Affected service(s): {Affected\_ServiceNames}.

For the detailed overview, please select here.

Impacted Entry Point Service: {EntryPoint\_ServiceName}

Suggested Root Cause at {RootCause\_ServiceNames}

Affected Application(s): {Affected\_ApplicationNames}

Severity: {Severity}

Started On: {StartTime}({TimzoneShortName})

{Signal\_Summary}

{Signal\_Request\_Workload}

{Signal\_Instance\_Behaviour}

Total {Total\_Events} event(s) detected so far on this {Signal\_Type}

{Latest\_Events}

### Lead Problem Closed {#lead-problem-closed}

Dear User,

{Signal\_Type} is {Signal\_Status} on application(s) {App\_Names}.

For the detailed overview, please select here.

Impacted Entry Point Service: {EntryPoint\_ServiceName}

Suggested Root Cause at {RootCause\_ServiceNames}

Severity: {Severity}

Started On: {StartTime}({TimzoneShortName})

Ended On: {EndTime}({TimzoneShortName})

{Signal\_Request\_Workload}

{Signal\_Instance\_Behaviour}

{Signal\_Summary}

Total {Total\_Events} event(s) were detected on this {Signal\_Type}

{Latest\_Events}

Appreciate your efforts!

### Early Warning Open {#early-warning-open}

Dear User,

{Events\_Changes\_Descriptions}

{Signal\_Type} is {Signal\_Status} on application(s) {App\_Names}.

Affected service(s): {Affected\_ServiceNames}.

For the detailed overview, please select here.

Impacted Entry Point Service: NA

Suggested Root Cause at {RootCause\_ServiceNames}

Affected Application(s): {Affected\_ApplicationNames}

Severity: {Severity}

Started On: {StartTime}({TimzoneShortName})

{Signal\_Summary}

{Signal\_Instance\_Behaviour}

Total {Total\_Events} event(s) detected so far on this {Signal\_Type}

{Latest\_Events}

### Early Warning Closed {#early-warning-closed}

Dear User,

{Signal\_Type} is {Signal\_Status} on application(s) {App\_Names}.

For the detailed overview, please select here.

Impacted Entry Point Service: NA

Suggested Root Cause at {RootCause\_ServiceNames}

Severity: {Severity}

Started On: {StartTime}({TimzoneShortName})

Ended On: {EndTime}({TimzoneShortName})

{Signal\_Instance\_Behaviour}

{Signal\_Summary}

Total {Total\_Events} event(s) were detected on this {Signal\_Type}

{Latest\_Events}

Appreciate your efforts!

### Early Warning Upgraded {#early-warning-upgraded}

Dear User,

{Signal\_Type} is {Signal\_Status} on application(s) {App\_Names}.

For the detailed overview, please select here.

Impacted Entry Point Service: NA

Suggested Root Cause at {RootCause\_ServiceNames}

Severity: {Severity}

Started On: {StartTime}({TimzoneShortName})

Ended On: {EndTime}({TimzoneShortName})

{Signal\_Instance\_Behaviour}

{Signal\_Summary}

Total {Total\_Events} event(s) were detected on this {Signal\_Type}

{Latest\_Events}

Appreciate your efforts!

### Info Signal {#info-signal}

Subject: &lt;Signal Type&gt; \[&lt;Signal ID&gt;: &lt;Description&gt;\]

Dear User,

&lt;Signal Type&gt; signal is detected on metric category &lt;KPI category&gt; in service &lt;affected service&gt; on application(s) &lt;Application name&gt; at &lt;detected time&gt;. For the detailed overview, please select here.

Total &lt;Total Events Count&gt; event(s) detected on this &lt;Signal Type&gt; signal

{Signal\_Summary}

{Latest\_Events}

### Batch Problem Open {#batch-problem-open}

Subject: Batch Problem\[{Signal\_ID}:{Batch\_Job\_Details}, Current Status: {batch\_job\_status}\] {Signal\_Status}

Dear User,

{Signal\_Type} is {Signal\_Status} on application {App\_Names}.

For the detailed overview, please select here.

Severity: {Severity}

Signal Started On: {StartTime}({TimzoneShortName})

Total {Total\_Events} event(s) detected so far on this {Signal\_Type}

Latest Event detected on this update on {Latest\_Event\_Time}:

Batch Group name: {Batch\_Job\_Group}, Batch job id: {Batch\_Job}, KPI name: {KPI\_Name}, Actual Duration: {Actual\_Duration}, Unit: {KPI\_Unit}, Expected Duration: {Expected\_Duration}

{Latest\_Events}

### Batch Problem Closed {#batch-problem-closed}

Subject: Batch Problem\[{Signal\_ID}:{Batch\_Job\_Details}, Current Status: {batch\_job\_status}\] {Signal\_Status}

Dear User,

{Signal\_Type} is {Signal\_Status} on application {App\_Names}.

For the detailed overview, please select here.

Severity: {Severity}

Signal Started On: {StartTime}({TimzoneShortName})

Signal Ended On: {EndTime}({TimzoneShortName})

Total {Total\_Events} event(s) detected so far on this {Signal\_Type}

Latest Event detected on this update on {Latest\_Event\_Time}:

Batch Group name: {Batch\_Job\_Group}, Batch job id: {Batch\_Job}, KPI name: {KPI\_Name}, Actual Duration: {Actual\_Duration}, Unit: {KPI\_Unit}, Expected Duration: {Expected\_Duration}

{Latest\_Events}

### Forensic email {#forensic-email}

Dear User,

Forensic is captured on metric KPI {KPIName} at {Event\_Detected\_Time}, category {CategoryName}, instance {InstanceName} in service {Affected\_ServiceNames} on application(s) {App\_Names}.

Threshold details:

Severity: {Severity}  
KPI Value: {KPIValue}  
Operation: {Operation}  
Threshold Value: Lower: {Lower}, Upper: {Upper}

For more details, see the attachment.
