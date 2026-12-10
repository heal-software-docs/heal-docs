---
title: "JIM Code Snapshots & Transaction Audit"
description: "Inspect JIM trace snapshots and audited transaction fields with masking and retention controls."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.906Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d70f6699-6084-4947-8e82-3ea47aebc075"
---

**Classic HEAL UI**

**Privacy and security.** JIM trace and audit data can include method arguments, headers, SQL statements, exceptions, and explicitly configured request or response fields. Capture only approved fields; mask credentials, tokens, cookies, payment data, personal identifiers, and bodies unless governance requirements are met. Restrict access and apply approved retention.

## Java Instrumentation and Monitoring (JIM) {#java-instrumentation-and-monitoring-jim}

When JIM is configured to capture code snapshots, this view lists the slow or failed requests for which a snapshot is available. Captured detail depends on instrumentation, capture mode and the collection path; request counts do not guarantee a stored snapshot for every request.

Open **Services**, choose the application and service, then click a workload metric such as **Errors**, **Slow** or **Volume** in **Service Details**. In the [Request Dashboard](viewing-request-dashboard-open-the-request-dashboard.md), select the request and then a captured snapshot. Confirm its timestamp, JVM, status and response time before reading the call stack.

If no snapshot is listed, recheck the request, service, filters and time window. Ask the administrator to check the installed JIM capture configuration and data delivery. For trace views, including sampling and indexing considerations, see [Investigate a transaction](user-guide-transaction-monitoring.md).

![JIM code snapshot](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b8bc0c1f87_efe703e8b504.jpg)

**1\. Request.** The monitored request, with payload data that distinguishes it.

**2\. Average response time.** Trend over the selected period.

**3\. Volume trend.** Count of this request type over the selected period. New requests are added automatically as the admin creates fine-grained rules.

**4\. Performance breakdown.** Per-time-segment performance breakdown.

**5\. Snapshots list.** Code snapshots for this request in reverse chronological order. Shows the response time, the JVM that handled the request, and the status. Failed snapshots are red, slow ones are orange. The first snapshot is selected by default.

**6\. Call stack.** The call stack for the selected snapshot.

**7\. Instrumented vs not.** Instrumented methods are dark text. Non-instrumented methods are gray. The agent captured the snapshot but does not monitor those methods.

**8\. Captured parameters.** Methods with captured parameters are marked. Each method's response time is shown in milliseconds. Hover for argument names and values.

**9\. Exceptions.** Marked in red. Click to see the error in detail.

**10\. Exits.** Marked in blue. Click to see the parameters passed in, the time spent, and the call type. Captured Data shows queries the exit ran.

**11\. Download.** Save the call stack as PDF.

**12\. Filter snapshots.** Limit to failed or slow snapshots.

### Method arguments and values {#method-arguments-and-values}

Hover a marked method to see the captured argument names and their values.

![Method argument values](https://docs.healsoftware.ai/v2.4.1/assets/media/id_4c12d434ae_1c99ab8121d9.jpg)

### Exit {#exit}

Click an exit (blue) to see the parameters passed in, the time spent, the call type, and any queries the exit ran.

![Exit detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ec7045222e_8b93021498a1.jpg)

### Exceptions {#exceptions}

Click an exception (red) to see the error in detail.

![Exception detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_069b4d7f53_98effa12e409.jpg)

### Code snapshot for a slow request {#code-snapshot-for-a-slow-request}

A captured slow-request snapshot is orange and uses the same call-stack view as a failed-request snapshot.

![Slow request snapshot](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a1e1fb3cb5_3ac200222b88.png)

### Filter code snapshots {#filter-code-snapshots}

Open the **Filters** dialog to narrow the snapshot list.

![Snapshot filters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_dc929973d3_166bd46ad139.jpg)

**1\. Status.** Pick **Failed** or **Slow**.

**2\. Response time.** Greater than, less than, or equal to a value you enter.

**3\. Time range.** Start and end date and time inside the primary range of the snapshots.

**4\. JVM.** Filter by the components (for example, JVMs) that served the request.

**5\. Apply.** Apply the filters.

**6\. Cancel.** Discard the filters.

## Request Dashboard at instance level {#request-dashboard-at-instance-level}

Click any workload metric (Errors, Slow, or Volume) for an instance in Service Details to open the instance-level Request Dashboard.

![Request Dashboard at instance level](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b5ff03823b_0cfa87447799.png)

Hover any data point in the Performance pod for the breakdown, and click the expand icon in any pod to open the full view.

![Instance-level pod full view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_06c1f6ca6c_4cfd1c08b496.png)

## View transaction audit data {#view-transaction-audit-data}

When HEAL is configured to audit selected transactions, it captures the request headers and the GET or POST fields you specified for each transaction. The **Audit** column on the request list exposes that data per request.

**Prerequisite.** Transaction audit fields and their display names are set up by an administrator in the Control Center. See [Transactions Audit Data configuration](transactions-audit-data.md).

1.  Hover the icon in the **Audit** column. The **View Transaction Audit** option appears.
2.  Click **View Transaction Audit**. The Request Details screen shows the captured request and response.

![View Transaction Audit option in the Audit column](https://docs.healsoftware.ai/v2.4.1/assets/media/id_7d21cf2c77_03222cc70632.png)

Column headings come from the **Display Name** values set in the Control Center. Column values come from the fields specified in the Control Center's GET or POST Variable boxes.

![Request Details screen with captured audit fields](https://docs.healsoftware.ai/v2.4.1/assets/media/id_763f12a45e_36769fe63291.png)

**Time window.** HEAL shows transaction audit data for the last 30 minutes or the last 1 hour. If there is no audit data for a request in that window, the Request Details screen shows an empty state.

Next

-   [Viewing Service Details](service-details/index.md) — the service view the Request Dashboard opens from.
-   [Transaction Monitoring](heal-apm-transaction-monitoring.md) — span-level traces of a request across services.
-   [Application Summary](application-summary.md) — the application-level rollup of service health.
