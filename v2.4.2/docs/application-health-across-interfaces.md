---
title: "Application health across interfaces"
description: "Open application health in either HEAL interface, compare the available views and continue to services, incidents or capacity."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.486Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b38713d1-eebc-45fe-a5b9-536bcc9cce1a"
---

Start with an application's health, then drill into the services, transactions or signals that need investigation. HEAL documents two Application Summary layouts. Use the procedure matching the screen you have open.

**Before you begin:** the application and its services must be configured, collection must be running, and your account must have access to the application. Select the relevant account or application and time range before comparing views.

## HEAL UI with left navigation {#heal-ui-with-left-navigation}

1.  Open the dashboard and select an application pod, or open **Observability &gt; Applications** from the graph icon in the left navigation and select an application.
2.  In **Application Summary**, open **Topology** to inspect the service dependency map.
3.  Open **Transactions** for the transaction summary, performance graph and top failed or slow transactions.
4.  Open **Infrastructure/Services** for host, application-server and database-server anomaly graphs and event volume.
5.  Continue to [Transaction Monitoring](user-guide-transaction-monitoring.md) for captured traces, or [Incidents](incident-details.md) for incident investigation.

The dashboard's duration picker offers **Quick Ranges**, **Recent Ranges** and a **Calendar**. An Application Service filter is shown when a parent application is enabled. See [Touring the HEAL UI](heal-ui-2-x-guide.md) for the illustrated screen tour.

## Classic HEAL UI {#classic-heal-ui}

1.  Open **Services** in the top navigation. The Application Health Dashboard shows the applications assigned to you.
2.  Select an application pod to open its **Application Summary** and Service Dependency Map.
3.  Read the workload and behavior event capsules on the service nodes. Select a service to open [Service Details](viewing-service-details-what-you-can-do-here.md).
4.  Open a Problem or Early Warning from the summary to investigate its report in **Signals**.
5.  Use **Inbound(s)** and **Outbound(s)** to review traffic. Use the [Request Dashboard](viewing-request-dashboard-open-the-request-dashboard.md) procedure for request-level analysis.

See [Viewing Application Health](viewing-application-health.md) and [Classic Application Summary](application-summary.md) for the detailed controls and screenshots.

## Compare the view, then continue {#compare-the-view-then-continue}

| Task | HEAL UI with left navigation | Classic HEAL UI |
| --- | --- | --- |
| Open an application | Dashboard pod or Observability &gt; Applications | Services &gt; application pod |
| Inspect topology | Application Summary &gt; Topology | Application Summary &gt; Service Dependency Map |
| Inspect transactions | Application Summary &gt; Transactions; Observability &gt; Transaction Monitoring for traces | Inbound(s)/Outbound(s); Service Details workload metrics open Request Dashboard |
| Investigate an alert | Incidents &gt; Incident ID | Signals &gt; signal ID |
| Review capacity | Ai Analysis &gt; Capacity Trend or Capacity Forecasting | Application Summary &gt; View Capacity Heat Map for the documented classic heat map |

These routes describe the documented screens; they do not imply identical controls or a one-to-one correspondence between all records. Read each screen's legend. Pod colors, service event capsules, forecast states and Low/Warning/Critical severity are separate indicators.

If the required drill-down is documented only in the classic interface, continue there using your deployment's approved access. Preserve the application, service, time range and time zone so that you compare the same context.
