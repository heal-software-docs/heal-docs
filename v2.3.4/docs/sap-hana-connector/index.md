---
title: "SAP HANA Connector"
description: "Connect SAP HANA to HEAL to collect database KPIs for monitoring and analysis."
heal_count: 4
---

The SAP HANA (High-Performance Analytic Appliance) is a multi-model database that stores data in its memory instead of keeping it on a disk.

The purpose of the HEAL HANA Connector is to fetch the KPIs from the HANA DB server, and this adapter transforms the data and loads it to HEAL.

The SAP HANA Adapter (**Sap-Hana-Adapter/**) is a Java-based ETL module that connects to a SAP HANA database instance via JDBC, executes a set of pre-configured SQL queries against HANA system monitoring views, and extracts performance KPIs. These KPIs are transformed and pushed to the Heal platform via gRPC.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>4 articles</span></div><div class="heal-category-links"><a href="../sap-hana-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>SAP HANA Prerequisites</span></a><a href="../setting-up-sap-hana-connector/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Setting Up SAP HANA Connector</span></a><a href="../configuring-sap-hana-connector/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Configuring SAP HANA Connector</span></a><a href="../sap-hana-connector-kpi-details/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>KPI Details</span></a></div></section></nav>
