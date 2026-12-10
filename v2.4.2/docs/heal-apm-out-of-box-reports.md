---
title: "Out of Box Reports"
description: "Pre-configured reports that ship with HEAL and when to use them."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.163Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2441f496-bc23-4c6a-be84-0ec52b68d729"
---

HEAL ships with pre-configured reports that provide detailed analyses of application, infrastructure, and service performance with baseline definitions; availability and required parameters vary by release, entitlement, and deployment. This page highlights the out-of-box reports teams use most often and what each one tells you.

**This is a highlights subset.** The available report set varies by release and entitlement; see the current list, with sample output and field-by-field descriptions: [Reports Tab Overview](reports-tab-overview.md).

## Report Highlights {#report-highlights}

| # | Report Name | Description |
| --- | --- | --- |
| 1 | **Application Health Daily Summary** | Summarizes KPIs at the instance level — overall health status of each application component on a daily basis |
| 2 | **Alert Analysis Summary** | Details instance-level KPI data at the time of events — shows what was happening when alerts were triggered |
| 3 | **Host Utilization Daily** | KPIs for host utilization, including CPU, memory, and load averages — daily summary per host |
| 4 | **Transaction TPS** | Summarizes transaction performance including volume, success rate, failure rate, and response times |
| 5 | **Threshold Change** | Tracks changes in KPI thresholds — audit trail of when and how thresholds were modified |
| 6 | **Capacity Utilization Summary Trend** | Reports on CPU and memory utilization trends over time — useful for capacity planning |
| 7 | **Data Collection with Error Codes** | Lists KPIs with error codes and descriptions — helps identify data collection issues |
| 8 | **Server Diskspace Utilization Daily Summary** | Provides disk space usage metrics per server — daily summary of storage consumption |

## Export Formats {#export-formats}

All reports can be exported in multiple formats:

| Format | Use Case |
| --- | --- |
| **PDF** | Formal reporting, management presentations, print-ready |
| **CSV** | Data analysis, spreadsheet import, custom processing |
| **XLS** | Excel-based analysis, pivot tables, charts |
| **HTML** | Web viewing, email distribution, browser-based sharing |

## Generating and Managing Reports {#generating-and-managing-reports}

Reports are generated from the **Reports** tab on the CXO dashboard: pick a report type, choose the time range, application, and output format, then click **Generate**. When enabled for the installed release and user role, reports can also be delivered through the configured email workflow.

For the full step-by-step walkthrough — the generation and management actions available for your release and permissions, with screenshots of each step — see [Reports Tab Overview](reports-tab-overview.md).

## Report Details {#report-details}

### Application Health Daily Summary {#application-health-daily-summary}

Provides a daily overview of application health across all monitored instances:

-   Instance-level KPI summary (CPU, memory, disk, JVM metrics)
-   Health status indicators (healthy, warning, critical)
-   Comparison with previous day's values
-   Trend indicators showing improvement or degradation

### Alert Analysis Summary {#alert-analysis-summary}

Captures the system state at the time of each alert:

-   Alert timestamp and severity
-   KPI values that triggered the alert
-   Instance and component details
-   Related metrics at the time of the event

### Host Utilization Daily {#host-utilization-daily}

Daily infrastructure utilization report:

-   CPU utilization (average, peak)
-   Memory utilization (average, peak)
-   Load average trends
-   Per-host breakdown

### Transaction TPS {#transaction-tps}

Transaction performance summary:

-   Total transaction volume
-   Transactions per second (TPS) trends
-   Success and failure rates
-   Average and percentile response times
-   Error breakdown by type

### Threshold Change {#threshold-change}

Tracks changes to KPI thresholds at the instance level, giving you an audit trail of threshold tuning over time. Each entry records when the threshold was modified, the layer and instance it applies to, the KPI and KPI attribute affected, and the old and new threshold values. A metric can carry up to three threshold levels — Low, Warning and Critical — each with its own threshold value; for what the levels are, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

### Capacity Utilization Summary Trend {#capacity-utilization-summary-trend}

Long-term utilization trends for capacity planning:

-   CPU utilization trend over the reporting period
-   Memory utilization trend over the reporting period
-   Growth rate calculations
-   Projected resource exhaustion dates

### Data Collection with Error Codes {#data-collection-with-error-codes}

Lists the selected KPIs mapped to an application together with their collection status. When a KPI has no data collection and an error code is available, the report shows the error code and its description alongside the service, instance, host address, KPI status, and the date data was last collected successfully. This makes it a natural starting point when [troubleshooting data collection issues](reference-data-collection-issues-data-collection-issues.md).

### Server Diskspace Utilization Daily Summary {#server-diskspace-utilization-daily-summary}

Storage consumption metrics:

-   Disk usage per mount point
-   Available space and utilization percentage
-   Daily growth rate
-   Mount points nearing capacity
