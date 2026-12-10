---
title: "BMC Integration (UTP)"
description: "Connect HEAL signals to BMC ticket workflows through the Unified Ticketing Plugin."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.942Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7033be3f-2b4e-40ea-979d-82efe4431649"
---

The BMC UTP integration connects eligible HEAL signals with supported BMC ticket workflows.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped ticket fields to BMC so that supported ticket create and update actions can occur in the external workflow.

## When to use it {#when-to-use-it}

Use this integration when operations teams manage work in BMC and need eligible HEAL signals represented in that queue.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Ticket creation, subsequent updates, suppression, and any status or closure behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../bmc/">Open the BMC UTP guide</a>.</p></div>
