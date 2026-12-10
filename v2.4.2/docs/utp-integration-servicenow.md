---
title: "ServiceNow Integration (UTP)"
description: "How UTP creates ServiceNow tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.270Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b3a78020-a59f-407f-857e-07b14f1db85a"
---

The ServiceNow integration of the Unified Ticketing Plugin (UTP) creates tickets in ServiceNow for HEAL signals, so your operations team can work on them in ServiceNow.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of ServiceNow maps to ticket fields.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../servicenow/">ServiceNow setup guide</a>.</p></div>
