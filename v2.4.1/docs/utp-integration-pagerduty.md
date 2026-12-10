---
title: "PagerDuty Integration (UTP)"
description: "Send HEAL signals into PagerDuty incident workflows via UTP."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.400Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "17cc6258-0ea8-4343-ab15-0244ff7e1548"
---

The PagerDuty UTP integration connects eligible HEAL signals with a supported PagerDuty incident workflow.

## What HEAL exchanges {#what-heal-exchanges}

HEAL sends configured signal context and mapped incident fields to PagerDuty so that actionable incidents can enter the external on-call workflow.

## When to use it {#when-to-use-it}

Use this integration when response teams coordinate incidents in PagerDuty and need eligible HEAL signals routed into that process.

## Scope and boundaries {#scope-and-boundaries}

-   UTP is part of the A1Eventhandler framework; the published workflow covers eligible Lead (Early Warning and Problem) and Info signals, subject to the installed HEAL release and configuration.
-   Only eligible, whitelisted applications, services, and KPIs participate.
-   Incident creation, suppression, and field behavior depend on the configured provider mapping and supported HEAL release.
-   This capability page does not replace credentials, templates, whitelisting, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../pagerduty/">Open the PagerDuty UTP guide</a>.</p></div>
