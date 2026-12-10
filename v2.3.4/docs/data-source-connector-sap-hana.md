---
title: "SAP HANA Connector"
description: "How the SAP HANA Connector collects configured database KPIs into HEAL."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.050Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d8b300a4-b342-4dbc-a992-2604929df836"
---

The SAP HANA Connector integrates supported database performance data with HEAL. The documented adapter connects to SAP HANA, runs configured monitoring queries, transforms the results, and sends the resulting KPIs to HEAL.

## What HEAL collects {#what-heal-collects}

-   Configured performance KPIs from supported SAP HANA monitoring views.
-   Out-of-box or approved custom KPIs defined by the connector configuration.

## When to use it {#when-to-use-it}

Use this connector when SAP HANA database behavior must be monitored and analyzed in HEAL.

## Scope and boundaries {#scope-and-boundaries}

-   The collected KPI set depends on configured queries, mappings, database permissions, and the HEAL release.
-   This connector covers SAP HANA database monitoring; it does not replace the SAP application connector.
-   This capability page does not replace database-account, certificate, query, mapping, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../sap-hana-connector/">Open the SAP HANA Connector guide</a>.</p></div>
