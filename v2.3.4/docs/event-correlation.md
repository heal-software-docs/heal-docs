---
title: "Event Correlation"
description: "How HEAL groups related alerts and anomalies into single actionable incidents."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.810Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f58efe40-59fd-48bf-a510-1c4ec7d76def"
---

Event Correlation links related alerts and anomalies into one actionable incident. HEAL correlates events **across metrics, logs, and traces**, grouping them by pattern, topology, and telemetry so teams see a handful of meaningful incidents instead of drowning in raw events.

The result is less alert fatigue and a faster path to root cause: every correlated incident carries its full event story with it.

## How it works {#how-it-works}

-   HEAL continuously analyzes telemetry, anomalies, and KPI trends.
-   When patterns line up, events are stitched into a single **correlated incident**.
-   Duplicate, redundant, or low-impact events are filtered out automatically.
-   Incidents are shown in a **correlation graph** with event sequences and root cause paths.

The goal is meaningful incidents, not isolated alerts.

## What makes events correlate {#what-makes-events-correlate}

Four signals decide whether two events land in the same incident. Knowing them lets you predict — and sanity-check — how HEAL will group events:

-   **Topology adjacency.** Events on services that are connected in the [Service Dependency Map](heal-apm-service-dependency-map.md) are far more likely to be grouped than events on unrelated services.
-   **Time-window proximity.** Events that fire close together in time are candidates for the same incident; events far apart are not.
-   **KPI-pattern similarity.** Anomalies that deviate in similar ways — the same direction, shape, or behavior pattern — reinforce each other and strengthen the correlation.
-   **Duplicate and low-impact suppression.** Repeats of the same event and events with negligible impact are dropped before grouping, so they never inflate an incident.

If two events are topologically adjacent, close in time, and show similar KPI behavior, expect them in one incident. If any of those signals is missing, expect separate incidents.

## Use the Event Graph {#use-the-event-graph}

The Event Graph appears below the root cause summary on the incident page. It shows the flow of every event linked to that incident.

![Event Graph](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6bab311dbe_8f1503020cdb.png)

**Hover any node** to see the event description, KPI values, and event scores.

**Identify severity.** High-impact events are highlighted.

**View event sequence.** Track how anomalies evolved over time.

![Event Graph hover detail](https://docs.healsoftware.ai/v2.3.4/assets/media/id_4e15fd6139_691426ec8069.png)

## Expand the graph {#expand-the-graph}

**1\. Click the three dots** in the upper-right corner of the Event Graph.

**2\. Select Expand.**

**3\. The full graph opens** in a wide view.

![Expanded Event Graph](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ffdcba8951_74c1b7ece2d7.png)

Use the expanded graph to inspect long event chains and cross-service anomalies.

![Event Graph detail](https://docs.healsoftware.ai/v2.3.4/assets/media/id_89f3ce9ff9_04b8ee51ffe1.png)

Hover any node in the expanded graph to see the full correlation data for that event.

![Event Graph hover with full data](https://docs.healsoftware.ai/v2.3.4/assets/media/id_96a607b261_9a85c60b7257.png)

Next

-   [Incident Details](incident-details.md) — open one incident and read its full context.
-   [Root Cause Analysis](root-cause-analysis.md) — automated RCA on the correlated incident.
-   [Anomaly Detection (AD)](anomaly-detection-ad.md) — how HEAL spots the deviations that become events.
-   [Event Correlation Guide](heal-aiops-installation-guide-post-installation.md) — architecture, prerequisites, and setup (admins).
