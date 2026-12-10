---
title: "SAP Connector"
description: "Bring configured SAP workload and application KPIs into HEAL."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.529Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "40b16614-633a-4204-843e-4d98e452be7f"
---

The SAP Connector integrates supported SAP application data with HEAL. It uses the documented SAP connection and adapter workflow to retrieve configured workload and performance information, transform it, and send it to HEAL.

## What HEAL collects {#what-heal-collects}

-   Configured SAP workload and application KPIs, including documented response-time and CPU-related measures.
-   Configured SAP event and transaction-related data processed by the connector KPI and transaction chains.

## When to use it {#when-to-use-it}

Use this connector when SAP operational data must be analyzed in HEAL alongside telemetry from other monitored services.

## Scope and boundaries {#scope-and-boundaries}

-   Available data depends on the configured SAP functions, mappings, permissions, and HEAL release.
-   SAP transaction-related data is not the same as HTTP distributed tracing.
-   This capability page does not replace SAP account, connector, certificate, mapping, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../sap-connector/">Open the SAP Connector guide</a>.</p></div>
