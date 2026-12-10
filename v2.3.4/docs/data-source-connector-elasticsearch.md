---
title: "Elasticsearch Connector"
description: "Map Elasticsearch index data to HEAL services and LogScan KPIs."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.334Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e257090b-15f9-496b-aa26-75e51b5972eb"
---

The Elasticsearch Connector uses the documented ETL chain to read configured index patterns and map selected source data to HEAL services and LogScan KPIs.

## What HEAL collects {#what-heal-collects}

-   Data matched by the configured Elasticsearch or OpenSearch index patterns.
-   Selected source KPIs mapped to HEAL LogScan KPIs and services.

## When to use it {#when-to-use-it}

Use this connector when KPI-relevant data in supported indexes must be transformed and associated with HEAL services.

## Scope and boundaries {#scope-and-boundaries}

-   This is a configured ETL and KPI-mapping workflow, not a general Elasticsearch administration or search guide.
-   Only configured indexes, workers, services, and mappings are processed.
-   This capability page does not replace worker, chain, index-pattern, KPI-mapping, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../elasticsearch-connector/">Open the Elasticsearch Connector guide</a>.</p></div>
