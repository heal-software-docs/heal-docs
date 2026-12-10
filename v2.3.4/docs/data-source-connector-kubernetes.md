---
title: "Kubernetes Connector"
description: "Understand how the HEAL Kubernetes Connector collects configured Kubernetes and Prometheus KPIs."
reading_time: 1
updated: "Jul 15, 2026"
updated_iso: "2026-07-15T00:00:00.000Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b8b6d6de-4eae-4e87-a20f-7b6b46282932"
---

The Kubernetes Connector integrates supported Kubernetes and Prometheus telemetry with HEAL.

## What HEAL collects {#what-heal-collects}

-   Configured pod, host, and component KPIs exposed through the documented Kubernetes and Prometheus sources.
-   Mapped telemetry selected by the connector configuration.

## When to use it {#when-to-use-it}

Use this connector when Kubernetes workload and infrastructure KPIs must be viewed and analyzed in HEAL.

## Scope and boundaries {#scope-and-boundaries}

-   Available KPIs depend on reachable endpoints, permissions, queries, mappings, and the HEAL release.
-   Configuring this connector is distinct from installing HEAL or deploying HEAL agents in Kubernetes or OpenShift.
-   This capability page does not replace endpoint, certificate, adapter, mapping, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../kubernetes-connector/">Open the Kubernetes Connector guide</a>.</p></div>
