---
title: "Touring the New HEAL UI"
description: "A tour of the pod-based UI with its left-navigation observability views."
reading_time: 6
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.084Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64d8aacc-7b42-4d4c-bbfb-8c3a384195e4"
---

The new HEAL UI is a pod-based observability workspace with application summaries, distributed traces, incidents, Gen AI assistance, and capacity planning in one left navigation.

HEAL is available in two interface layouts. The new HEAL UI uses left navigation. Some deployments use the classic tabbed interface. Both layouts expose the same monitored environment through different navigation.

Earlier documentation referred to the new HEAL UI as HEAL UI 2.x.

**Before you begin.** HEAL is installed, you have an authorized account, and you use the approved HEAL URL, DNS name, VPN, or host mapping supplied by your administrator.

## The dashboard {#the-dashboard}

Sign in with your HEAL credentials.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p005_01.png" alt="HEAL UI login screen with Welcome panel and sign-in form" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The dashboard opens as a wall of application pods, each summarising one monitored application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p005_02-r1.png" alt="HEAL Dashboard showing application pods with status and transaction graphs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Key controls on this screen:

1.  **Theme toggle** — switch between dark and light mode.
2.  **Application Status** — a summary count across all applications.
3.  **Play/Pause toggle** — cycle through the application pods in their configured order.

Each pod is colour-coded by its worst active signal:

-   **Red** — Problem signals.
-   **Orange** — Early Warning signals.
-   **Green** — healthy.

Hover over a pod's graph to read the transaction detail for that application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p006_01-r1.png" alt="Dashboard transaction detail hover view across application pods" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

To change the time window, use the duration picker — **Quick Ranges** (a predefined list), **Recent Ranges** (your previous selections), or the **Calendar** (a custom from/to range).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p007_01-r1.png" alt="Dashboard with duration configuration calendar and quick range options open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Use the slider to reveal more application pods, and — when a parent application is enabled — the **Application Service** filter to scope the wall to a service.

For a larger view of a single pod, click its three-dots icon and choose **Expand**. The expanded pod shows a transactions data graph, an **Infrastructure/Services** list of impacted services, and an **Exceptions/Errors** list with per-event counts.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p009_01-r1.png" alt="Expanded application pod on its Transactions page (1/3) with average request rate, average response time and the transactions graph; the page arrows are highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p009_02-r1.png" alt="Expanded application pod on its Infrastructure/services page (2/3) with the impacted Services count (1/2) and service status tiles; the page arrows are highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click any pod to open its **Application Summary** dashboard.

## Application Summary {#application-summary}

To reach the summary from the left bar, click the **graph** icon and choose **Applications**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p011_01.png" alt="Observability Applications screen with the graph icon menu showing Applications and Transaction Monitoring options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The **Applications** view lists every application with a status summary and total count. Select an application to open its **Application Summary** dashboard, which has three tabs:

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p011_02-r1.png" alt="Observability Applications list showing application status summary and list of applications" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   **Topology** — the service dependency map for the application. When a parent application is enabled, an **Application Service** node is shown.
-   **Transactions** — a transaction status summary, a performance and comparison graph, and the top 10 failed or slow transactions.
-   **Infrastructure/Services** — anomaly graphs for the **Host**, **Application Server**, and **Database Server**, plus event volume.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p012_01-r1.png" alt="Application Summary Topology tab showing the service dependency map" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p013_01-r1.png" alt="Application Summary Transactions tab showing transaction summary, performance graph and top 10 requests" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p013_02-r1.png" alt="Infra-Services tab showing Host, Application Server and Database Server anomaly graphs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For how these health views map to the classic UI, see [Application Summary](application-summary.md) and [Viewing Service Details](service-details/index.md).

## Transaction Monitoring {#transaction-monitoring}

From the left bar, click the **graph** icon and choose **Transaction Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p014_01.png" alt="Transaction Monitoring Request screen with the graph icon menu showing Applications and Transaction Monitoring" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The trace view has four regions:

1.  **Filter tabs** — narrow by service, status, instance, and transaction.
2.  **Trace TimeLine** — the timeline for the selected signals.
3.  **List of traces** — the traces for the selected application.
4.  **Service &amp; Operations** — a detailed breakdown of the selected signal.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p014_02-r1.png" alt="Transaction Monitoring details with filter tabs, Trace TimeLine, list of traces and Service and operations" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click a service in the timeline to fetch its detail. Timeline entries and the bug icon are colour-coded — **orange** for an Early Warning signal, **red** for a Problem signal, and **green** for a healthy event. Under each signal, the **Tags**, **Processes**, and **Logs** data are shown. Use the slider to collapse the side bar and Trace TimeLine for a wider view.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p015_01-r1.png" alt="Transaction Monitoring Trace TimeLine showing service traces with orange and red signals" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For what transaction tracing captures and how it is configured, see [Transaction Monitoring](user-guide-transaction-monitoring.md) and [HEAL APM Transaction Monitoring](heal-apm-transaction-monitoring.md).

