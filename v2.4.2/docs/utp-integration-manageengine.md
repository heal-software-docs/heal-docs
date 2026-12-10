---
title: "ManageEngine Integration (UTP)"
description: "How UTP creates ManageEngine tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.301Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1e47ed6e-86c4-4622-8796-6852c3838e95"
---

The ManageEngine integration of the Unified Ticketing Plugin (UTP) creates tickets in ManageEngine for HEAL signals, so your operations team can work on them in ManageEngine.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of ManageEngine maps to ticket fields.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.
-   A ticket can be updated or closed through the Work Log feature.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../manageengine/">ManageEngine setup guide</a>.</p></div>
