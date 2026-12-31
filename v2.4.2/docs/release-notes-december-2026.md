---
title: "December 2026 Release Notes"
description: "HEAL module releases for December 2026."
reading_time: 10
updated: "Dec 31, 2026"
updated_iso: "2026-12-31T07:48:44.113Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ea9f83ec-aec5-449e-98f6-3401d2cc4965"
---

HEAL delivered five releases in December 2026: HEAL v2.4.2, Percona v9.7.4, the HEAL v2.4.2 December End Release, Grafana v13.2.9 and HEAL Reporting Data Service v2.3.2. This page describes each release — what changed, the supported HEAL version, and how to deploy it.

### HEAL v2.4.2 (Security Fixes and TLS 1.3) {#heal-v2-4-2-security-fixes-and-tls-1-3}

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This release fixes findings from security assessments, upgrades components that have reached end of life, moves the HEAL services to TLS 1.3, adds external dashboards to the HEAL UI, and can send the anomalies of selected KPIs to BMC as ITSM events that follow the anomaly life cycle.

HEAL v2.4.2 is installed on top of HEAL v2.3.4 with the latest hotfix builds. It adds multi-level thresholds, and includes the HEAL 2.3.4 module releases made up to its release.

**We recommend that all customers upgrade to HEAL v2.4.2 as soon as possible.** It is a security release, and some components of HEAL v2.3.4 no longer get regular security fixes. For all the reasons to upgrade, see [Comparing HEAL v2.3.4 and v2.4.2](heal-v2-3-4-vs-v2-4-2-comparison.md).

| Attribute | Details |
| --- | --- |
| Released | 4 December 2026 |
| Module(s) | `HEAL_Upgrade` v2.4.2 (all HEAL microservices) |
| Supported HEAL version | HEAL v2.3.4 with the latest hotfix builds |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new}

