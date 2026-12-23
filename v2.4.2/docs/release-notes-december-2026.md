---
title: "December 2026 Release Notes"
description: "HEAL module releases for December 2026."
reading_time: 3
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T12:58:26.753Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ea9f83ec-aec5-449e-98f6-3401d2cc4965"
---

HEAL delivered one release in December 2026. This page describes it — what changed, the supported HEAL version, and how to deploy it.

### HEAL v2.4.2 (Security Fixes and TLS 1.3) {#heal-v2-4-2-security-fixes-and-tls-1-3}

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This release fixes findings from security assessments, moves the HEAL services to TLS 1.3, adds external dashboards to the HEAL UI, and can send the anomalies of selected KPIs to BMC as ITSM events that follow the anomaly life cycle.

HEAL v2.4.2 is installed on top of HEAL v2.3.4 with the latest hotfix builds. It includes the multi-level thresholds and fixes of HEAL v2.4.1, and the HEAL 2.3.4 module releases made up to its release.

| Attribute | Details |
| --- | --- |
| Released | December 2026 |
| Module(s) | `HEAL_Upgrade` v2.4.2 (all HEAL microservices) |
| Supported HEAL version | HEAL v2.3.4 with the latest hotfix builds |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new}

-   **TLS 1.3.** The HEAL services move from TLS 1.2 to TLS 1.3. The migration is a mandatory step of the upgrade; see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md).
-   **External dashboards.** The new **External Dashboard** menu of the HEAL UI opens consoles that your administrator adds, such as Control Center, Keycloak or a Grafana dashboard, inside HEAL or in a new browser tab; see [Opening External Dashboards](opening-external-dashboards.md) and [Configure External Dashboards](configure-external-dashboards.md).
-   **ITSM events that follow the anomaly life cycle.** HEAL can send the anomalies of selected KPIs to BMC as ITSM events: it creates the event when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes; see [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md).
-   **ManageEngine.** The ManageEngine integration of the Unified Ticketing Plugin (UTP) is updated; see [ManageEngine Integration (UTP)](utp-integration-manageengine.md).
-   **Multi-level thresholds.** Introduced in HEAL v2.4.1: each KPI can have up to three threshold levels — Low, Warning and Critical; see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

#### Resolved Issues {#resolved-issues}

-   HEAL components include fixes for findings from security assessments (VAPT) and vulnerability scans.
-   HEAL modules that run on Java 17 start with the JVM option `-XX:-UseBASE64Intrinsics`, which mitigates CVE-2026-114938 (Java4Shell).
-   The Motadata connector no longer accepts HTTP TRACE and TRACK requests, which vulnerability scans report as a Cross-Site Tracing risk.
-   Forensic data for an anomaly could be delayed, or show as NA in the UI, when the forensic action ran shortly before the anomaly time. This is fixed.
-   The Uptime KPI is no longer offered for the Capacity Utilization Summary Trend report, because average, minimum, maximum and percentile values are not meaningful for uptime.
-   After an upgrade from HEAL v2.3.4, escalation emails were not sent for existing thresholds. [Post Installation](upg241-post-installation.md) now adds the missing `notification_flag` column.

#### Known Issues {#known-issues}

-   After an upgrade, the Notification Processor's `ackMode` Consul keys are set to AUTO instead of MANUAL. **Workaround:** Set both keys to MANUAL before you start the services, as described in step 11 of [Post Installation](upg241-post-installation.md).
-   In some environments upgraded from HEAL v2.3.4, reports are not generated, and the log of the Reporting Data Service shows that a column, such as `lasteventtime`, `entityid` or `severityid`, cannot be resolved. **Workaround:** Rebuild the anomaly indexes of the current week as described in [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md).
-   In UTP, the **Collection Interval** and **Expected Closer Time** fields are empty in ITSM records for Early Warning and Problem tickets. All other placeholder values are filled in as expected.
-   If you reload the browser on the **Edit Account** page, it opens the **Create Account** page instead of staying on Edit Account. **Workaround:** Go back to the Accounts list and click **Edit** on the account again.
-   Sometimes the **Events** tab doesn't list pods with violated KPIs for the selected time range, even though events exist for that period.
-   Threshold bands are not drawn on charts in this release. Violations are still evaluated against all configured levels; only the band visualization is absent.

#### Deployment {#deployment}

All HEAL modules must be upgraded together for this release; a partial module upgrade is not supported. Upgrade by following [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md), including the mandatory migration to TLS 1.3. After the upgrade, review the selected severity levels, starting with the account and continuing with each application and service; see [Review threshold settings after you upgrade to v2.4.2](mltg-review-after-upgrade.md).
