---
title: "Viewing Application Health"
description: "Read the Application Health dashboard to see which applications have ongoing signals."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:15:31.514Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "084f5608-fac5-4bca-acee-e101bdad2e9f"
---

**Classic HEAL UI**

The **Application Health Dashboard** is the default screen when you log in to HEAL. It shows whether each configured application has ongoing signals. The colors and pod sizes are readable from 20 to 30 feet, so you can mount the screen on a wall.

## Before you start {#before-you-start}

For the dashboard to show data:

-   An admin has configured at least one application and tagged services to it.
-   Data collection and processing is running for those applications.

## The Application Health Dashboard {#the-application-health-dashboard}

![Application Health Dashboard](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a970f0bc36_af88e29e37d3.png)

**1\. Applications.** A set of services grouped together. Click **Applications** to open the dashboard. You see only applications assigned to you.

**2\. Application pod.** One pod per application. Use the status labels and legend shown on your dashboard. The screenshots here use an earlier application-pod legend:

| Color | Meaning |
| --- | --- |
| **Red** | The captured dashboard labels this application status **Severe**. |
| **Amber** | The captured dashboard labels this application status **Default**. |
| **Green** | No active signals. |
| **Gray** | Application under maintenance. |

**3\. Problems.** Count of active problems at any severity level — Critical, Warning or Low. Click anywhere on the pod to open the Application Summary.

**4\. Early warnings.** Count of active early warnings at any severity level.

**5\. Batch problems.** Count of active batch problems at any severity level. See [Batch Job Monitoring](batch-job-monitoring.md).

**6\. Horizontal scrolling.** Click the lines to scroll the screen sideways.

**7\. Full screen.** Click to enter full screen. Press `Esc` to exit.

**8\. Carousel play and pause.** Pods rotate in a 12-per-page carousel. Click play to start, pause to stop.

**9\. Status filter.** Click any status box to show only applications in that state.

**10\. Just-in-time snapshot.** The timestamp on the screen.

**Session note.** You stay logged in on the dashboard even when idle. Sessions on other screens time out after the interval set in Keycloak.

### Disabled batch {#disabled-batch}

When batch monitoring is disabled, Batch Problems do not appear.

![Dashboard with batch disabled](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1d062dca14_6271d7b6efc6-r1.png)

### Application status hover {#application-status-hover}

Hover a status control to read its explanation. These captures show the earlier **Severe** and **Default** dashboard labels. In v2.4.1, signal severity is **Low**, **Warning** or **Critical**; open the signal to read that value. Do not infer a current signal severity from the pod color alone.

**Severe:**

![Severe status](https://docs.healsoftware.ai/v2.4.2/assets/media/id_434060b63d_616518f238d7-r1.png)

**Default:**

![Default status](https://docs.healsoftware.ai/v2.4.2/assets/media/id_b5dd76e6ae_ffdcdb7c588a-r1.png)

**Healthy:**

![Healthy status](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7b9b28aa2e_3f81a9b62a5c-r1.png)

**Maintenance:**

![Maintenance status](https://docs.healsoftware.ai/v2.4.2/assets/media/id_2de05e18bf_715ab2d1343b-r1.png)

### Pod ordering {#pod-ordering}

Pods sort by status: red first, then amber, then green. Within red and amber, pods sort by descending count of active signals. Green pods sort alphabetically.

## Opening an application {#opening-an-application}

Click any application pod to open the [Application Summary](application-summary.md) for that application. The Service Dependency Map loads with the current date and time, and from there you can drill into services, active signals, and inbound and outbound transactions.

Next

-   [Application Summary](application-summary.md) — drill into one application's Service Dependency Map.
-   [Viewing Availability KPI](viewing-availability-kpi.md) — instance availability over time.
-   [Batch Job Monitoring](batch-job-monitoring.md) — track batch problems and jobs.
-   [Workload Signature Display](workload-signature-display.md) — application usage patterns.

**Color scope.** Application status, event capsules, availability bars and metric severity markers use different legends. Read the label for the screen you are on; **Low** is a threshold-breach severity, not a healthy state.
