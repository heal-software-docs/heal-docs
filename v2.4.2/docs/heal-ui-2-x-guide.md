---
title: "Touring the New HEAL UI"
description: "A tour of the pod-based UI with its left-navigation observability views."
reading_time: 5
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T06:00:51.284Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d2b426e2-7f8b-403a-9653-0d82fb5480fa"
---

The new HEAL UI is a pod-based observability workspace with application summaries, distributed traces, incidents, Gen AI assistance, and capacity planning in one left navigation.

HEAL is available in two interface layouts. The new HEAL UI uses left navigation. Some deployments use the classic tabbed interface. Both layouts expose the same monitored environment through different navigation.

Earlier documentation referred to the new HEAL UI as HEAL UI 2.x.

**Before you begin.** HEAL is installed, you have an authorized account, and you use the approved HEAL URL, DNS name, VPN, or host mapping supplied by your administrator.

## The dashboard {#the-dashboard}

Sign in with your HEAL credentials.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p005_01.png" alt="HEAL UI login screen with Welcome panel and sign-in form" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The dashboard opens as a wall of application pods, each summarising one monitored application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p005_02-r1.png" alt="HEAL Dashboard showing application pods with status and transaction graphs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Key controls on this screen:

1.  **Theme toggle** — switch between dark and light mode.
2.  **Application Status** — a summary count across all applications.
3.  **Play/Pause toggle** — cycle through the application pods in their configured order.

Each pod is color-coded by its worst active signal:

-   **Red** — Problem signals.
-   **Orange** — Early Warning signals.
-   **Green** — healthy.

Hover over a pod's graph to read the transaction detail for that application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p006_01-r1.png" alt="Dashboard transaction detail hover view across application pods" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

To change the time window, use the duration picker — **Quick Ranges** (a predefined list), **Recent Ranges** (your previous selections), or the **Calendar** (a custom from/to range).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p007_01-r1.png" alt="Dashboard with duration configuration calendar and quick range options open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Use the slider to reveal more application pods, and — when a parent application is enabled — the **Application Service** filter to scope the wall to a service.

For a larger view of a single pod, click its three-dots icon and choose **Expand**. The expanded pod shows a transactions data graph, an **Infrastructure/Services** list of impacted services, and an **Exceptions/Errors** list with per-event counts.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p009_01-r1.png" alt="Expanded application pod on its Transactions page (1/3) with average request rate, average response time and the transactions graph; the page arrows are highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p009_02-r1.png" alt="Expanded application pod on its Infrastructure/services page (2/3) with the impacted Services count (1/2) and service status tiles; the page arrows are highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click any pod to open its **Application Summary** dashboard.

## Application Summary {#application-summary}

To reach the summary from the left bar, click the **graph** icon and choose **Applications**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p011_01.png" alt="Observability Applications screen with the graph icon menu showing Applications and Transaction Monitoring options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The **Applications** view lists every application with a status summary and total count. Select an application to open its **Application Summary** dashboard, which has three tabs:

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p011_02-r1.png" alt="Observability Applications list showing application status summary and list of applications" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   **Topology** — the service dependency map for the application. When a parent application is enabled, an **Application Service** node is shown.
-   **Transactions** — a transaction status summary, a performance and comparison graph, and the top 10 failed or slow transactions.
-   **Infrastructure/Services** — anomaly graphs for the **Host**, **Application Server**, and **Database Server**, plus event volume.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p012_01-r1.png" alt="Application Summary Topology tab showing the service dependency map" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p013_01-r1.png" alt="Application Summary Transactions tab showing transaction summary, performance graph and top 10 requests" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p013_02-r1.png" alt="Infra-Services tab showing Host, Application Server and Database Server anomaly graphs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For how these health views map to the classic UI, see [Check application health across interfaces](application-health-across-interfaces.md) and [Viewing Service Details](service-details/index.md).

## Transaction Monitoring {#transaction-monitoring}

From the left bar, click the **graph** icon and choose **Transaction Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p014_01.png" alt="Transaction Monitoring Request screen with the graph icon menu showing Applications and Transaction Monitoring" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The trace view has four regions:

