---
title: "April 2026 Release Notes"
description: "HEAL module releases for April 2026."
reading_time: 2
updated: "Nov 23, 2026"
updated_iso: "2026-11-23T10:28:59.336Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "88ba04ab-1e4a-4b7b-a319-7bf6b70acaed"
---

HEAL delivered four module releases in April 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### Supervisor as a System Service {#supervisor-as-a-system-service}

This release provides the scripts and instructions for deploying and configuring the Supervisor as a managed system service on Linux and AIX.

| Attribute | Details |
| --- | --- |
| Released | 23 April 2026 |
| Module(s) | Supervisor system-service scripts |
| OS | Linux, AIX |
| Supported HEAL version | HEAL v2.3.0 and above |
| Known issues | None reported |

#### What's New {#what-s-new}

-   The Supervisor can run as a managed system service on Linux and AIX.

To deploy this release, follow the Installing Supervisor as System Service document, available from HEAL Support.

### Percona v8.4.8 {#percona-v8-4-8}

MySQL 8.0.31, 8.0.39 and 8.0.43, the versions used in HEAL v2.3.2, reach end of life in April 2026. This release upgrades the HEAL database to Percona v8.4.8, so that HEAL stays on a supported database version for security, stability and compliance.

| Attribute | Details |
| --- | --- |
| Released | 20 April 2026 |
| Module(s) | Percona v8.4.8 |
| Supported HEAL version | HEAL v2.3.0 and above |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   Percona v8.4.8 replaces the MySQL 8.0 versions that reach end of life in April 2026.

To upgrade, follow the Percona v8.4.8 Deployment section of the [Percona Guide](percona-guide.md).

### Centralised Logs Backup Script {#centralised-logs-backup-script}

This release adds an automated script that backs up the centralised logs directory. It checks that the HEAL partition has enough free space before each backup, removes backups older than seven days, and shows progress while the archive is created. Using the script is optional.

| Attribute | Details |
| --- | --- |
| Released | 17 April 2026 |
| Module(s) | Centralised logs backup script |
| Supported HEAL version | HEAL v2.3.0 and above |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   Automated backup of the centralised logs directory, with a disk-space check before each backup; by default, more than 30% of the partition capacity must be free.
-   Backups older than seven days are removed before a new backup is created.
-   Files larger than a configurable limit (100 MB by default) are skipped.
-   Progress is shown in real time while the archive is created.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Data Aggregator v1.0.5 {#heal-data-aggregator-v1-0-5}

This release groups similar URLs into common transactions. The Data Aggregator evaluates all incoming URLs using trace data and maps URL patterns to a common transaction identifier; the mappings are maintained in Redis.

| Attribute | Details |
| --- | --- |
| Released | 10 April 2026 |
| Module(s) | `heal-data-aggregator` v1.0.5 |
| Supported HEAL version | HEAL v2.3.4, deployed on HEAL Data Aggregator v1.0.4 |
| Known issues | None reported |

#### What's New {#what-s-new-4}

-   URL pattern grouping: similar URLs are grouped under a common transaction identifier using trace data, and the URL pattern-to-transaction mappings are maintained in Redis.

To deploy this release, follow [Data Aggregator v1.0.5](data-aggregator-v105.md).
