---
title: "Unified Ticketing Plugin (UTP) Overview"
description: "How HEAL raises tickets in your ITSM tool from correlated signals."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.241Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c26f5b72-0d6e-4460-bde6-93e499385bb1"
---

The Unified Ticketing Plugin (UTP) connects HEAL to the IT Service Management (ITSM) tool your operations team already works in. When HEAL raises a signal, UTP creates a ticket in that tool, so the people on shift act from their existing queue instead of watching a second console.

## Why it exists {#why-it-exists}

Monitoring platforms and ticketing systems are usually operated by different teams. Without an integration, someone has to notice a HEAL signal and re-key it into the ticketing tool — which adds delay and loses context. UTP removes that manual step: the signal, and the context HEAL has already correlated for it, arrives in the ticket.

## What reaches a ticket {#what-reaches-a-ticket}

HEAL distinguishes two things:

-   An **event** is a recorded step in a KPI's breach of a threshold level — the breach opening, changing severity, or closing. A single KPI reading outside its expected range is a **violation**, not an event: the breach's first event is recorded once consecutive violations meet the level's configured persistence count.
-   A **signal** is a validated, correlated alert built from related events across the affected service path. A signal is what you act on.

UTP works at the signal level, so a ticket represents a correlated problem rather than one metric blip. UTP raises tickets for **Lead** signals (Early Warning and Problem) and **Info** signals. HEAL sends the configured signal context and the mapped ticket fields; the provider mapping decides how those land in the destination tool.

From HEAL v2.4.2, the BMC integration can also work at the anomaly level. An anomaly is one breach of a KPI, from its opening event to its close event (see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md)). For the KPIs that you map, HEAL creates an ITSM event in BMC when the anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes. For the configuration, see [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md).

## Supported ticketing tools {#supported-ticketing-tools}

| Ticketing tool | Setup |
| --- | --- |
| [BMC](utp-integration-bmc.md) | [BMC setup guide](bmc/index.md) |
| [ServiceNow](utp-integration-servicenow.md) | [ServiceNow setup guide](servicenow/index.md) |
| [CA Service Desk](utp-integration-ca-service-desk.md) | [CA Service Desk setup guide](ca-service-desk/index.md) |
| [ManageEngine](utp-integration-manageengine.md) | [ManageEngine setup guide](manageengine/index.md) |
| [PagerDuty](utp-integration-pagerduty.md) | [PagerDuty setup guide](pagerduty/index.md) |
| [SMAX](utp-integration-smax.md) | [SMAX setup guide](smax/index.md) |

## How it fits together {#how-it-fits-together}

UTP is a plugin within the A1EventHandler framework — the HEAL service that acts on signals. Ticketing sits alongside the other ways HEAL can notify you rather than replacing them:

-   [Signal notifications](signal-notifications.md) deliver the alert to people by email or SMS.
-   UTP delivers it into a ticketing queue as a tracked work item.
-   [Multi-level signal escalation](multi-level-signal-escalation.md) governs how an unaddressed signal is escalated over time.

## What you control {#what-you-control}

-   **Which work is in scope.** Only whitelisted applications, services, and KPIs take part, so you can start with one critical service and widen later.
-   **When a ticket is raised.** UTP raises tickets for Lead and Info signals, according to the suppression interval, so a recurring condition does not create duplicate tickets. Suppression set at service level takes priority.
-   **What the ticket contains.** Field mapping and templates decide which signal context is written into the destination tool.

## Things to know before you plan a rollout {#things-to-know-before-you-plan-a-rollout}

-   How tickets are created, updated, suppressed, and closed depends on the settings and templates of each tool.
-   Each tool needs an account that HEAL can authenticate as, and network access from HEAL to the ticketing tool, through a proxy if required.
-   For BMC, ServiceNow, CA Service Desk, and SMAX, the password of the ticketing tool must be stored in encrypted form.

<div class="admonition info"><p class="admonition-title">Setting it up</p><p>The setup guide of each tool is in <a href="../itsm-ticketing-integrations-utp/">ITSM &amp; Ticketing Integrations (UTP)</a>, under Install &amp; Upgrade.</p></div>
