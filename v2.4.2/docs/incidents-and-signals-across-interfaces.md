---
title: "Incidents and signals across interfaces"
description: "Choose the Incidents or Signals workflow and distinguish type, severity, status, event counts and anomaly counts."
reading_time: 3
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T06:00:51.256Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d930c7d9-5839-44e2-bfb4-bdbbc4118736"
---

The HEAL left-navigation interface provides **Incidents**; the classic interface provides **Signals**. Both are investigation entry points. Their documented screens use different fields, counts and navigation, so establish the record and scope before comparing them.

## Open the investigation {#open-the-investigation}

| Interface | Documented procedure | Continue with |
| --- | --- | --- |
| HEAL UI with left navigation | Open Incidents, pick Application, then narrow the list with Service, Type, Status and Severity. Set the date range at the top right, then select an Incident ID. | [Incident Details](incident-details.md) |
| Classic HEAL UI | Open Signals. Check account, time range and time zone. Select Lead Signals for Problems/Early Warnings, or Info Signals. Open a signal ID for its report; use Total Events in Info Signals for its event list. | [Using the Signals List](navigating-signal-tab-what-you-can-do-here.md) |

## Read the fields separately {#read-the-fields-separately}

| Field | What the current documentation establishes | How to compare |
| --- | --- | --- |
| Type | The Incidents list has a Type filter. The Incident Details guide covers a closed Early Warning; it does not describe Problem detail fields. The classic Signals guide describes Problem, Early Warning and Info, with a Problem affecting user-facing transactions and an Early Warning indicating abnormal service behavior before the entry-point transaction is affected. | Use the displayed type and investigate its supporting evidence. |
| Severity | The Incidents list has a Severity filter. The closed Early Warning header described in Incident Details does not include a Severity field. This page does not confirm the incident filter’s options or whether they match classic signal severity. The Signals guide documents Low, Warning and Critical separately from Type and Status. | Read severity where displayed. Do not derive it from a pod color, event count or incident type. |
| Status | The Incidents list has Open, Closed, Upgraded and Downgraded summary cards; the closed Early Warning layout described in Incident Details shows Closed in its Status field. Signals documents Open, Upgraded, Downgraded and Closed for lead signals. Event Correlation views use ACTIVE/CLOSED filters. | Use the field and status vocabulary on that screen; do not assume every view exposes every status. |
| Counts | Lead Signals Anomaly Count counts correlated anomalies; Info Signals Total Events counts events. The closed Early Warning layout described in Incident Details shows Category Wise Anomalies; its documented header does not include a total event count. Event Correlation has event and incident counts. | Compare counts with the same meaning, scope and time window. An anomaly can have multiple timeline events. |
| Identifiers and time | The screens expose an Incident ID or Signal ID and their own timestamps. | Confirm the application/service and overlapping time period. Do not assume that the identifiers or record groupings are the same in both interfaces. |

## Follow the evidence {#follow-the-evidence}

1.  Record the application or service, selected time range, time zone, displayed identifier, type where shown, and status.
2.  In the classic report, inspect the Timeline and contributing anomalies using [Reading an Anomaly](reading-an-anomaly.md). Read closure reasons before treating Closed as recovery.
3.  For the closed Early Warning layout described in Incident Details, review impacted entities, Category Wise Anomalies, related incidents, the available Root Cause and dependency map, and the Sequence of events chart. For the Root Cause and the Event Graph, see [Root Cause Analysis](root-cause-analysis.md) and [Event Correlation](event-correlation.md).
4.  When needed, inspect the related [forensic evidence](viewing-forensics.md) or [captured transaction](user-guide-transaction-monitoring.md). Follow the procedure for the destination screen.
5.  If **RCA Assist** is available on the incident page, open the [HEAL Chatbot](gen-ai-assistant-heal-chatbot.md) for incident-scoped questions. The assistant requires its optional module to be enabled; assess its answers against the incident evidence.

Shared concepts are explained in [Signals &amp; Events](user-guide-signals-events.md). A single violating KPI reading is different from an anomaly or a correlated signal. Closing one anomaly does not mean all related anomalies have closed.

## When another view is needed {#when-another-view-is-needed}

Open the documented destination through the access supplied for your deployment. Recheck account/application, service, time window and time zone. If identifiers, totals or statuses differ, first check their definitions and scope; matching names alone do not mean the records match.
