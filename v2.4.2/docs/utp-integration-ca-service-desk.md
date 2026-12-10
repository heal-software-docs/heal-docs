---
title: "CA Service Desk Integration (UTP)"
description: "How UTP creates CA Service Desk tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.285Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "62daad87-10b9-4a36-a5a3-07ff5cc134c3"
---

The CA Service Desk integration of the Unified Ticketing Plugin (UTP) creates tickets in CA Service Desk for HEAL signals, so your operations team can work on them in CA Service Desk.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of CA Service Desk maps to ticket fields.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../ca-service-desk/">CA Service Desk setup guide</a>.</p></div>
