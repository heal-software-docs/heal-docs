---
title: "Using the Root Cause Walk"
description: "Trace a signal from the impacted service to its most likely root cause."
reading_time: 4
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T06:19:09.227Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d1e18496-95c0-4d08-9947-de5e12ca9397"
---

**Classic HEAL UI** · For HEAL UI incidents, see [Root Cause Analysis](root-cause-analysis.md).

Root cause analysis traces a performance problem back to the service most likely associated with it. The Root Cause Walk shows the path from the impacted service to the most likely root-cause service.

## What you can do here {#what-you-can-do-here}

-   **Identify the impacted service.** The service experiencing the slowdown (an end-user-facing service like a web app or an internal service like a database).
-   **Identify the most likely root-cause service.** The service causing the slowdown (a hardware failure, software bug, or network issue).
-   **View the walk.** The path from impacted to root cause service that shows how the slowdown spread.
-   **Get more information about the root cause.** Symptoms, impact, and the steps to fix it.
-   **Take corrective action.** Fix the cause and prevent recurrence.

## Open the Root Cause Walk {#open-the-root-cause-walk}

**1\. Open the Signals tab.** See [Navigating the Signals Tab](signals-list/index.md).

**2\. Click the signal ID** you want to investigate, or click the link in an email notification.

**3\. Review the root-cause service and service map in the report.** Where the report presents a **Root Cause Walk** tab, open it to inspect that walk.

![Root Cause Walk view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_58d71f03d5_cb5ffcd2fead.png)

## What’s on the screen {#what-s-on-the-screen}

**1\. Root cause service.** The service responsible for the signal.

**2\. Service.** Click any service to open its Service Details screen.

**3\. Red dot.** A red dot above the service circle marks a service with events.

**4\. Yellow message icon.** Click to see the top three events on a service, ranked by relevance score. See *Event ranking* below.

**5\. Show Callouts.** Switch on to display the top three load or behavior events for every service in the walk.

**6\. Zoom to fit.** Resize the Service Dependency Map to fit the page after zooming.

**7\. Download.** Export the map as a PNG.

**8\. Help.** Open the legend that explains the symbols and colors.

**9\. Zoom in / Zoom out.** Zoom to focus on details or zoom out for a wider view.

If the report displays **No Service Dependency Map Found**, use its available Timeline evidence and confirm the service topology. A missing map does not mean there is no anomaly.

## Reading the walk {#reading-the-walk}

The Root Cause Walk highlights:

-   Both the most likely root-cause service and the impacted service.
-   The path toward an entry-point service that may be affected.
-   Services along that path (and their events) included in the timeline, highlighted in orange.

Click any service to open its Service Details screen.

**Access note.** You can only open services that belong to applications assigned to your profile.

The walk also drives signal generation:

-   Affected services along the direct path of the original service get added to the existing signal.
-   Affected services off the direct path create a new signal.

## Event ranking {#event-ranking}

HEAL ranks events by relevance so IT teams can spot the most critical issues first. Events are shown in descending relevance order.

Relevance combines three machine-learned scores — **significance** (the event’s weight within the incident), **impact** (how likely the event is to cause an incident), and **interestingness** (how unusual the event is for this problem) — into a single ranking that HEAL sharpens over time.

## Show top service events {#show-top-service-events}

**1\. Click the yellow message icon** on a service to see the top three events for that service ranked by relevance.

![Service event callouts](https://docs.healsoftware.ai/v2.4.1/assets/media/id_70afabd417_08efea2b999b.png)

**2\. Switch on Show Callouts** to display the top three events for every service in the walk.

Each callout includes:

-   The top three events on the service. They can be load, behavior, or a mix.
-   The KPI name with the highest relevance score, shown above the events. Click the KPI name to open Service Details.
-   A red up or down arrow next to the KPI name. Up means the upper threshold was breached, down means the lower threshold.
-   A zoom button to open the forensic details for that service. See [Viewing Forensics](viewing-forensics.md).

## Highlight service connections {#highlight-service-connections}

Hover over any service circle to highlight its inbound and outbound links.

## Legend {#legend}

Click **Help** to see the symbols and colors used in the walk.

![Root Cause Walk legend](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b6568318db_b4b8802a2d97.png)

-   **Entry point service.** The service where transactions begin.
-   **Behavior events.** Unusual activity or anomalies on a service.
-   **Root cause service.** The service responsible for the signal.
-   **Request violated.** A service where a request crossed a threshold.
-   **Path leads to root cause.** Marks the path to the most likely root-cause service.
-   **External service.** A service outside the application that interacts with it.
-   **Service not part of root cause path.** A service not on the direct path to the root cause.

Next

-   [How Root Cause Analysis Works](root-cause-analysis.md) — the AIOps engine behind the walk.
-   [View Solution Recommendation](view-solution-recommendation.md) — suggested fixes for the root cause.
-   [View ML Insights](view-ml-insights.md) — top metrics inside a signal.
-   [View Problem Report](view-problem-report.md) — open one Problem.
