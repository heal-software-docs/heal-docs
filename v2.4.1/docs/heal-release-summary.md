---
title: "HEAL Release Summary"
description: "Month-wise summary of HEAL module releases: what was released and when. One line per release."
reading_time: 2
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T11:57:44.670Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "735c0f97-bef1-4392-8ed9-492b76a819b5"
---

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This page summarizes HEAL module releases month by month — what was released and when. 

Detailed monthly notes: [December 2026](release-notes-december-2026.md) · [November 2026](release-notes-november-2026.md) · [October 2026](release-notes-october-2026.md).

Upgrading from HEAL v2.3.4? See [Comparing HEAL v2.3.4 and v2.4.1: Why Upgrade](heal-v2-3-4-vs-v2-4-1-comparison.md).

### December 2026 {#december-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 29 December 2026 | Grafana v13.2.9 | Security release for HEAL v2.3.4 and above that upgrades Grafana to v13.2.9 with fixes for VAPT findings, and includes the plugins for an upgrade from Grafana 11, delivered for the intended client. |

### November 2026 {#november-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 11 November 2026 | Elasticsearch 9.1.5 Support | Adds compatibility and monitoring support for Elasticsearch 9.1.5 in HEAL Control Center, and reduces the load on OpenSearch nodes by moving selected metrics from the Elasticsearch producer scripts to the HTTP JSON producer, with updated producer scripts and KPI mappings. |
| 5 November 2026 | Oracle DB Additional Monitoring KPIs | Adds 111 out-of-the-box KPIs in 11 metric categories for the Oracle Database component — availability, performance, memory, RAC, storage, SQL, session, security, replication, alert and configuration — collected by the Component Agent through JDBC every 10 minutes, delivered for the intended client. |

### October 2026 {#october-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 23 October 2026 | Network Bonding &amp; Interface KPIs for RHEL | Adds network bonding and network interface KPIs for the RHEL component through a new Component Agent producer script that automatically finds all active bonds on each server, covering bond and bond-member status, physical interface status, MTU and speed, and receive and transmit statistics in five new KPI categories. |
| 23 October 2026 | Application Uptime Report (Node-wise) | Adds an out-of-the-box node-wise report that users can generate and download from the HEAL UI, with instance-level details including host availability for each instance, delivered for the intended client. |
| 16 October 2026 | CPU Capacity KPIs for RHEL | Adds three KPIs to the CPU category of the RHEL component — Physical Core, Virtual Core and Total Compute Power — so that the CPU capacity allocated to each server or VM can be compared with its actual use. |
| 14 October 2026 | Percona v9.7.1 | Adds support for Percona Database 9.7.1 on RHEL 8.x and 9.x; existing Percona 8.4 databases are upgraded in two steps, first to 8.4.8 and then to 9.7.1, with no application code changes. |
| 13 October 2026 | HEAL v2.4.1 (Multi-Level Thresholds) | Upgrades HEAL v2.3.4 with the latest hotfix builds to v2.4.1, introducing multi-level thresholds — up to three levels per KPI (Low, Warning and Critical), with existing thresholds migrated to the new levels — along with GenAI root-cause analysis improvements and fixes for event, signal, alert-notification, KPI data-collection and security-scan issues. |