-   **TLS 1.3.** The HEAL services move from TLS 1.2 to TLS 1.3. The migration is a mandatory step of the upgrade; see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md).
-   **Upgraded platform components.** Some third-party components in HEAL v2.3.4, such as Percona 8.0, RabbitMQ 4.0, Jaeger v1 and Grafana 11.3, have reached end of life. HEAL v2.4.2 upgrades all platform components; for the versions, see [Comparing HEAL v2.3.4 and v2.4.2](heal-v2-3-4-vs-v2-4-2-comparison.md#platform-component-versions).
-   **External dashboards.** The new **External Dashboard** menu of the HEAL UI opens consoles that your administrator adds, such as Control Center, Keycloak or a Grafana dashboard, inside HEAL or in a new browser tab; see [Opening External Dashboards](opening-external-dashboards.md) and [Configure External Dashboards](configure-external-dashboards.md).
-   **ITSM events that follow the anomaly life cycle.** HEAL can send the anomalies of selected KPIs to BMC as ITSM events: it creates the event when an anomaly opens, updates it while the anomaly continues, and closes it when the anomaly closes; see [BMC — Configuring the ITSM Anomaly Life Cycle](bmc-itsm-anomaly-life-cycle.md).
-   **ManageEngine.** The ManageEngine integration of the Unified Ticketing Plugin (UTP) is updated; see [ManageEngine Integration (UTP)](utp-integration-manageengine.md).
-   **Multi-level thresholds.** Each KPI can have up to three threshold levels: Low, Warning and Critical; see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

#### Security Fixes (VAPT) {#security-fixes-vapt}

This release addresses the following findings from vulnerability assessment and penetration testing (VAPT). For the move to TLS 1.3, see *What's New* above.

| Finding | Component | Status in HEAL v2.4.2 |
| --- | --- | --- |
| **CVE-2026-114938 (Java4Shell):** remote code execution in Java 17.0.6 and later, on processors with AVX-512 instructions | HEAL services that run on Java 17 | **Mitigated.** The JVM option `-XX:-UseBASE64Intrinsics` turns off the affected Base64 optimization. Add the option to the services listed in step 14 of [Post Installation](upg241-post-installation.md). |
| **CVE-2024-7347:** a crafted MP4 file can crash an NGINX worker process | NGINX in the new HEAL UI (UI 2.X) | **Fixed.** NGINX is updated to a version that contains the fix (1.28.1 or later). |
| **CVE-2025-23419:** client certificate authentication in NGINX can be bypassed when a TLS session is resumed | NGINX in the new HEAL UI (UI 2.X) | **Fixed.** NGINX is updated to a version that contains the fix (1.28.1 or later). |
| **CVE-2026-64849:** server-side request forgery (SSRF) in MLflow, which scans report for versions before 3.15.0 | MLflow | **Fixed.** MLflow is updated to version 3.18.0, which contains the fix. |
| **HTTP TRACE and TRACK methods enabled** (Cross-Site Tracing; QID 86473 and QID 12680) | Motadata connector | **Fixed.** The connector no longer accepts these methods. |
| **HSTS header missing** in HTTPS responses | New HEAL UI (UI 2.X), HEAL API Service, HEAL LLM Integration Service, Reporting Data Service, Supervisor Controller, Advanced Analytics DS | **Fixed.** These services send the `Strict-Transport-Security` header. |
| **Database connections without SSL** | Correlation Engine, MLflow, Event Graph Generator | **Fixed.** These modules connect to the Percona database over SSL only. |
| **Vulnerabilities in third-party components** of earlier HEAL packages | HEAL modules | **Fixes included.** The HEAL v2.4.2 builds contain the vulnerability fixes. For the component versions, see [Comparing HEAL v2.3.4 and v2.4.2](heal-v2-3-4-vs-v2-4-2-comparison.md). |
| **Permissions-Policy header missing and HTTP TRACE enabled** | HAProxy | **Configuration.** Add the security headers, and the rule that rejects TRACE and TRACK requests, as described in [HAProxy Firewall Port Requirements](haproxy-firewall-port-requirements.md). |
| **Host header injection** | HAProxy | **Configuration.** HAProxy can reject requests for any host name other than your own. To set up this rule for your environment, contact HEAL Support. |
| **Database server settings:** SUPER privileges, accounts that can connect from any host (`%`), Redis password strength, firewall rules for Redis, and the Percona version | Percona and Redis | **Configuration.** Check the settings on your servers against [Percona Secure Configuration](heal-secure-configuration-document-percona.md) and [Redis Secure Configuration](heal-secure-configuration-document-redis.md). HEAL v2.4.2 includes Percona 8.4.8. |
| **Trace export reported as an automated SQL injection tool** by an intrusion prevention system | OpenTelemetry (OTLP) trace export to HEAL | **No change needed.** The traffic is the expected trace export from the monitored applications, and no SQL injection was found. Allow connections to the OTLP port only from your monitored hosts. |

#### Resolved Issues {#resolved-issues}

-   Forensic data for an anomaly could be delayed, or show as NA in the UI, when the forensic action ran shortly before the anomaly time. This is fixed.
-   The Uptime KPI is no longer offered for the Capacity Utilization Summary Trend report, because average, minimum, maximum and percentile values are not meaningful for uptime.
-   After an upgrade from HEAL v2.3.4, escalation emails were not sent for existing thresholds. [Post Installation](upg241-post-installation.md) now adds the missing `notification_flag` column.

#### Known Issues {#known-issues}

-   After an upgrade, the Notification Processor's `ackMode` Consul keys are set to AUTO instead of MANUAL. **Workaround:** Set both keys to MANUAL before you start the services, as described in step 11 of [Post Installation](upg241-post-installation.md).
-   In some environments upgraded from HEAL v2.3.4, reports are not generated, and the log of the Reporting Data Service shows that a column, such as `lasteventtime`, `entityid` or `severityid`, cannot be resolved. **Workaround:** Rebuild the anomaly indexes of the current week as described in [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md).
-   In UTP, the **Collection Interval** and **Expected Closer Time** fields are empty in ITSM records for Early Warning and Problem tickets. All other placeholder values are filled in as expected.
-   If you reload the browser on the **Edit Account** page, it opens the **Create Account** page instead of staying on Edit Account. **Workaround:** Go back to the Accounts list and click **Edit** on the account again.
-   Sometimes the **Events** tab doesn't list pods with violated KPIs for the selected time range, even though events exist for that period.
-   Threshold bands are not drawn on charts in this release. Violations are still evaluated against all configured levels; only the band visualization is absent. With the HEAL v2.4.2 December End Release, the Anomaly Detail page shows the bands.

#### Deployment {#deployment}

All HEAL modules must be upgraded together for this release; a partial module upgrade is not supported. Upgrade by following [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md), including the mandatory migration to TLS 1.3. After the upgrade, review the selected severity levels, starting with the account and continuing with each application and service; see [Review threshold settings after you upgrade to v2.4.2](mltg-review-after-upgrade.md).

### Percona v9.7.4 {#percona-v9-7-4}

This release upgrades the Percona database of HEAL from v9.7.1 to v9.7.4. It applies only to HEAL v2.4.2 systems on which Percona is already upgraded to v9.7.1. It does not apply to systems that run Percona v8.4.8, the version that HEAL v2.4.2 installs. This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 24 December 2026 |
| Module(s) | `percona` v9.7.4, MySQL client packages (RPM) v9.7.4 and the `check_replication.sh` script |
| OS | RHEL 9.x |
| Supported HEAL version | HEAL v2.4.2 with Percona v9.7.1 |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   **Percona v9.7.4.** The Percona image is upgraded from v9.7.1 to v9.7.4 to meet compliance and security requirements.
-   **MySQL client packages.** The client packages on the Percona nodes are upgraded to the same version.

To deploy this release, follow [Upgrade Percona from v9.7.1 to v9.7.4](pc974-upgrade-percona-to-v9-7-4.md). HEAL Support provides the release files.

### HEAL v2.4.2 December End Release {#heal-v2-4-2-december-end-release}

This release updates five modules of HEAL v2.4.2. The main new feature is the anomaly life cycle in the HEAL UI. The release also adds an audit report that compares your HEAL configuration with the data that HEAL receives, and improves the search, the Capacity Trend page, the transaction data and two reports.

| Attribute | Details |
| --- | --- |
| Released | 28 December 2026 |
| Module(s) | `heal-job-executor` v1.4.2, `heal-signal-detector` v2.3.2, `heal-data-aggregator` v1.1.2, `heal-api-service` v1.2.0, `heal-ui` v1.2.0 |
| Supported HEAL version | HEAL v2.4.2 |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   **Anomaly life cycle in the HEAL UI.** You can now follow an anomaly from the event that opened it until it closes. The Incidents page shows the number of High, Medium and Low anomalies of each incident. From there, you open the list of anomalies, and then the chart and all the events of one anomaly. Click an event to see its details and the forensic data that HEAL collected for it. Severity bands show the thresholds on the chart. See [View the Anomaly Life Cycle](view-anomaly-life-cycle.md).
-   **HEAL audit report.** For each component instance of an account, the new report shows whether agents are up and whether KPIs and transactions are collected. It also lists Java-based instances without a JIM agent, and trace sources that are not fully configured in HEAL. The HEAL API Service creates the report in XLSX, CSV or JSON format. To generate it, see [Deploy the HEAL v2.4.2 December End Release](deploy-heal-v2-4-2-december-end-release.md#audit-report). To read it, see [HEAL Audit Report](heal-audit-report.md).
-   **Transaction data.** HEAL now stores the channel ID, the channel name, and the technical decline and business decline error codes of each transaction, not only the number of declines.
-   **Search with a part of the ID.** To find an incident, an anomaly or an event, type at least five characters from any part of its ID, and select the ID from the list of matches. Until now, the search needed the complete ID.
-   **Capacity Trend.** Application services are now listed vertically, with a scroll bar for long lists, so that a service is easier to find in a large application. See [Viewing Capacity Trend](viewing-capacity-trend.md).
-   **Application Uptime Report.** The report has a new Host Address column.
-   **Application Health Daily Summary report.** The report shows utilization KPIs, such as CPU, memory and disk, as percentages.

#### Resolved Issues {#resolved-issues-2}

-   The Uptime KPI could still be selected for the Capacity Utilization Summary Trend report. It is now excluded from this report.

To deploy this release, follow [Deploy the HEAL v2.4.2 December End Release](deploy-heal-v2-4-2-december-end-release.md). HEAL Support provides the release files.

### Grafana v13.2.9 {#grafana-v13-2-9}

This is a security release. It upgrades Grafana in HEAL to v13.2.9 and fixes findings from security assessments (VAPT). This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 29 December 2026 |
| Module(s) | `grafana` v13.2.9, with the Grafana plugins for an upgrade from Grafana 11 |
| Supported HEAL version | HEAL v2.3.4 and above |
| Known issues | None reported |

#### What's New {#what-s-new-4}

-   **Grafana v13.2.9.** The Grafana image is upgraded to v13.2.9 to fix VAPT findings.
-   **Grafana plugins.** The release includes the Elasticsearch, OpenSearch, MySQL and Trino plugins. You need them only if you upgrade from Grafana 11.
-   **SQL expressions disabled.** SQL expressions are now disabled in Grafana. This can affect dashboards that use them, so check your dashboards after the upgrade.
-   **Anonymous access disabled.** Anonymous access is disabled by default in Grafana 13. Keep it disabled unless you explicitly need it.

To deploy this release, follow [Upgrade Grafana to v13.2.9](upgrade-grafana-to-v13-2-9.md). HEAL Support provides the release files.

### HEAL Reporting Data Service v2.3.2 {#heal-reporting-data-service-v2-3-2}

This hotfix for HEAL v2.4.2 fixes the generation of reports in the Excel formats (XLS and XLSX).

| Attribute | Details |
| --- | --- |
| Released | 31 December 2026 |
| Module(s) | `heal-reporting-data-service` v2.3.2 |
| Supported HEAL version | HEAL v2.4.2 |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-3}

-   Reports could not be generated in the Excel formats (XLS and XLSX). Fixed.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md). HEAL Support provides the release files.
