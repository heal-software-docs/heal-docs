---
title: "Dynatrace Connector"
description: "Connect Dynatrace to HEAL to ingest application KPIs and transaction data through supported APIs."
heal_count: 5
---

The purpose of the Dynatrace Connector is to fetch the KPIs and transaction data from Dynatrace APIs and push them to HEAL. The HEAL KPIs Adapter does the transformation of the data and loads it into HEAL. Metrics can be response time, CPU time, etc. Transactions are related to Dynatrace events. As per Dynatrace’s monitoring and observability framework, the following chains represent interconnected layers of data that Dynatrace correlates to provide observability and context-aware details:

1.  **Events Chain:** Detects signal anomalies across the environment.
2.  **KPI Chain:** Tracks predefined performance metrics of Dynatrace health.
3.  **Topology Chain:** Detected affected components.
4.  **Transaction Chain:** traces end-to-end user transactions across distributed systems.
    
    This guide describes how to set up, configure, validate, and operate the Dynatrace connector for HEAL using the procedures, SQL references, API checks, Redis keys, and RabbitMQ.​ It standardises critical fixes such as scheduler arguments, metric query templates, account mappings, and event/KPI mappings to ensure reliable data ingestion for KPIs, transactions, topology, and events.​


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>5 articles</span></div><div class="heal-category-links"><a href="../dynatrace-tables/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Dynatrace Tables</span></a><a href="../dynatrace-connector-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Dynatrace Connector — Prerequisites</span></a><a href="../setting-up-dynatrace-connector/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Setting Up Dynatrace Connector</span></a><a href="../configuring-dynatrace-connector/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Configuring Dynatrace Connector</span></a><a href="../post-configurations/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Post Configurations</span></a></div></section></nav>
