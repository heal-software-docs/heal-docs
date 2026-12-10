---
title: "ServiceNow Integration (UTP)"
description: "How the Unified Ticketing Plugin connects HEAL signals to ServiceNow ticket workflows."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.491Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8cca810c-d29c-4638-ae5f-33ac9d4e4341"
---

The ServiceNow UTP integration connects eligible HEAL signals with supported ServiceNow ticket workflows.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped ticket fields to ServiceNow so that supported ticket create and update actions can occur in the external workflow.

## When to use it {#when-to-use-it}

Use this integration when operations teams manage work in ServiceNow and need eligible HEAL signals represented in that queue.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Ticket creation, subsequent updates, suppression, and any status or closure behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../servicenow/">Open the ServiceNow UTP guide</a>.</p></div>
