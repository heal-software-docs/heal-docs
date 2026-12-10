---
title: "Kubernetes Connector"
description: "Understand how the HEAL Kubernetes Connector collects configured Kubernetes and Prometheus KPIs."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.647Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1380d051-33de-4fc3-a913-5dd9682a8460"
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
