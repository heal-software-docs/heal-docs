---
title: "AWS Connector"
description: "Bring configured CloudWatch metrics and mapped log-derived KPIs into HEAL."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.543Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a7baa9f6-82c9-4550-b5be-3c211ee0e3e8"
---

The AWS Connector integrates supported AWS CloudWatch monitoring data with HEAL.

## What HEAL collects {#what-heal-collects}

-   Configured standard and custom CloudWatch metrics.
-   Mapped log-derived KPIs documented by the connector.

## When to use it {#when-to-use-it}

Use this connector when selected AWS service or workload telemetry must be monitored and analyzed in HEAL.

## Scope and boundaries {#scope-and-boundaries}

-   The connector collects only accessible namespaces, resources, metrics, and log mappings selected in its configuration.
-   Coverage depends on AWS permissions, configured queries and mappings, and the HEAL release.
-   This capability page does not replace IAM, certificate, adapter, Control Center, or validation procedures.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p><a href="../aws-connector/">Open the AWS Connector guide</a>.</p></div>
