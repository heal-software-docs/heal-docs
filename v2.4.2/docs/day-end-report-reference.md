---
title: "Day-End Report Reference"
description: "Reference for reports produced after the covered day has ended."
reading_time: 4
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T06:04:16.343Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2639edc4-be0c-4ba4-85d3-0e295f08f57c"
---

**Classic HEAL UI** · Available reports and schedules depend on your deployment and permissions; email delivery requires configured mail settings.

These reports are generally produced after the covered day has ended. Availability, coverage, fields, and required parameters vary by release, entitlement, deployment, collected data, and permissions.

## Day-End Reports {#day-end-reports}

-   Alert Analysis Summary
-   Data Collection With Error Codes
-   HEAL Host Utilization Daily
-   Application Health Daily Summary
-   ASM Diskspace Utilisation Summary
-   Capacity Utilisation Summary Trend
-   Oracle Tablespace Utilisation Summary
-   Server Diskspace Utilisation Daily Summary
-   Transaction TPS
-   Daily Data Collection Report
-   Application Uptime Summary

### <span id="rt-alert-analysis-summary"></span>Alert Analysis Summary {#alert-analysis-summary}

Instance-level data for a given KPI at the time an event was raised.

-   **Instance, KPI, KPI Attribute.** What was affected.
-   **Alert Type, Breach Value.** The kind of alert and the value that crossed the threshold.
-   **Collection Interval (min).** How often the KPI is collected.
-   **Threshold Type, Thresholds, Threshold Severity.** Static or dynamic, the configured limits, and the severity flavor.
-   **Persistence, Suppression.** How long the condition lasted and whether suppression rules applied.
-   **Anomaly Start Time, Anomaly Expected End Time.** When the alert started and when it was expected to end.
-   **Anomaly Id, Signal Ids.** Identifiers for the anomaly and any linked signals.

**Core KPIs:**

