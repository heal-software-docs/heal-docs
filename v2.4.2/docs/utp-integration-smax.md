---
title: "SMAX Integration (UTP)"
description: "How UTP creates SMAX tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.334Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "63806349-8634-4a88-8e06-41e876bdff80"
---

The SMAX integration of the Unified Ticketing Plugin (UTP) creates tickets in SMAX for HEAL signals, so your operations team can work on them in SMAX.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of SMAX maps to ticket fields.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../smax/">SMAX setup guide</a>.</p></div>
