---
title: "ManageEngine Integration (UTP)"
description: "How UTP sends HEAL signal context to ManageEngine ticket workflows."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.338Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a2a5b1f4-8319-44be-b40d-d0b0a6d09ed2"
---

The ManageEngine UTP integration connects eligible HEAL signals with supported ManageEngine ticket workflows.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped ticket fields to ManageEngine so that supported ticket create and update actions can occur in the external workflow.

## When to use it {#when-to-use-it}

Use this integration when operations teams manage work in ManageEngine and need eligible HEAL signals represented in that queue.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Ticket creation, subsequent updates, suppression, and any status or closure behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../manageengine/">Open the ManageEngine UTP guide</a>.</p></div>
