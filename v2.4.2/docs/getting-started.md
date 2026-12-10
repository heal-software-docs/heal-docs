---
title: "Your First Day in HEAL"
description: "A first-session checklist: access, sign-in, profile settings, and the main tabs."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.543Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "52875255-722f-488b-9d1d-efc7aa883218"
---

Use this checklist for your first HEAL session. It covers access, profile settings, the initial dashboard, and the primary classic HEAL UI tabs.

## Before you start {#before-you-start}

-   Get the HEAL UI address and any VPN or network-access instructions from your administrator.
-   Confirm whether you use a locally managed HEAL account or your organization’s federated SSO.
-   If required by your deployment, add the approved HEAL host mapping to your workstation with administrator guidance.
-   Use a certified Google Chrome or Microsoft Edge version listed in Supported Internet Browsers.

## Sign in and set your time zone {#sign-in-and-set-your-time-zone}

Follow [Access the HEAL UI](accessing-heal-ui.md) for the local and federated sign-in paths. After authentication, open **My Profile** and confirm your time zone and date format. Dashboards, signals, and reports use these settings when they display timestamps.

## Identify your interface {#identify-your-interface}

Your deployment may show the new HEAL UI (left navigation), the classic HEAL UI (top tabs), or both. Compare your screen with [Identify your HEAL interface](identify-heal-interface.md) before you follow the steps below. In the new HEAL UI, use the left navigation instead of the tabs: Dashboard, Observability, Incidents and Ai Analysis. See [Touring the New HEAL UI](heal-ui-2-x-guide.md).

## Review the landing dashboard {#review-the-landing-dashboard}

Select the expected account and confirm that its applications or service groups appear. Set the investigation period using [Setting Date and Time](setting-date-and-time.md), then open an application using [Application health across interfaces](application-health-across-interfaces.md). Before drilling into a service or incident, confirm the application name, displayed time range and time zone on that screen.

Available tabs and labels vary by HEAL version, licensed capabilities, deployment configuration, and assigned permissions. Use the current interface presented by your environment.

## Learn the primary classic HEAL UI tabs {#learn-the-primary-classic-heal-ui-tabs}

-   **[Services](services-tab/index.md)** — review application, service, component, host, and KPI health.
-   **[Signals](signals-list/index.md)** — investigate Problem, Early Warning, and Info signals.
-   **[ML Insights](viewing-mle-insights-dashboard.md)** — open the main ML Insights dashboard and review relevant metrics.
-   **[Reports](reports-tab-overview.md)** — generate, distribute, and schedule supported reports.

## If something is missing {#if-something-is-missing}

-   If the sign-in page does not load, validate the approved URL, VPN, DNS or host mapping, and service availability with your administrator.
-   If authentication fails or the account is locked, follow the recovery process appropriate to a local or federated account.
-   If applications or tabs are missing, ask an administrator to verify your account, role, service-group access, license, and feature configuration.
-   If timestamps are wrong, recheck the time zone and date format in **My Profile**.
