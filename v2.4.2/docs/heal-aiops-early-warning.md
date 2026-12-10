---
title: "Early Warning"
description: "How HEAL warns of abnormal behavior before users are affected."
reading_time: 1
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.364Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9c6f0fdd-6c4b-4e67-88e9-fc9a55246d33"
---

An Early Warning catches patterns that may lead to a service outage. HEAL raises one when a service starts behaving abnormally while the entry-point services are still within their SLA, so you can act before users are affected.

## How it works {#how-it-works}

-   HEAL’s ML models learn a Normal Operating Range (NOR) for every KPI from its history.
-   An Early Warning fires when a metric breaches its NOR, or when transaction volume or request count deviates significantly from historical patterns.
-   If the impact reaches user-facing services, HEAL upgrades the Early Warning to a Problem incident and keeps the two linked.

Early warnings from static thresholds (SOR) that an administrator sets are part of HEAL APM: see [HEAL APM — Early Warning](heal-apm-early-warning.md).

## Where you see it {#where-you-see-it}

Early Warnings appear in the Incidents list of the HEAL UI. Their incident IDs start with E.

Next

-   [Early Warning](early-warning.md) in the User Guide — the screens and steps.
