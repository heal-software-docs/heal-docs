---
title: "AppDynamics Connector"
description: "Pull configured KPIs and transaction data from AppDynamics into HEAL."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.587Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "307b310b-9811-40b2-a401-3285204fcec9"
---

The AppDynamics Connector integrates configured application and instance KPIs and transaction-related data from AppDynamics with HEAL.

## What HEAL collects {#what-heal-collects}

-   Application and instance KPIs selected in the connector configuration.
-   Transaction-related and other mapped data retrieved through the documented AppDynamics API workflow.

## When to use it {#when-to-use-it}

Use this connector when selected AppDynamics KPIs must be analyzed in HEAL alongside other telemetry.

## Scope and boundaries {#scope-and-boundaries}

-   The connector does not import every item available in AppDynamics.
-   Coverage depends on API access, configured applications, KPI mappings, and the HEAL release.
-   This capability page does not replace API-client, database, mapping, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../appdynamics-connector/">Open the AppDynamics Connector guide</a>.</p></div>
