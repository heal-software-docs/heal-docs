---
title: "Unified Ticketing Plugin (UTP) Overview"
description: "How HEAL raises tickets in your ITSM tool from correlated signals."
reading_time: 3
updated: "Sep 1, 2026"
updated_iso: "2026-09-01T05:36:37.543Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2381775b-993f-410c-a7c8-f873b5a4f8e4"
---

The Unified Ticketing Plugin (UTP) connects HEAL to the IT Service Management (ITSM) tool your operations team already works in. When HEAL raises a signal, UTP can open a ticket in that tool and keep it updated, so the people on shift act from their existing queue instead of watching a second console.

## Why it exists {#why-it-exists}

Monitoring platforms and ticketing systems are usually operated by different teams. Without an integration, someone has to notice a HEAL signal and re-key it into the ticketing tool — which adds delay and loses context. UTP removes that manual step: the signal, and the context HEAL has already correlated for it, arrives in the ticket.

## What reaches a ticket {#what-reaches-a-ticket}

HEAL distinguishes two things:

-   An **event** is a recorded step in a KPI's breach of a threshold level — the breach opening, changing severity, or closing. A single KPI reading outside its expected range is a **violation**, not an event: the breach's first event is recorded once consecutive violations meet the level's configured persistence count.
-   A **signal** is a validated, correlated alert built from related events across the affected service path. A signal is what you act on.

UTP works at the signal level, so a ticket represents a correlated problem rather than one metric blip. The published workflow covers eligible **Lead** signals (Early Warning and Problem) and **Info** signals. HEAL sends the configured signal context and the mapped ticket fields; the provider mapping decides how those land in the destination tool.

## Supported ticketing tools {#supported-ticketing-tools}

| Ticketing tool | What the integration does |
| --- | --- |
| [BMC](utp-integration-bmc.md) | Create and update tickets from eligible HEAL signals |
| [ServiceNow](utp-integration-servicenow.md) | Create and update tickets from eligible HEAL signals |
| [CA Service Desk](utp-integration-ca-service-desk.md) | Create and update tickets from eligible HEAL signals |
| [ManageEngine](utp-integration-manageengine.md) | Create and update tickets from eligible HEAL signals |
| [PagerDuty](utp-integration-pagerduty.md) | Create and update tickets from eligible HEAL signals |
| [SMAX](utp-integration-smax.md) | Create and update tickets from eligible HEAL signals |

Open a provider page above for its capability summary, or the deployment guide linked from it for the setup procedure.

## How it fits together {#how-it-fits-together}

UTP is a plugin within the A1EventHandler framework — the HEAL service that acts on signals. Ticketing sits alongside the other ways HEAL can notify you rather than replacing them:

-   [Signal notifications](signal-notifications.md) deliver the alert to people by email or SMS.
-   UTP delivers it into a ticketing queue as a tracked work item.
-   [Multi-level signal escalation](multi-level-signal-escalation.md) governs how an unaddressed signal is escalated over time.

## What you control {#what-you-control}

-   **Which work is in scope.** Only whitelisted applications, services, and KPIs take part, so you can start with one critical service and widen later.
-   **Which signals raise tickets.** Ticket creation is switched on per deployment, and repeat signals can be suppressed so a recurring condition does not create duplicate tickets.
-   **What the ticket contains.** Field mapping and templates decide which signal context is written into the destination tool.

## Things to know before you plan a rollout {#things-to-know-before-you-plan-a-rollout}

-   Ticket creation, updates, suppression, and any status or closure behaviour depend on the configured provider mapping and the installed HEAL release.
-   Each provider needs an account HEAL can authenticate as, and network access from the HEAL deployment to the ticketing tool — through a proxy if required.
-   Credentials are stored encrypted, never in plain text.

<div class="admonition info"><p class="admonition-title">Setting it up</p><p>This page describes the capability. Deployment, credentials, templates, whitelisting, and validation are covered in the per-provider guides under <strong>Install &amp; Upgrade &gt; ITSM &amp; Ticketing Integrations (UTP)</strong>.</p></div>
