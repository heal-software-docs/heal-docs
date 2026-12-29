---
title: "December 2026 Release Notes"
description: "HEAL module releases for December 2026."
reading_time: 1
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T11:57:45.079Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4981b662-7e6f-4c03-8996-f78cdc5eb6ef"
---

In December 2026, HEAL delivered one release for HEAL v2.3.4. This page describes the release — what changed, the supported HEAL version, and how to deploy it.

### Grafana v13.2.9 {#grafana-v13-2-9}

This is a security release. It upgrades Grafana in HEAL to v13.2.9 and fixes findings from security assessments (VAPT). This release was delivered for a specific client.

| Attribute | Details |
| --- | --- |
| Released | 29 December 2026 |
| Module(s) | `grafana` v13.2.9, with the Grafana plugins for an upgrade from Grafana 11 |
| Supported HEAL version | HEAL v2.3.4 and above |
| Known issues | None reported |

#### What's New {#what-s-new}

-   **Grafana v13.2.9.** The Grafana image is upgraded to v13.2.9 to fix VAPT findings.
-   **Grafana plugins.** The release includes the Elasticsearch, OpenSearch, MySQL and Trino plugins. You need them only if you upgrade from Grafana 11.
-   **SQL expressions disabled.** SQL expressions are now disabled in Grafana. This can affect dashboards that use them, so check your dashboards after the upgrade.
-   **Anonymous access disabled.** Anonymous access is disabled by default in Grafana 13. Keep it disabled unless you explicitly need it.

To deploy this release, follow [Upgrade Grafana to v13.2.9](upgrade-grafana-to-v13-2-9.md). HEAL Support provides the release files.
