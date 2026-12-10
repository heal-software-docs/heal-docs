---
title: "Application Summary"
description: "Drill into one application's health, connected services, transactions, and active problems."
reading_time: 6
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.218Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b94c8290-2557-43b2-a08b-ed5de1255d48"
---

**Classic HEAL UI** · For the left-navigation interface, use [Check application health](application-health-across-interfaces.md).

The **Application Summary** shows the health of one application: the services it talks to, the transactions flowing in and out, and any active problems or early warnings. It is the drill-down from the [Application Health Dashboard](viewing-application-health.md).

Click any application pod on the dashboard to open its Application Summary. The Service Dependency Map (SDM) for that application loads with data for the current date and time.

## What you can do here {#what-you-can-do-here}

-   Watch application health and performance on one screen.
-   Read the Service Dependency Map, with external entities, services, and adjacent applications.
-   Read service health from event capsules at a glance.
-   Open active problems, early warnings, and capacity forecasts.
-   Search inbound and outbound transactions, customize the layout, and review historical data.

## What's on the screen {#what-s-on-the-screen}

![HEAL Application Summary screen](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2f530fe5b1_47203c95b394.png)

**1\. External entity.** An external user or service that starts a transaction in the application.

**2\. Entry-point service.** The service that takes the request from the external source, whether HEAL monitors it or not. An application can have several entry-point services, and one entry-point service can be shared across applications.

**3\. Adjacent application.** A related application one hop away. Click any adjacent application you have access to and its own Service Dependency Map opens.

**4\. Restricted application.** An application your role cannot open.

**5\. Inbound traffic indicator.** Marks a service receiving requests or data from an external source.

**6\. Host and component instances.** The total count of host and component instances behind a service.

**7\. Event capsules.** Each service shows a two-part capsule — left half is workload KPI health, right half is behavior KPI health. See [Reading event capsules](#capsules) below.

**8\. Problems.** Count, IDs, and descriptions of active problems at any severity level — Critical, Warning or Low — in the selected time range. Click any problem to open it in the [Signals tab](signals-list/index.md).

**9\. Early warnings.** Count, IDs, and descriptions of active early warnings. Click any to open it in the Signals tab.

**10\. View Capacity Heat Map.** Open transaction trends to find growth patterns and the workload mixes causing the most anomalies. See [Viewing Capacity Heat Map](viewing-capacity-heat-map.md).

**11\. Generate Capacity Forecast.** Build a trend-forecast report from the growth pattern of transactions over the selected period. See [Generating Capacity Forecast](generating-capacity-forecast.md).

**12\. Maintenance service count.** Number of services currently under maintenance. See [Services under maintenance](#maintenance) below.

**13\. SDM toolbar.** The Service Dependency Map auto-discovers hosts and services to draw a real-time picture of the application. The toolbar lets you:

-   Fit the SDM to the page after zooming.
-   Search by service name (full or partial).
-   Save the layout.

**14\. Historical data selection.** Pick a date, time, and time zone to look at past performance. The screen shows the last 30 minutes of data relative to that timestamp.

**15\. Inbound(s).** Transactions hitting the entry-point services. See [Inbound and outbound transactions](#traffic).

**16\. Outbound(s).** Transactions leaving the application.

## <span id="capsules"></span>Reading event capsules {#reading-event-capsules}

Each service shows a two-part capsule. The left half is workload KPI health and the right half is behavior KPI health:

| Color | Meaning |
| --- | --- |
| **Green** | No events on the service. |
| **Red** | Events on the service. |
| **Gray** | The service is not being monitored. |

The two halves are colored independently, so a service can show one workload state and a different behavior state. These capsule colors indicate the event state shown by this dashboard; they do not assign a Low, Warning or Critical signal severity. Event counts and a signal's **Anomaly Count** measure different things. Open the related report to read its severity and anomaly timeline. Worked example:

**Example.** Problem **P1** has 5 events — 3 on service **S1** (1 workload, 2 behavior) and 2 on service **S2** (both behavior). **S1** shows both capsule halves red. **S2** shows the workload half green and the behavior half red. The icon inside the service circle keeps its own color regardless of the capsule.

## <span id="maintenance"></span>Services under maintenance {#services-under-maintenance}

Services under maintenance show a `UM` icon in the SDM. Maintenance can be applied two ways:

-   **Scheduled.** The whole service is put under maintenance.
-   **Ad hoc.** Only specific instances of a service are put under maintenance. The `UM` icon appears next to those instances.

![Service instances under maintenance](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ad9ce274d8_7c6948b6429d.png)

Long service names are truncated with a trailing ellipsis. Hover the short name to see the full name and its component and host instance counts.

## <span id="traffic"></span>Inbound and outbound transactions {#inbound-and-outbound-transactions}

![Inbound and outbound transactions](https://docs.healsoftware.ai/v2.4.1/assets/media/id_68b19fbb59_4ee992c34ba3.png)

The **Inbound(s)** and **Outbound(s)** panes show data flowing in and out of the application. Both display the last 30 minutes.

-   **Inbound(s).** Entry-point services receiving traffic for this application. The service is the destination for those transactions.
-   **Outbound(s).** Entry-point services of adjacent applications that the in-focus application talks to. The service is the source for those transactions.

### Search and sort {#search-and-sort}

-   Click the search icon to filter inbound or outbound services by full or partial name.
-   Inbound and outbound services sort by descending total volume.

![Search inbound or outbound services](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b7ba2007b8_d5a9b5abf607.png)

### Transaction states {#transaction-states}

Click a service name to list its transactions. The list shows up to five transactions — those with events (shown in red) first, then normal transactions. If none have events, five normal transactions are shown. Each transaction falls into one of five states:

| State | Definition |
| --- | --- |
| **Success** | HTTP status 1xx–3xx, with no errors or exceptions. |
| **Slow** | Successful transactions that miss the response-time threshold. |
| **Failed** | HTTP status 4xx–5xx, or any error or exception. |
| **Timed Out** | The session timed out, or the request or response is incomplete. |
| **Unknown** | The request started but the connection closed before a response. |

A colored strip on the left of the service-name box summarizes the service's transactions. The priority order is red, then amber, then green:

-   **Red.** The service has events or failed transactions.
-   **Amber.** The service has slow transactions. Slow transactions also show their average response time in amber.
-   **Green.** Everything is normal.

**Volume.** Shown for both the service and individual transactions.

**Average response time.** Across all transactions, in milliseconds.

### Show more transactions {#show-more-transactions}

-   **Show next.** Appears when a service has more than five transactions. Click to load five more.
-   **View All.** Opens the Workload Request Dashboard for the full list.
-   **Show less.** Collapses back to the first five.

Hover any service in the Inbound(s) pane to see which application it belongs to, or hover a transaction to see its workload metric counts. In the Outbound(s) pane, slow counts are amber and failed counts are red, and a red mark before a transaction name means it has events. Click the legend icon in Outbound(s) to see the legend.

Next

-   [Viewing Service Details](service-details/index.md) — drill into a single service.
-   [Viewing Application Health](viewing-application-health.md) — the Application Health Dashboard.
-   [Service Tab Overview](services-tab/index.md) — the Services tab at a glance.
-   [About multi-level thresholds](mltg-about-multi-level-thresholds.md) — what Critical, Warning and Low mean.
