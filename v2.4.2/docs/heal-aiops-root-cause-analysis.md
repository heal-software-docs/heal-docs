---
title: "Root Cause Analysis"
description: "How HEAL traces an incident back to its first causal event."
reading_time: 1
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.390Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e01c5255-30bb-420a-b6ab-8903caca5060"
---

Root Cause Analysis (RCA) finds the event that started an incident. After events are correlated, HEAL applies machine-learning causal analysis and graph traversal to trace the failure to its origin: the first true causal event, not just the earliest one.

## What RCA uses {#what-rca-uses}

-   Metric anomalies: KPI deviations from the learned Normal Operating Range.
-   The correlated events, with their timestamps and affected entities.
-   Forensic data captured at the time of the anomaly, such as slow queries and thread states.
-   Configuration changes detected by ConfigWatch.

## Where you see it {#where-you-see-it}

The Root Cause section of the incident page gives a textual explanation, recommended investigation steps and the Root Cause Walk diagram, which shows how the anomalies propagate across services.

Next

-   [Root Cause Analysis](root-cause-analysis.md) in the User Guide — the screens and steps.
