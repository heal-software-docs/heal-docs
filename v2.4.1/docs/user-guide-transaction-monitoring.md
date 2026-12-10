---
title: "Investigate a transaction"
description: "Choose HEAL Transaction Monitoring, the classic Request Dashboard or configured Grafana/Jaeger views to investigate a transaction."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:37.077Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7f61eb87-4782-4379-ab88-d737e72e90bb"
---

Requires collected request/trace data and separate access to any external tool used.

Use request metrics to find a slow or failing operation, then inspect a captured trace when one is available. The HEAL Transaction Monitoring screen, classic Request Dashboard and configured Grafana/Jaeger views provide different entry points.

**Before you begin:** you need access to the application and a time range containing the request. Trace detail depends on installed instrumentation, capture mode, sampling, exclusions and collection/export/indexing latency. Aggregate request counts do not guarantee a stored trace for every request.

## HEAL UI: Transaction Monitoring {#heal-ui-transaction-monitoring}

1.  Open the graph icon in the left navigation and choose **Observability &gt; Transaction Monitoring**.
2.  Choose the application and investigation time range. Narrow the results with the available **Application Service**, **Service**, **Instance**, **Status** and **Transaction** selectors.
3.  Select a trace from the list. Read its start time and duration, then examine the **Trace TimeLine** and **Service &amp; Operation** breakdown.
4.  Select a service or operation in the timeline to inspect its captured details. Review **Tags**, **Processes** and **Logs** where available.
5.  Compare the slow or failing operation with the same application's incident or service evidence over the same period. Use [Incidents and Signals](incidents-and-signals-across-interfaces.md) to choose the relevant investigation screen.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ui2x_p014_02-r1.png" alt="HEAL Transaction Monitoring showing scope selectors, trace list, Trace TimeLine and Service and Operation breakdown" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Existing Transaction Monitoring example. The available trace fields depend on the collected data and installed interface.</figcaption></figure>

## Classic HEAL UI: Request Dashboard {#classic-heal-ui-request-dashboard}

1.  Open **Services**, select the application and open the service's **Service Details**.
2.  Click a workload metric such as **Errors**, **Slow** or **Volume** at cluster or instance level. The Request Dashboard opens for that scope.
3.  Review slow and failed request summaries. Search by request name, or use the available request and tag filters.
4.  Select a request to inspect response time and volume. Where response-time percentiles are available, compare them over the relevant time window.
5.  For captured code snapshots and transaction audit fields, continue with [JIM Code Snapshots &amp; Transaction Audit](viewing-request-dashboard-java-intrusive-monitoring-jim.md).

The [Request Dashboard guide](viewing-request-dashboard-open-the-request-dashboard.md) explains its filters, chart conditions and export controls. Its aggregate charts and request list are a different view from a trace waterfall.

## Configured Grafana and Jaeger access {#configured-grafana-and-jaeger-access}

Some deployments expose JIM traces through Grafana and a Jaeger data source. Use the approved Grafana address and data source for your deployment.

1.  In Grafana, open **Explore**, select the configured **Jaeger** data source, and choose **Search**.
2.  Select the **Service** and **Operation**. Set the time window; narrow by tags or minimum/maximum duration when needed.
3.  Choose **Run query**, then open a **Trace ID** to inspect the waterfall.
4.  Expand the relevant spans and read their captured **Tags**, **Processes** and **Logs**. Spans can overlap or run concurrently; the waterfall positions them relative to the trace start.

See [JIM Data in Grafana](jim-data-in-grafana.md) for the full procedure and [JIM Summary Dashboard](jim-summary-dashboard.md) for aggregate trace summaries. Direct Jaeger access and its menus depend on the installation.

## If the expected data is missing {#if-the-expected-data-is-missing}

-   Recheck the account/application, service, operation, filters, time range and time zone.
-   Allow for collection and indexing latency, and confirm that the relevant application is instrumented.
-   Ask the administrator to check capture mode, sampling, exclusions and access when a specific trace is unavailable. Use the available request metrics and incident evidence while that is checked.

For collection capabilities and configuration responsibilities, see [Transaction Monitoring concepts](heal-apm-transaction-monitoring.md). Capture and export settings are administration tasks.
