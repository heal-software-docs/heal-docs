---
title: "SMAX Integration (UTP)"
description: "Connect eligible HEAL signals with supported SMAX ticket workflows via the UTP."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T07:24:01.425Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "970accaf-5528-44bb-90e0-8e1cb30bed8f"
---

The SMAX UTP integration connects eligible HEAL signals with supported SMAX ticket workflows.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped ticket fields to SMAX so that supported ticket create and update actions can occur in the external workflow.

## When to use it {#when-to-use-it}

Use this integration when operations teams manage work in SMAX and need eligible HEAL signals represented in that queue.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Ticket creation, subsequent updates, suppression, and any status or closure behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../smax/">Open the SMAX UTP guide</a>.</p></div>
