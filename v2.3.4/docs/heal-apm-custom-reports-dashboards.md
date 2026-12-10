---
title: "Custom Reports & Dashboards"
description: "Parameterize stock reports with filters, time ranges, and output options."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.452Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "24142cb6-b3fe-4420-bc41-f9efffbc81c3"
---

HEAL UI stock reports can be parameterized with the filters, applications, time ranges, and output options exposed by the installed release. Administrator-built Grafana or SQL reporting is a separate governed integration, not an end-user report-builder feature. Custom reporting turns HEAL's collected KPI data into the views your operations, capacity, and compliance workflows actually need.

This page describes what custom reporting can do and where to go for step-by-step instructions.

---

## What Custom Reporting Lets You Do {#what-custom-reporting-lets-you-do}

A custom report is defined by four choices:

-   **Metrics / KPIs** — select which of HEAL's collected metrics to include, from infrastructure KPIs (CPU, memory, disk) to transaction KPIs (volume, response time, error rate).
-   **Filters** — narrow the report to specific applications, services, or instances.
-   **Grouping** — organize the data by instance, host, service, or component type so the report matches how your teams think about the estate.
-   **Time range** — report over any period, from a single incident window to a multi-month capacity trend.

Before building a custom report, check whether one of HEAL's [Out of Box Reports](heal-apm-out-of-box-reports.md) already covers your need — reports such as **Application Health Daily Summary**, **Transaction TPS**, and **Capacity Utilization Summary Trend** work without any configuration.

---

## Two Ways to Build Custom Reports {#two-ways-to-build-custom-reports}

| Approach | Best For | Where to Go |
| --- | --- | --- |
| **Reports in the HEAL UI** | Generating, parameterizing, exporting, and scheduling reports from the **Reports** section of the HEAL UI | [User Guide — Reports](reports-tab-overview.md) |
| **SQL / Grafana-based reports** | Custom uptime and downtime reporting built on HEAL's data store, rendered in Grafana | [Uptime &amp; Downtime Report Configuration](uptime-and-downtime-report-configuration/index.md) |

**Note:** Report-building options vary by HEAL version and deployment. For the exact screens and steps available in your environment, follow the [User Guide — Reports](reports-tab-overview.md) or contact [support@healsoftware.ai](mailto:support@healsoftware.ai).

---

## Export Formats {#export-formats}

Reports can be exported in multiple formats:

| Format | Use Case |
| --- | --- |
| **PDF** | Formal reporting, management presentations |
| **CSV** | Data analysis, spreadsheet import |
| **XLS** | Excel-based analysis, pivot tables |
| **HTML** | Web viewing, email distribution |

---

## Scheduling Reports {#scheduling-reports}

Reports can be scheduled for automatic generation and delivery by email:

-   **Frequency** — daily, weekly, or monthly
-   **Recipients** — email addresses for delivery
-   **Format** — preferred export format (PDF, CSV, XLS, HTML)

Scheduling is configured from the Reports section of the HEAL UI — see [Out of Box Reports](heal-apm-out-of-box-reports.md) for the scheduling workflow.

---

<div class="admonition warning" data-custom-report-governance="true"><p class="admonition-title"><strong>Govern custom data access</strong></p><p>Use an approved read-only integration or service account, least-privilege index and field access, secure secret storage, query limits, and an audit trail. Do not give dashboard users broad direct access to HEAL's OpenSearch data stores.</p></div>

## Dashboards with Grafana {#dashboards-with-grafana}

For custom dashboarding, HEAL integrates with **Grafana**:

-   Have an authorized administrator configure an approved read-only integration or service account with the minimum indices and fields required; never grant broad direct OpenSearch access
-   Build custom Grafana dashboards using HEAL metrics
-   Combine HEAL data with data from other monitoring tools in a single pane
-   Use Grafana alerting alongside HEAL alerting

A worked example — Grafana-based uptime and downtime reporting on HEAL data — is documented in [Uptime &amp; Downtime Report Configuration](uptime-and-downtime-report-configuration/index.md).

---

## Common Use Cases {#common-use-cases}

| Use Case | Recommended Report |
| --- | --- |
| Daily operations review | **Application Health Daily Summary** + **Transaction TPS** (out of box) |
| Capacity planning | **Capacity Utilization Summary Trend** with a custom time range |
| Incident post-mortem | Custom report scoped to the affected metrics and the time range around the incident |
| Compliance audit | **Host Utilization Daily** + **Server Diskspace Utilization Daily Summary**, scheduled monthly |
| SLA / availability reporting | Grafana-based uptime and downtime reports — see [Uptime &amp; Downtime Report Configuration](uptime-and-downtime-report-configuration/index.md) |
