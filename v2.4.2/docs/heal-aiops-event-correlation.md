---
title: "Event Correlation"
description: "How HEAL groups related alerts and anomalies into incidents."
reading_time: 1
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.377Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "37b3a845-a40c-489d-95c5-ca43368e1cba"
---

Event Correlation links related alerts and anomalies into one actionable incident. HEAL correlates events across metrics, logs and traces, so teams see a handful of meaningful incidents instead of raw events.

## What makes events correlate {#what-makes-events-correlate}

-   **Topology adjacency.** Events on services connected in the [Service Dependency Map](heal-apm-service-dependency-map.md) are more likely to be grouped.
-   **Time-window proximity.** Events that fire close together in time are candidates for the same incident.
-   **KPI-pattern similarity.** Anomalies that deviate in similar ways strengthen the correlation.
-   **Duplicate and low-impact suppression.** Repeats and negligible events are dropped before grouping.

## Where you see it {#where-you-see-it}

The Event Graph on the incident page shows the flow of every event linked to the incident.

Next

-   [Event Correlation](event-correlation.md) in the User Guide — the screens and steps.