## Incidents {#incidents}

Click the **Incidents** icon in the left bar to open the incident list.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p016_01-r1.png" alt="Incidents list screen with service and duration selectors, incident summary and list of incidents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

1.  Select the **service** and **duration**, then filter to the applications you want.
2.  Read the **Incidents Summary** — open events, closed events, and upgraded events.
3.  Scan the list of incidents (correlated events), then click an **Incident ID** to open its detail page.

The incident detail page shows the incident start time, status, and type; the impacted entities (application, services); the total event count broken out by category; and a chatbot bar you can expand or collapse.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p017_01.png" alt="Incident detailed page showing incident start, status, impacted entities and event categories" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For how incidents are formed and what each field on the detail page means, see [Incident Details](incident-details.md).

### Event correlation {#event-correlation}

The event correlation graph stitches an incident to each of its contributing events. Hover a node to read event details, and use the three-dots menu → **Expand** for a full-screen view of the event sequence.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p018_01.png" alt="Event correlation graph for an incident" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p019_01.png" alt="Expanded view of the Event Correlation Graph showing the full event sequence" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For how HEAL groups events into an incident, see [Event Correlation](event-correlation.md).

### Root Cause Walk {#root-cause-walk}

The **Root Cause Walk** panel pairs the event graph with an **Events sequence** graph (Volume, Response Time, and Events). Use the seek bar to set the duration, then drill in:

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p020_01.png" alt="Root Cause Walk with Event Graph and Root Cause Walk panel showing service nodes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   **Transaction details** — when transaction data is impacted, click a red point on the graph to open the underlying **Java Instrumentation and Monitoring (JIM)** transaction data.
-   **Add metrics for comparison** — overlay other KPIs by selecting an **Application**, **Service**, **Component Instance**, and **Metric** (for example CPU or memory utilisation). Click a red point on a KPI graph to open its **Event** and **Forensic** details.

**Note.** Drill-down from a transaction point is enabled only when failed or slow transactions exceed the defined threshold. For volume and normal transactions, navigation is not available.

For the full walkthrough of tracing an incident to its cause, see [Root Cause Analysis](root-cause-analysis.md) and the forensic evidence in [Viewing Forensics](viewing-forensics.md).

## Gen AI Assistant (HEAL Chatbot) {#gen-ai-assistant-heal-chatbot}

On an incident detail page, open the **HEAL Chatbot** from the assistant section at the end of the page to ask natural-language questions about the incident.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p028_01.png" alt="Incident detail page with the Transactions panel and the Ask me anything assistant input box highlighted at the end of the page" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

1.  Open an incident and scroll to the assistant section.
2.  Use a suggested query chip, or type your question in the **Ask me anything** box.
3.  Read the generated answer, drawn from the incident's correlated events and root-cause context.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p028_02-r1.png" alt="Heal ChatBot panel showing the welcome message, suggested query chips, and the Ask me anything input box" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For what the assistant can answer and how it uses incident data, see [Gen AI Assistant (HEAL Chatbot)](gen-ai-assistant-heal-chatbot.md). For GenAI setup, see the [GenAI Integration Guide](heal-aiops-installation-and-configuration/index.md).

## Capacity Planning {#capacity-planning}

Open **Capacity Planning** (the person icon) in the left bar. It has three views.

### Capacity Trend {#capacity-trend}

Select **Capacity Trend**, then pick an application and duration to plot its transaction count over time. Hover the graph for the value at a point.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p029_02.png" alt="Capacity Trend transaction count graph for a sample service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Under the memory section, click a behaviour KPI such as **Heap Memory Usage** to see its bucketing and frequency data by instance.

### Capacity Forecasting {#capacity-forecasting}

Select **Capacity Forecasting**, set the duration and growth plan (or turn on the **MLE detection** toggle to let the Machine Learning Engine drive the projection without a transactions mix or growth plan), and click **Apply**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p031_02.png" alt="Capacity Forecasting screen with Select Forecasting, Transactions Mix, Growth Plan and Headroom Allowance options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Generate Capacity Forecast** to render the forecast heat map. Hover any cell to read the per-metric forecast.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ui2x_p032_03.png" alt="Capacity forecast heat map with per-metric forecasting result and hover tooltip" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For how to read the forecast heat map and generate a forecast, see [Viewing the Capacity Heat Map](viewing-capacity-heat-map.md), [Generating a Capacity Forecast](generating-capacity-forecast.md), and [Capacity Forecasting](capacity-forecasting/index.md).

Next

-   [Navigating to the HEAL UI](navigating-to-the-heal-ui.md) — sign in and find your way around.
-   [HEAL AIOps Overview](heal-aiops/index.md) — the detection and correlation behind these views.
-   [Incident Details](incident-details.md) — read an incident end to end.
