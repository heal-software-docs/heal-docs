---
title: "PagerDuty Integration (UTP)"
description: "How UTP creates PagerDuty tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.317Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "71dc106b-6652-4e91-af5f-b53d0cbf0314"
---

The PagerDuty integration of the Unified Ticketing Plugin (UTP) creates tickets in PagerDuty for HEAL signals, so your operations team can work on them in PagerDuty.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of PagerDuty maps to ticket fields.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../pagerduty/">PagerDuty setup guide</a>.</p></div>
