---
title: "Application Uptime Calculation Reference"
description: "How the Application Uptime Summary rolls up minute-level availability into uptime figures."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.733Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "073f5e2d-e34b-56f7-98a3-374a14067298"
---

The Application Uptime Summary aggregates minute-level availability observations across configured instance, service, and application relationships. Use this conceptual reference to understand the result without changing internal data stores directly.

## Conceptual Calculation Flow {#conceptual-calculation-flow}

HEAL evaluates recent data from the instance KPIs selected by an authorized administrator. An instance is treated as available when at least one selected active KPI has sufficiently recent data. A service is treated as available when at least one considered instance is available. An application is treated as available only when each considered service is available.

![Architecture of the application uptime calculation pipeline](https://docs.healsoftware.ai/v2.3.4/assets/media/wpimg_8fd297e128de9dfa.png)

![Application layers evaluated for uptime monitoring](https://docs.healsoftware.ai/v2.3.4/assets/media/wpimg_eadebd555ac72aff.png)

## Minute-Level Evaluation {#minute-level-evaluation}

At each evaluation point, HEAL checks whether selected KPI data falls within the recency allowance configured for the deployment. It then rolls the resulting state from instance to service to application and stores the application-level observation for reporting.

![Flowchart: job validation and KPI configuration fetch](https://docs.healsoftware.ai/v2.3.4/assets/media/wpimg_51d677cd10261b46.png)

![Flowchart: instance, service, and application availability evaluation](https://docs.healsoftware.ai/v2.3.4/assets/media/wpimg_618b0da07ea3810e.png)

![Flowchart: publishing availability and aggregating the report](https://docs.healsoftware.ai/v2.3.4/assets/media/wpimg_6a262de6a331f9d8.png)

## Percentage Formulas {#percentage-formulas}

**Uptime %** = available observations ÷ total observations included in the report × 100.

**Downtime %** = 100 − uptime %.

## Coverage and Exclusions {#coverage-and-exclusions}

The calculation considers only services, instances, and KPIs configured for availability evaluation. Depending on deployment and configuration, the report may not account for scheduled maintenance, disaster-recovery topology, monitoring data gaps, single-instance design, or an outage of HEAL's own collection and processing services.

<div class="admonition warning"><p class="admonition-title"><strong>SLA qualification</strong></p><p>Do not use this report as contractual SLA evidence until its monitored scope, evaluation interval, data completeness, maintenance treatment, time zone, and exclusions have been validated against the agreed SLA. Ask an authorized HEAL administrator or HEAL Support to change availability-policy configuration; do not modify internal database or search records directly.</p></div>
