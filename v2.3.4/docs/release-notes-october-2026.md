---
title: "October 2026 Release Notes"
description: "HEAL module releases for October 2026."
reading_time: 3
updated: "Nov 24, 2026"
updated_iso: "2026-11-24T13:54:20.217Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "12dbf118-bd00-476c-8fc5-6eede29611d0"
---

HEAL delivered three module releases in October 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### Application Uptime Report (Node-wise) {#application-uptime-report-node-wise}

This release adds an out-of-the-box (OOB) node-wise report. Before this release, users could generate application-level reports from the HEAL UI, but not node-wise reports with instance-level details. Users can now generate and download reports with instance-level details, including host availability per instance, directly from the HEAL UI. This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 23 October 2026 |
| Module(s) | Application Uptime Report: report templates (`.prpt` files) and database files |
| Supported HEAL version | HEAL 2.3.0 and above |
| Known issues | None reported |

#### What's New {#what-s-new}

-   A new out-of-the-box node-wise report that users can generate and download from the HEAL UI.
-   Instance-level details in the report, including host availability per instance.

The deployment runs the database migration with the SQL files of this release and copies the report templates (`.prpt` files) to the server where the reporting service runs. For reports in HEAL, see [Generate, Schedule &amp; Manage Reports](reports-tab-overview.md) and [Out of Box Reports](heal-apm-out-of-box-reports.md).

### Percona v9.7.1 {#percona-v9-7-1}

This release upgrades the Percona database used by HEAL to v9.7.1. The upgrade runs in two stages: Percona must be running v8.4.8 before you upgrade it to v9.7.1, so if your environment runs a different version, upgrade it to v8.4.8 first.

| Attribute | Details |
| --- | --- |
| Released | 14 October 2026 |
| Module(s) | `percona` v9.7.1 |
| OS | RHEL 8.x and 9.x |
| Supported HEAL version | HEAL 2.3.4\_Upgrade |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   **Percona database upgraded to version 9.7** — HEAL now supports Percona database 9.7 (upgraded from 8.4) to meet compliance and security requirements. No application code changes were needed.

To deploy this release, follow Upgrading Percona to v9.7.1 (sign-in required).

### Analytics Workstation (MLE) &amp; HEAL UI v1.0.6 {#analytics-workstation-mle-heal-ui-v1-0-6}

This is a hotfix release for HEAL 2.3.4 that enhances Capacity Forecasting. The Forecast page now opens with the transactions identified by the Machine Learning Engine (MLE), you specify the transaction load increase to forecast instead of relying on an automatic duration-based growth calculation, and the downloaded forecast report has been reworked. The release delivers an updated **Analytics Workstation** (MLE) build and **HEAL UI** v1.0.6. The baseline must be re-run for all applications after deployment.

| Attribute | Details |
| --- | --- |
| Released | 1 October 2026 |
| Module(s) | `analytics-workstation` (MLE), `heal-ui` v1.0.6 |
| OS | Same as HEAL 2.3.4 |
| Supported HEAL version | HEAL 2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   **Capacity Forecasting enhancement** — when you open the Forecast page, the transactions identified by the MLE are displayed automatically, and the separate **ML Enabled** toggle has been deprecated. After the baseline completes, the enhanced forecast is available on the Forecast page; see [Generating Capacity Forecast](generating-capacity-forecast.md).
-   **Forecast report** — the downloaded report no longer includes the **Analysed Growth Trend**. It adds **Current Actual** and **Projected Actual**: the resources currently available, and the resources projected for the planned transaction load.

#### Resolved Issues {#resolved-issues-2}

-   **Growth plan colour intensity** — in growth plans, growth-related colour intensity was applied even when the current and projected KPI values were identical. KPIs whose current and projected values match are now shown in green with a **No Change** indication.
-   **Forecast report unavailable without MLE detection** — the option to generate the capacity forecast report was not available when MLE detection was turned off, and the report could contain NaN values. With the toggle deprecated, the report no longer depends on it, and the downloaded report no longer contains NaN values.
-   **Downloaded report** — downloaded Capacity Forecasting reports in the new UI were missing the **Capacity\_Growth** sheet, and the file name did not include the application name. The Capacity\_Growth sheet has been restored, and the file name now includes the application name.
-   **Static workload projection** — projected transaction growth was based on a static, hardcoded duration formula rather than dynamic ML calculations. The duration-based automatic growth calculation has been deprecated; you now specify the transaction load increase to forecast.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).