![Alert Analysis Summary - core KPIs](https://docs.healsoftware.ai/v2.4.2/assets/media/id_4814a2d855_27f0191e7ea4-r1.png)

**Availability KPIs:**

![Alert Analysis Summary - availability KPIs](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a1d70708ec_6404a0dd6cf1-r1.png)

### <span id="rt-data-collection-error-codes"></span>Data Collection With Error Codes {#data-collection-with-error-codes}

Lists selected KPIs mapped to the application. If an error code is available for a KPI without data collection, it appears with a description.

-   **Service, Instance, Host Address.** Where data is collected from.
-   **KPI Category, KPI.** Grouping and the specific metric.
-   **KPI Status.** Enabled or disabled.
-   **LastDataCollected.** Most recent successful collection date.
-   **Error Code, Error Description.** Any error encountered.

![Data Collection With Error Codes report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e571c684ae_94fef4796be2-r1.png)

### <span id="rt-heal-host-utilization-daily"></span>HEAL Host Utilization Daily {#heal-host-utilization-daily}

Daily host utilization KPIs for each monitored host, including an **Availability (%)** column derived from CPU data-point coverage. Host and operating-system coverage depends on the installed HEAL release and report implementation; confirm current support before relying on this report.

-   **Date, Instance, Host Address.** When and where.
-   **CPU Util, MEM Util, SWAP MEM Util, Load Avg.** Each reported as MIN, MAX, AVG, 90th, and 95th percentile.
-   **Uptime Days.** Continuous uptime.
-   **Anomalies.** Count of anomaly events.
-   **Availability (%).** Share of the day’s expected CPU data points that were actually collected.

**How Availability (%) is calculated.** A full day has 1,440 expected CPU data points (60 minutes × 24 hours). Availability is the count of CPU data points actually collected divided by 1,440:  
Availability (%) = (available CPU data points / 1440) × 100

![HEAL Host Utilization Daily report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_8a9c9e460c_907362834dab-r1.png)

### <span id="rt-application-health-daily-summary"></span>Application Health Daily Summary {#application-health-daily-summary}

Daily summary of selected KPIs at the instance level (excluding ConfigWatch and FileWatch). Utilization KPIs, such as CPU, memory and disk, are shown as percentages.

-   **Date, Layer, Instance, Host Address.** When and where.
-   **KPI, KPI Type.** Metric and its category.
-   **KPI Unit, Value.** The unit of the KPI, and its highest value of the day.
-   **Anomalies.** Count of anomaly events.

![Application Health Daily Summary report](https://docs.healsoftware.ai/v2.4.2/assets/media/v242-rpt-app-health-daily.png)

### <span id="rt-asm-diskspace"></span>ASM Diskspace Utilisation Summary {#asm-diskspace-utilisation-summary}

Latest ASM disk-space data at the instance and attribute level (ASM Used Percentage and ASM Total Size).

-   **Date, Instance, Host Address.** When and where.
-   **Partition.** ASM disk group name (for example, USERS, SYSTEM).
-   **Total Size (GB), Used Percentage (%).** Allocation and usage.

![ASM Diskspace Utilisation Summary report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_ae9becdf22_39ceb6aa1555-r1.png)

### <span id="rt-capacity-utilisation-trend"></span>Capacity Utilisation Summary Trend {#capacity-utilisation-summary-trend}

Daily capacity utilization for CPU, memory, swap memory, and load average. Each reported as Min, Max, Avg, 90th, and 95th percentile.

**Heads up.** Up to six KPI metrics can be included in this report. The default four are CPU Utilization, Memory Utilization, Swap Memory Utilization, and Load Average. The Uptime KPI is not available for this report.

![Capacity Utilisation Summary Trend report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_473babfea6_2ac085e7c939-r1.png)

### <span id="rt-oracle-tablespace"></span>Oracle Tablespace Utilisation Summary {#oracle-tablespace-utilisation-summary}

Latest Oracle tablespace data at the instance and attribute level.

-   **Date, Instance, Host Address.** When and where.
-   **Partition.** Tablespace name (for example, SYSAUX, SYSTEM, USERS).
-   **Total Size (GB), Used Percentage (%).** Allocation and usage.

![Oracle Tablespace Utilisation Summary report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_15a7bf2bfe_c6620c1923b6-r1.png)

### <span id="rt-server-diskspace"></span>Server Diskspace Utilisation Daily Summary {#server-diskspace-utilisation-daily-summary}

Latest server disk-space data at the attribute level.

-   **Date, Instance, Host Address.** When and where.
-   **Partition.** Disk partition or mount point (for example, /, /home, /run).
-   **Total Size (GB), Available Size (GB), Used Size (GB), Used Percentage (%).** Capacity and usage.

![Server Diskspace Utilisation Daily Summary report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1be427590d_e78882c4cf1b-r1.png)

### <span id="rt-transaction-tps"></span>Transaction TPS {#transaction-tps}

Per-transaction performance summary.

-   **Date, Transaction Name.** When and which transaction.
-   **Volume, Success, Failure, Slow.** Counts.
-   **Average Response (ms), Avg Response (90th), Avg Response (95th).** Response time stats.
-   **Success %, Failure %, Slow %.** Percentages.
-   **Max TPS.** Peak transactions per second.
-   **Anomalies.** Count of anomaly events.

![Transaction TPS report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_576e0c1b82_7df47d5987a4.png)

### <span id="rt-daily-data-collection"></span>Daily Data Collection Report {#daily-data-collection-report}

Host, component, and JIM instance data availability for the last N days (N follows OpenSearch ISM policies).

-   **Application, Component.** Tracked application and component (for example, Host, Tomcat, WebLogic).
-   **Total Count.** Expected data collection points.
-   **Data Collected Count, Data Not Collected Count.** What was and was not collected.

**For JIM:** Total count covers all JIM instances. Instances with available transaction data in OpenSearch for the day count toward Data Collected.

![Daily Data Collection report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_b81cce4d5b_5fbac92a6942.png)

### <span id="rt-application-uptime-summary"></span>Application Uptime Summary {#application-uptime-summary}

Application availability and uptime over a daily, weekly, or monthly time range. Calculated from minute-level evaluation of application health using configured instance KPIs.

-   **Date.** Day covered.
-   **App Instance.** The instance being monitored.
-   **KPI.** The KPI used (for example, application availability).
-   **Uptime Percentage, DownTime Percentage.** Availability split.

![Application Uptime Summary report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a96c507051_91849f47ef6d.png)

Review the [Application Uptime Calculation Reference](application-uptime-calculation-reference.md) before using this report for an SLA or compliance purpose — a change identifies periods to investigate; it does not by itself establish the cause or contractual compliance.

Next

-   [Viewing Application Health](viewing-application-health.md) — read the health signals these reports summarize.
-   [Viewing MLE Insights Dashboard](viewing-mle-insights-dashboard.md) — AI-driven view of your most important metrics.
-   [HEAL APM: Out-of-the-Box Reports](heal-apm-out-of-box-reports.md) — how each report is built and what data feeds it.
