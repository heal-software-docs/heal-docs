---
title: "BMC"
description: "Set up UTP to create BMC tickets from HEAL signals."
heal_count: 6
---

The Unified Ticketing Plugin (UTP) creates tickets in BMC for HEAL signals. UTP is part of the A1EventHandler framework, and it brings the ticketing plugins of all supported tools together in one plugin.

-   UTP raises tickets for Lead signals (Early Warning and Problem) and Info signals.
-   UTP raises tickets only for whitelisted applications, services, and KPIs.
-   UTP creates tickets according to the suppression interval. Suppression set at service level takes priority.

From HEAL v2.4.2, HEAL can also send the anomalies of selected KPIs to BMC as ITSM events. HEAL creates an ITSM event in BMC when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes. HEAL does this only for the KPIs that you map. See [BMC — Configuring the ITSM Anomaly Life Cycle](../bmc-itsm-anomaly-life-cycle.md).

The pages below describe how to set up the integration.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>6 articles</span></div><div class="heal-category-links"><a href="../setting-up-bmc/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Setting Up BMC</span></a><a href="../configurations-for-plugin/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>BMC — Configurations for Plugin</span></a><a href="../whitelisting-applications-services-and-kpis/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>BMC — Whitelisting Applications, Services, and KPIs</span></a><a href="../data-template-usage/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>BMC — Data Template Usage</span></a><a href="../populate-the-hostname-in-events/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>BMC — Populate the Hostname in Events</span></a><a href="../bmc-itsm-anomaly-life-cycle/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>BMC — Configuring the ITSM Anomaly Life Cycle</span></a></div></section></nav>