1.  **Filter tabs** — narrow by service, status, instance, and transaction.
2.  **Trace TimeLine** — the timeline for the selected signals.
3.  **List of traces** — the traces for the selected application.
4.  **Service &amp; Operations** — a detailed breakdown of the selected signal.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p014_02-r1.png" alt="Transaction Monitoring details with filter tabs, Trace TimeLine, list of traces and Service and operations" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click a service in the timeline to fetch its detail. Timeline entries and the bug icon are color-coded — **orange** for an Early Warning signal, **red** for a Problem signal, and **green** for a healthy event. Under each signal, the **Tags**, **Processes**, and **Logs** data are shown. Use the slider to collapse the side bar and Trace TimeLine for a wider view.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p015_01-r1.png" alt="Transaction Monitoring Trace TimeLine showing service traces with orange and red signals" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For what transaction tracing captures and how it is configured, see [Investigate a transaction](user-guide-transaction-monitoring.md) and [HEAL APM Transaction Monitoring](heal-apm-transaction-monitoring.md).

## Incidents {#incidents}

Click the **Incidents** icon in the left bar to open the incident list, with summary cards for **Open**, **Closed**, **Upgraded** and **Downgraded** incidents. Click an **Incident ID** to open its details. The closed Early Warning layout described in Incident Details shows **Impacted Entities**, **Category Wise Anomalies**, **Root Cause**, a dependency map and **Sequence of events**. Additional investigation tools depend on the deployment and available data; see [Incident Details](incident-details.md) for the procedure and its scope.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p016_01-r1.png" alt="Incidents list screen with service and duration selectors, incident summary and list of incidents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption data-heal-recheck="tour-incident-screenshot">Earlier incident-list illustration showing Open, Closed and Upgraded cards and historical severity labels. The list described here also includes Downgraded; follow the labels on your current screen.</figcaption></figure>

Read more: [Incident Details](incident-details.md) · [Event Correlation](event-correlation.md) · [Root Cause Analysis](root-cause-analysis.md).

## Gen AI Assistant (HEAL Chatbot) {#gen-ai-assistant-heal-chatbot}

On an incident detail page, open the **HEAL Chatbot** from the assistant section to ask natural-language questions about the incident — answers draw on its correlated events and root-cause context.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p028_02-r1.png" alt="Heal ChatBot panel showing the welcome message, suggested query chips, and the Ask me anything input box" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Read more: [Gen AI Assistant (HEAL Chatbot)](gen-ai-assistant-heal-chatbot.md); for setup, the [GenAI Integration Guide](heal-aiops-installation-and-configuration/index.md).

## Capacity Planning {#capacity-planning}

Open **Ai Analysis** (the person icon) in the left bar. Its menu has two pages, shown under the heading **Capacity Planning**: **Capacity Trend** — historical transaction volumes and behavior KPIs; and **Capacity Forecasting** — growth-plan or MLE-driven projections, with the forecast **heat map** of per-metric results.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p029_02.png" alt="Capacity Trend transaction count graph for a sample service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Read more: [Viewing Capacity Trend](viewing-capacity-trend.md) · [Generating a Capacity Forecast](generating-capacity-forecast.md) · [Read the Forecasting Result heat map](cfg-kpi-in-heat-map.md).

## Command Center {#command-center}

Open **Command Center** in the new HEAL UI's left navigation. It holds seven screens: **Prime Dashboard**, **API Stats (trace level)**, **Runtime Dashboard**, **Component Metrics**, **External API Stats**, **API Stats** and **External API Traces**.

**Prime Dashboard** appears only after an administrator enables it. See [Show Prime Dashboard](configure-external-dashboards.md#show-prime-dashboard).

This tour names the screens. Detailed procedures for them are not yet covered here.

## Control Center {#control-center}

Open **Control Center** from the left navigation. Use **System Settings** to manage accounts and their anomaly settings, **Topology** to manage applications, services and connections, and **Monitoring** to configure thresholds and service anomaly settings.

![Control Center: System Settings](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-07.png)

See [Control Center Overview](control-center-overview.md) for the configuration task map and links to account, topology and threshold procedures.

## External Dashboards {#external-dashboards}

Point to **External Dashboard** (a box with an arrow) in the left navigation to open other consoles inside HEAL, such as Control Center, Keycloak and Grafana dashboards. See [Opening External Dashboards](opening-external-dashboards.md).

Next

-   [Navigating to the HEAL UI](navigating-to-the-heal-ui.md) — sign in and find your way around.
-   [HEAL AIOps Overview](heal-aiops/index.md) — the detection and correlation behind these views.
-   [Incident Details](incident-details.md) — read an incident end to end.
