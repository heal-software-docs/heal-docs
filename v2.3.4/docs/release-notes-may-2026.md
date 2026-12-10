---
title: "May 2026 Release Notes"
description: "HEAL module releases for May 2026."
reading_time: 5
updated: "Nov 23, 2026"
updated_iso: "2026-11-23T10:28:59.442Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "1a734279-f9ad-4aa5-8364-8d944cdab8ae"
---

HEAL delivered six module releases in May 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### Control Center v2.2.11 &amp; Redis Service v2.0.11 {#control-center-v2-2-11-redis-service-v2-0-11}

Alerts for the **CPU Util Percentage** metric were not generated when configured thresholds were breached, because persistence and suppression settings existed at both the instance level and the service level. This release corrects the alert generation logic in `heal-controlcenter` and `heal-redis-service` so that alerts trigger reliably, and it also cleans up stale suppression entries when instance-level thresholds are deleted.

| Attribute | Details |
| --- | --- |
| Released | 28 May 2026 |
| Module(s) | `heal-controlcenter` v2.2.11, `heal-redis-service` v2.0.11 |
| Supported HEAL version | HEAL v2.3.2 (upgrade) |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   Alerts were not generated for the CPU Util Percentage metric even when configured threshold values were breached, because persistence and suppression settings existed at both the instance level and the service level. The alert generation logic now follows the service-level persistence and suppression configuration, so alerts are triggered correctly.
-   When instance-level thresholds were deleted from **Control Center**, the corresponding persistence and suppression entries were removed from the cache but not from the database. Deleting an instance-level threshold now removes these entries from both stores.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### SQL Files &amp; CA Scripts (.NET KPI Collection) {#sql-files-ca-scripts-net-kpi-collection}

On Windows hosts monitored with the .NET intrusive agent, multiple .NET v8 producer scripts ran simultaneously as separate processes, which degraded system performance during data collection. This release consolidates the .NET v8 producer scripts into a single script that executes once per minute, ensuring stable Windows KPI collection with lower overhead.

| Attribute | Details |
| --- | --- |
| Released | 26 May 2026 |
| Module(s) | SQL files and CA collection scripts for .NET KPI collection |
| OS | Windows |
| Supported HEAL version | HEAL v2.3.0 and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-2}

Running several .NET v8 producer scripts as parallel processes caused performance issues in data collection on monitored Windows servers. The scripts are now consolidated into a single script with a one-time minutely execution, which stabilises collection and reduces the load on the host.

To deploy these scripts, follow the deployment procedure in the .NET Intrusive Monitoring Agent Guide.

### Supervisor Agent (Linux) v3.1.0.16 {#supervisor-agent-linux-v3-1-0-16}

This release improves the stability of the **Supervisor Agent** on Linux. It addresses high memory consumption observed at agent startup and hardens the agent upgrade flow so that a failed build download no longer interrupts data collection. It also introduces a forensic cache mechanism in the agent.

| Attribute | Details |
| --- | --- |
| Released | 25 May 2026 |
| Module(s) | Supervisor Agent (Linux) v3.1.0.16 |
| OS | Linux |
| Supported HEAL version | HEAL v2.3.0 and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-3}

-   An out-of-memory condition could occur while starting the agent because the Supervisor Agent consumed excessive memory. The memory consumption has been analysed and reduced to improve agent stability.
-   During an agent upgrade, the existing collection agent was uninstalled before the new build was downloaded. If the download failed (for example, due to a connection timeout), data collection stopped until the agent was reinstalled. The upgrade flow now avoids this disruption when a build download fails.

#### What's New {#what-s-new}

-   A forensic cache mechanism is added to the Supervisor Agent in this build.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### Advanced Security Measures {#advanced-security-measures}

A vulnerability assessment of the HEAL application identified several web-security observations: the HTTP Strict Transport Security (HSTS) header was missing on HTTPS endpoints, the HTTP TRACE method was enabled, the Permissions Policy header was absent, and the application was susceptible to host header injection. This multi-module release remediates all four findings by applying the required security configurations and hardening measures across the HEAL application services, reducing the exposed attack surface.

| Attribute | Details |
| --- | --- |
| Released | 22 May 2026 |
| Module(s) | `heal-api-service` v1.0.8, `heal-llm-integration-service` v1.0.6, `heal-reporting-data-service` v2.2.3, `heal-supervisor-controller` v2.1.4, `heal-ui` v1.0.4-VAPT, `advanced-analytics-ds` v1.4.1 |
| Supported HEAL version | HEAL v2.3.3 and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-4}

-   **Missing HSTS header** — HTTPS responses now include the Strict-Transport-Security header, ensuring browsers always connect to HEAL over HTTPS.
-   **HTTP TRACE method enabled** — the TRACE method is disabled on the HEAL application services, preventing its use in cross-site tracing attacks.
-   **Missing Permissions Policy** — a Permissions Policy header is now returned, restricting browser features available to the application pages.
-   **Host header injection** — requests are validated against the configured allowed hosts, so forged Host headers are rejected.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### Data Collection Alerts v2.1.2 {#data-collection-alerts-v2-1-2}

When a collection agent on a monitored host stopped and data collection was impacted, instance-level alerts were not generated: host availability datapoints were still present, so the system considered the instance healthy and skipped alert generation. This release makes instance-level alert validation configurable, allowing validation to be based on KPI-level data instead of host availability data so that alerts are raised when collection actually stops.

| Attribute | Details |
| --- | --- |
| Released | 11 May 2026 |
| Module(s) | `datacollection-alerts` v2.1.2 |
| Supported HEAL version | HEAL v2.3.2 and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-5}

Instance-level alerts were suppressed while stale host availability datapoints existed, even though KPI data collection had stopped. The validation source for instance-level alerts is now a configuration option: it can continue to use instance availability data, or switch to KPI-level data validation so that missing KPI data triggers alerts as expected. Contact HEAL support to choose the validation mode appropriate for your environment.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL v2.3.4 Upgrade Installer (Updated Package) {#heal-v2-3-4-upgrade-installer-updated-package}

This release updates the HEAL v2.3.4 upgrade installer with additional upgrade scenarios, including high-availability (HA) upgrades from HEAL v2.3.3. It carries the same features as the [November 2025 release](release-notes-november-2025.md), including the .NET tracing agent and CPU profiling with Pyroscope.

| Attribute | Details |
| --- | --- |
| Released | 8 May 2026 |
| Module(s) | **HEAL Upgrade Installer** v2.3.4 (updated package) |
| Supported HEAL version | Upgrade from HEAL v2.3.0, v2.3.0 HF, v2.3.2 or v2.3.3 (standalone), or from HEAL v2.3.2 or v2.3.3 (high availability) |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new-2}

-   Additional upgrade scenarios: HA deployments on HEAL v2.3.3 can now be upgraded to HEAL v2.3.4.

#### Known Issues {#known-issues}

The known issues of the [November 2025 release](release-notes-november-2025.md) still apply. This package also has the following known issue:

-   Custom mount points and arguments in the Nomad job files are removed by the upgrade. **Workaround:** add the custom mount points and arguments to the Nomad job files again after upgrading.

To upgrade, follow the HEAL v2.3.4 upgrade procedure in Install &amp; Upgrade, starting with [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md).
