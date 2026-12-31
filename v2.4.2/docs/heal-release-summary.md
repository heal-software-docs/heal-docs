---
title: "HEAL Release Summary"
description: "Month-wise summary of HEAL module releases: what was released and when. One line per release."
reading_time: 1
updated: "Dec 31, 2026"
updated_iso: "2026-12-31T07:48:44.134Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c4905394-c719-4cd2-9085-82af7dcc4297"
---

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This page summarizes HEAL module releases month by month — what was released and when. 

Detailed monthly notes: [December 2026](release-notes-december-2026.md).

Upgrading from HEAL v2.3.4? See [Comparing HEAL v2.3.4 and v2.4.2: Why Upgrade](heal-v2-3-4-vs-v2-4-2-comparison.md).

### December 2026 {#december-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 4 December 2026 | HEAL v2.4.2 (Security Fixes and TLS 1.3) | Upgrades HEAL v2.3.4 with the latest hotfix builds to v2.4.2, with fixes for security assessment findings, TLS 1.3 for the HEAL services, external dashboards in the HEAL UI, ITSM events in BMC that follow the anomaly life cycle, and multi-level thresholds. |
| 24 December 2026 | Percona v9.7.4 | Upgrades Percona from v9.7.1 to v9.7.4, with the matching MySQL client packages, on RHEL 9.x; only for HEAL v2.4.2 systems on which Percona is already upgraded to v9.7.1, delivered for the intended client. |
| 28 December 2026 | HEAL v2.4.2 December End Release | Updates five modules of HEAL v2.4.2: adds the anomaly life cycle in the HEAL UI, the HEAL audit report, search with a part of the ID, and channel details and decline error codes in the transaction data, and improves the Capacity Trend page and two reports. |
| 29 December 2026 | Grafana v13.2.9 | Security release for HEAL v2.3.4 and above that upgrades Grafana to v13.2.9 with fixes for VAPT findings, and includes the plugins for an upgrade from Grafana 11, delivered for the intended client. |
| 31 December 2026 | HEAL Reporting Data Service v2.3.2 | Hotfix for HEAL v2.4.2 that fixes the generation of reports in the Excel formats (XLS and XLSX). |
