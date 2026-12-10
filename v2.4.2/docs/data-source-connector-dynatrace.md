---
title: "Dynatrace Connector"
description: "How the Dynatrace Connector ingests configured observability data into HEAL."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.707Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6ba13fbb-06cc-4180-b937-8c3da4627995"
---

The Dynatrace Connector integrates configured Dynatrace observability data with HEAL through the supported API and adapter workflow.

## What HEAL collects {#what-heal-collects}

-   Configured Dynatrace KPIs and transaction-related data.
-   Where enabled by the documented connector chains, mapped event and topology information.

## When to use it {#when-to-use-it}

Use this connector when selected Dynatrace data must be correlated and analyzed within HEAL.

## Scope and boundaries {#scope-and-boundaries}

-   The connector does not mirror every item available in Dynatrace.
-   Available data depends on API permissions, configured chains, queries, mappings, and the HEAL release.
-   This capability page does not replace token, endpoint, scheduler, mapping, deployment, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../dynatrace-connector/">Open the Dynatrace Connector guide</a>.</p></div>
