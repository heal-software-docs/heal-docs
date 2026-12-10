---
title: "CA Service Desk Integration (UTP)"
description: "Send HEAL signals into CA Service Desk ticket workflows via UTP."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T07:24:01.468Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b9cb085c-489b-4801-b48a-ea35cea62758"
---

The CA Service Desk UTP integration connects eligible HEAL signals with supported CA Service Desk ticket workflows.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped ticket fields to CA Service Desk so that supported ticket create and update actions can occur in the external workflow.

## When to use it {#when-to-use-it}

Use this integration when operations teams manage work in CA Service Desk and need eligible HEAL signals represented in that queue.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Ticket creation, subsequent updates, suppression, and any status or closure behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../ca-service-desk/">Open the CA Service Desk UTP guide</a>.</p></div>
