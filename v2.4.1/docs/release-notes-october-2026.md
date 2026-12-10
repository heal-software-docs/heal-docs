---
title: "October 2026 Release Notes"
description: "HEAL module releases for October 2026."
reading_time: 5
updated: "Nov 26, 2026"
updated_iso: "2026-11-26T07:29:20.224Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "28ad6b01-3e91-4f59-a4be-6191469ff800"
---

HEAL delivered five releases in October 2026. This page describes each release — what changed, the supported HEAL version, and how to deploy it.

### Network Bonding &amp; Interface KPIs for RHEL {#network-bonding-interface-kpis-for-rhel}

This release adds network bonding and network interface KPIs for the RHEL component. A new producer script for the Component Agent, `Linux_Network_Bonding.sh`, automatically finds all active bonds on each server and collects KPIs for the bonds, their member interfaces and the physical network interface cards (NICs).

| Attribute | Details |
| --- | --- |
| Released | 23 October 2026 |
| Module(s) | `Linux_Network_Bonding.sh` producer script and SQL files |
| OS | RHEL |
| Known issues | None reported |

#### What's New {#what-s-new}

-   **Bond KPIs** — bond status (MII status, up or down), bonding mode, up delay, down delay and slave count.
-   **Bond member KPIs** — slave interface status (MII status, up or down) and link speed.
-   **Physical NIC KPIs** — interface status, maximum transmission unit (MTU) and speed.
-   **Receive and transmit statistics** — bytes, packets, errors and dropped packets for bonds and interfaces.

After deployment, the new KPIs are shown with data on the heat-map page of the RHEL server's Host instance in the HEAL UI, under five new categories: Bond Slave, Network Bonding, Network Errors, Network Interface and Network Traffic.

The deployment runs the database migration with the SQL files of this release, restarts `heal-redis-microservice` and then `heal-controlcenter`, and adds the producer script to the Component Agent on each RHEL server that you want to monitor. For the RHEL component, see [RHEL](supported-technologies-rhel.md).

### Application Uptime Report (Node-wise) {#application-uptime-report-node-wise}

This release adds an out-of-the-box (OOB) node-wise report. Before this release, users could generate application-level reports from the HEAL UI, but not node-wise reports with instance-level details. Users can now generate and download reports with instance-level details, including host availability per instance, directly from the HEAL UI. This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 23 October 2026 |
| Module(s) | Application Uptime Report: report templates (`.prpt` files) and database files |
| Supported HEAL version | HEAL 2.3.0 and above |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   A new out-of-the-box node-wise report that users can generate and download from the HEAL UI.
-   Instance-level details in the report, including host availability per instance.

The deployment runs the database migration with the SQL files of this release and copies the report templates (`.prpt` files) to the server where the reporting service runs. For reports in HEAL, see [Generate, Schedule &amp; Manage Reports](reports-tab-overview.md) and [Out of Box Reports](heal-apm-out-of-box-reports.md).

### CPU Capacity KPIs for RHEL {#cpu-capacity-kpis-for-rhel}

Before this release, HEAL showed CPU and memory utilization only as a percentage. This release adds three KPIs to the CPU category of the RHEL component, so that the capacity allocated to each server or VM can be compared with its actual use.

| Attribute | Details |
| --- | --- |
| Released | 16 October 2026 |
| Module(s) | Updated `Linux_CPU_Sar.sh` producer script and SQL files |
| OS | RHEL |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   Three new KPIs in the CPU category of the RHEL component: **Physical Core**, **Virtual Core** and **Total Compute Power**.
-   After deployment, the new KPIs are shown with data in the CPU category of the instance's heat-map page in the HEAL UI.

The deployment runs the database migration with the SQL files of this release, replaces the `Linux_CPU_Sar.sh` producer script in the Component Agent producers folder on each target server, restarts `heal-redis-microservice` and then `heal-controlcenter`, and then restarts the Component Agent. For the RHEL component, see [RHEL](supported-technologies-rhel.md).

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

### HEAL v2.4.1 (Multi-Level Thresholds) {#heal-v2-4-1-multi-level-thresholds}

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This release introduces multi-level thresholds. Each KPI can have up to three threshold levels — Low, Warning and Critical — existing thresholds are migrated to the new levels, and the HEAL modules are updated to support them.

HEAL v2.4.1 is installed on top of HEAL v2.3.4 with the latest hotfix builds, so it already includes the HEAL 2.3.4 module releases made up to its release. For those releases, see the HEAL 2.3.4 release notes.

For a side-by-side comparison with v2.3.4 and the reasons to upgrade, see [Comparing HEAL v2.3.4 and v2.4.1: Why Upgrade](heal-v2-3-4-vs-v2-4-1-comparison.md).

| Attribute | Details |
| --- | --- |
| Released | 13 October 2026 |
| Module(s) | `HEAL_Upgrade` v2.4.1 (all HEAL microservices) |
| Supported HEAL version | HEAL v2.3.4 with the latest hotfix builds |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new-4}

-   Each KPI can have up to three threshold levels: Low, Warning and Critical.
-   Each account sets which severity levels it can use; its applications show those levels, and services, transactions and instances follow the same logic.
-   Severity levels are set on the Add/Edit Account form, anomaly settings for each application and service, and KPI thresholds on the Monitoring Thresholds page of a service.
-   Existing thresholds marked Default are migrated to Low, and thresholds marked Severe to Critical. No threshold is migrated to Warning.
-   For each continuous breach, HEAL opens one anomaly and records later events on it; the anomaly shows the severity of its latest event, so the severity can go down as well as up.

#### Known Issues {#known-issues}

-   In UTP, the **Collection Interval** and **Expected Closer Time** fields are empty in ITSM records for Early Warning and Problem tickets. All other placeholder values are filled in as expected.
-   If you reload the browser on the **Edit Account** page, it opens the **Create Account** page instead of staying on Edit Account. **Workaround:** Go back to the Accounts list and click **Edit** on the account again.
-   Sometimes the **Events** tab doesn't list pods with violated KPIs for the selected time range, even though events exist for that period.
-   In some microservice config templates, the RabbitMQ parameter is misspelled as `RABBTIMQ`.
-   Threshold bands are not drawn on charts in this release. Violations are still evaluated against all configured levels; only the band visualization is absent.

#### Deployment {#deployment}

All HEAL modules must be upgraded together for this release; a partial module upgrade is not supported. Deploy the release by following [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md). After the deployment, review the selected severity levels, starting with the account and continuing with each application and service; see [Review threshold settings after you upgrade to v2.4.1](mltg-review-after-upgrade.md).

For more information, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).
