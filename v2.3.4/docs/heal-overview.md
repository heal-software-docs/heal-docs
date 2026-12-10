---
title: "What is HEAL?"
description: "An introduction to HEAL, the AIOps and observability platform for critical applications."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.596Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1f1657b7-cc48-40e4-b4bf-3f5764a6c7d1"
---

HEAL is an AIOps and observability platform for teams that operate business-critical applications and infrastructure. It brings operational telemetry into a shared model so teams can detect abnormal behavior, investigate service impact, and coordinate a response.

## What HEAL does {#what-heal-does}

-   Collects metrics, events, logs, and traces through supported agents and connectors.
-   Learns normal operating behavior and evaluates configured static limits where they exist.
-   Correlates related events into actionable Problem, Early Warning, and Info signals.
-   Provides service, transaction, infrastructure, diagnostic, and reporting views for investigation.
-   Can recommend or invoke validated remediation workflows when those workflows and approval policies have been configured.

## How HEAL works {#how-heal-works}

Agents and connectors collect telemetry from monitored applications, components, hosts, and external platforms. HEAL organizes that data by account, application, service, component instance, and host. Its analytics compare current behavior with learned and configured operating ranges, then correlate related evidence across the affected service path.

The resulting signals help an operator understand what changed, where the effect is visible, and which evidence supports a likely cause. Dashboards and reports preserve the operational context for ongoing monitoring and review.

## Remediation is deployment-controlled {#remediation-is-deployment-controlled}

Detection does not automatically mean that HEAL will change a production system. Remediation is available only when an administrator has configured and validated an appropriate action and the deployment’s policy permits it. Depending on that policy, HEAL can present a recommendation for an operator to approve or invoke an approved workflow automatically. Operators remain responsible for validating scope, permissions, safeguards, and rollback behavior.

## Situational awareness {#situational-awareness}

HEAL uses workload, transaction, topology, and historical context to distinguish expected variation from behavior that needs attention. This context can include recurring demand patterns, deployments, configuration changes, resource contention, and dependencies between services.
