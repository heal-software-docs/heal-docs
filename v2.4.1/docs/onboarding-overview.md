---
title: "HEAL Onboarding Overview"
description: "The staged path for a new customer team adopting HEAL — from planning and installation to steady-state operations, linking the canonical guide for every step."
reading_time: 3
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:04.230Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2584ab87-b853-4c6b-a0a8-0b9cb81a5175"
---

This guide is the staged path for a team adopting HEAL: five stages that take you from an empty environment to steady-state operations. Each stage is a short, ordered checklist that links the canonical article for every step — the stages sequence the documentation; the linked articles remain the single source of detail.

## Who is involved {#who-is-involved}

A HEAL rollout involves five role groups — SRE and operations teams, application support teams, platform and infrastructure engineers, IT leadership, and HEAL administrators. Stages 1–2 belong to your platform and infrastructure engineers, Stage 3 adds application and server owners, Stage 4 is the HEAL administrator’s, and Stage 5 hands daily operations to every role. [Who Should Use HEAL](who-should-use-heal.md) maps each role to its starting path.

## Before you begin {#before-you-begin}

Everyone on the rollout team should complete the short Getting Started reading first, so the project starts with a shared vocabulary, working sign-in access, and a known support path:

-   [What is HEAL?](heal-overview.md) — Introduces HEAL as an AIOps/observability platform: telemetry collection via agents and connectors, learned operating behavior, correlated Problem/Early Warning/Info signals, and deployment-controlled remediation.
-   [Who Should Use HEAL](who-should-use-heal.md) — Maps five role groups — SRE/operations, application support, platform and infrastructure engineers, IT leadership, and HEAL administrators — to the documentation each should start with, plus the access prerequisites every role needs.
-   [Core Concepts](core-concepts.md) — Defines the account/application/service/component-instance model, KPIs and transactions, the readings-to-events-to-signals pipeline with NOR/SOR operating ranges, and the four MELT telemetry types.
-   [Your First Day in HEAL](getting-started.md) — A first-session checklist covering access prerequisites and certified browsers, sign-in and time-zone setup in My Profile, the landing dashboard, the four operational tabs, and what to check when something is missing.
-   [Access the HEAL UI](accessing-heal-ui.md) — How to open the deployment-specific UI address and sign in with either a locally managed HEAL/Keycloak account or federated SSO, with fixes for page-load, certificate, authentication, and lockout failures.
-   *(If applicable)* [Change Your Password](changing-password.md) — Steps to change a locally managed Keycloak password via My Profile, the baseline complexity/history policy, and remedies when the change fails; federated SSO users use their identity provider instead.
-   *(If applicable)* [Reset a Forgotten Password](forgot-password.md) — Email-based self-service recovery for locally managed accounts, available only when the realm has Forgot Password and SMTP enabled, with troubleshooting for missing emails, expired links, and lockouts.
-   [Getting Help](getting-help.md) — Directs teams to self-service troubleshooting and the glossary first, then explains how to file a complete support request to support@healsoftware.ai with sensitive data redacted.
-   [Where to Go Next](where-to-go-next.md) — A signpost page linking the post-Getting-Started paths: day-to-day operations, installation and data-source onboarding, administration and security, and the HEAL APM and AIOps capability guides.

## The five stages {#the-five-stages}

1.  [Stage 1 — Plan and Prepare](onboarding-stage-1-plan-and-prepare.md) — ends with sized, prepared, network-opened hosts that are ready for the installer.
2.  [Stage 2 — Install the HEAL Platform](onboarding-stage-2-install-the-platform.md) — ends with a running, self-monitoring HEAL platform and the UI reachable in a browser.
3.  [Stage 3 — Onboard Applications and Agents](onboarding-stage-3-onboard-applications-and-agents.md) — ends with your applications modelled in the topology and agent data flowing.
4.  [Stage 4 — Configure Monitoring](onboarding-stage-4-configure-monitoring.md) — ends with governed access, tuned thresholds, working notifications, and maintenance windows.
5.  [Stage 5 — Operate and Optimize](onboarding-stage-5-operate-and-optimize.md) — ends with daily operations handed over and the platform in steady state.

Steps marked *(Optional)* apply only to some environments — skip them freely. If a stage step fails, each stage’s Go deeper section and the [Troubleshooting Overview](reference-troubleshooting-overview.md) are the places to look first.
