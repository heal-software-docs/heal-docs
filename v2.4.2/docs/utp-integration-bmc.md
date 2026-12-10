---
title: "BMC Integration (UTP)"
description: "How UTP creates BMC tickets from HEAL signals."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.255Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "956e71a5-ed6e-4a8a-8fe3-f292220de4ca"
---

The BMC integration of the Unified Ticketing Plugin (UTP) creates tickets in BMC for HEAL signals, so your operations team can work on them in BMC.

## What HEAL sends {#what-heal-sends}

HEAL sends the signal details that the data template of BMC maps to ticket fields.

From HEAL v2.4.2, HEAL can also send the anomalies of selected KPIs to BMC as ITSM events. HEAL creates an ITSM event in BMC when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes.

## Scope {#scope}

-   UTP is part of the A1EventHandler framework.
-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.
-   From HEAL v2.4.2, HEAL creates ITSM events for anomalies only for the KPIs that you map. The mapping table has no entries by default. For the configuration, see [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md).

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Open the <a href="../bmc/">BMC setup guide</a>.</p></div>
