---
title: "Generate, Schedule & Manage Reports"
description: "Generate, schedule, download, and manage the reports available to you."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.314Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "be54e14f-225d-47f8-ad4c-33777c756776"
---

**Classic HEAL UI** · Available reports and schedules depend on your deployment and permissions; email delivery requires configured mail settings.

The reports, fields, formats, scheduling, and delivery actions shown in HEAL depend on the installed release, entitlement, deployment configuration, and assigned permissions. The UI presents only options available to the signed-in user.

The **Reports** tab pulls detailed data on application, infrastructure, and service performance and behavior. You can generate a report on demand, download it, resend it by email, or schedule it to run automatically. Output is available as PDF, CSV, XLS, or HTML.

## Generate a report {#generate-a-report}

**1\. Open Reports** from the **top navigation** and click **Generate**.

![Reports tab with Generate button](https://docs.healsoftware.ai/v2.4.1/assets/media/id_73407a644c_8c05235954c5.jpg)

**2\. Pick the report** from the **Report** dropdown in the Generate Report window. See [Report types](#report-types) below for what each one covers.

![Generate Report dialog](https://docs.healsoftware.ai/v2.4.1/assets/media/id_df82a39202_9ffb965b7058.jpg)

**3\. Fill in the details** below for the report you selected.

-   Click **Reset** to clear the fields and start over.
-   Pick **Month** for a monthly report or **Custom date** for a specific time period.
-   Pick the **Application**.
-   Pick the **KPIs** (when needed for the report).
-   Pick the **Report Format** (PDF, CSV, XLS, or HTML).
-   To email the report, click **Configure Email** and enter one or more email addresses (separated by commas). Add SMTP details for your account first.

![Report details form](https://docs.healsoftware.ai/v2.4.1/assets/media/id_615324b9dd_ec18ed2dd7a1.jpg)

**KPI field.** Pre-enabled for the Application Health Daily Summary, Data Collection with Error Codes, and Application Health Minutely reports. Other reports can have it configured on request.

**4\. Generate and confirm.** Click **Generate** after completing the required fields. The message *“Successfully triggered report generation”* appears once the job starts.

![Report generation success message](https://docs.healsoftware.ai/v2.4.1/assets/media/id_95f305b313_9f01b870d05c.jpg)

**5\. Already-triggered reports.** If a report already exists for the same time period, application and output format, find it on **Generated Reports**. If it is **In progress**, wait for completion; if it is **Completed**, download or resend that result. Use different inputs only when you need a different report. Delete an existing report only when it is no longer needed, using the deletion procedure below.

![Already triggered error message](https://docs.healsoftware.ai/v2.4.1/assets/media/id_d1ea17da5b_bf203623b6db.jpg)

## Schedule a report {#schedule-a-report}

Instead of triggering a report by hand each time, you can have HEAL generate and email it on a recurring basis. In the Generate Report window, set up the report as usual, then turn on scheduling and choose how often it should run.

1.  Pick the **Report**, **Application**, **KPIs**, and **Report Format** as you would for a one-off report.
2.  Enable **Schedule** and choose the frequency (for example, daily, weekly, or monthly).
3.  Click **Configure Email** and add the recipients (comma-separated) who should receive each run. Make sure your account’s SMTP details are set first.
4.  Save the schedule. Each scheduled run is generated automatically and delivered to the listed recipients.

**Tip.** Scheduled runs still appear on the Generated Reports page, so you can download or resend any past run alongside your on-demand reports.

## Download a report {#download-a-report}

**1\. Watch the status.** The Generated Reports page shows **In progress** while the job runs.

![Report in progress](https://docs.healsoftware.ai/v2.4.1/assets/media/id_1c7c97220e_dcdb2c62439e.jpg)

**2\. Click the download icon** in the Actions column once the status flips to **Completed**.

![Report completed with download](https://docs.healsoftware.ai/v2.4.1/assets/media/id_e6cdd41824_fb684477be53.jpg)

## Resend a report by email {#resend-a-report-by-email}

**1\. Click the resend icon** on the Generated Reports page.

![Resend icon location](https://docs.healsoftware.ai/v2.4.1/assets/media/id_bd9ca25a97_3176c41ca272.jpg)

**2\. Enter the email addresses** in the **Email Address(es)** box (comma-separated for multiple recipients) and click **Send**.

![Email addresses input](https://docs.healsoftware.ai/v2.4.1/assets/media/id_e836f5ae60_7db9bff13eba.jpg)

**3\. Confirmation.** The message *“Select Report(s) sent over email successfully”* appears.

![Email sent confirmation](https://docs.healsoftware.ai/v2.4.1/assets/media/id_f27f29b1c9_a4448ed1d6b2.jpg)

## Delete a report {#delete-a-report}

**1\. Click the delete icon** in the Actions column on the Generated Reports page.

![Delete icon location](https://docs.healsoftware.ai/v2.4.1/assets/media/id_c96a350291_4bab317c4ccf.jpg)

**2\. Confirm deletion.** Click **Confirm** to delete or **Cancel** to keep the report.

![Delete confirmation prompt](https://docs.healsoftware.ai/v2.4.1/assets/media/id_94dd0cb77f_dffcc228c647.jpg)

**3\. Confirmation.** The message *“Successfully deleted selected report”* appears.

![Delete success message](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b9f3a63de6_f860513648fd.jpg)

## Report types {#report-types}

The first six reports below can be generated for the current day. The remaining reports become available after the day they cover has ended.

| Report | Availability | What it covers |
| --- | --- | --- |
| [HEAL Configuration](current-day-report-reference.md#rt-heal-configuration) | Current day | Configuration changes made by users. |
| [HEAL User Activity](current-day-report-reference.md#rt-heal-user-activity) | Current day | User login, logout, and password activity. |
| [HEAL User Details](current-day-report-reference.md#rt-heal-user-details) | Current day | User account details and assigned applications. |
| [Collection Interval Audit](current-day-report-reference.md#rt-collection-interval-audit) | Current day | Changes to KPI collection intervals. |
| [Threshold Change](current-day-report-reference.md#rt-threshold-change) | Current day | Changes to KPI thresholds. |
| [Application Health Minutely](current-day-report-reference.md#rt-application-health-minutely) | Current day | Minute-level KPI data at the instance level. |
| [Alert Analysis Summary](day-end-report-reference.md#rt-alert-analysis-summary) | Day-end | KPI state at the time each event was raised. |
| [Data Collection With Error Codes](day-end-report-reference.md#rt-data-collection-error-codes) | Day-end | KPI collection status with any error codes. |
| [HEAL Host Utilization Daily](day-end-report-reference.md#rt-heal-host-utilization-daily) | Day-end | Daily host utilization KPIs and availability. |
| [Application Health Daily Summary](day-end-report-reference.md#rt-application-health-daily-summary) | Day-end | Daily KPI summary at the instance level. |
| [ASM Diskspace Utilisation Summary](day-end-report-reference.md#rt-asm-diskspace) | Day-end | Latest ASM disk-space usage per instance. |
| [Capacity Utilisation Summary Trend](day-end-report-reference.md#rt-capacity-utilisation-trend) | Day-end | Daily CPU, memory, swap, and load capacity. |
| [Oracle Tablespace Utilisation Summary](day-end-report-reference.md#rt-oracle-tablespace) | Day-end | Latest Oracle tablespace usage per instance. |
| [Server Diskspace Utilisation Daily Summary](day-end-report-reference.md#rt-server-diskspace) | Day-end | Latest server disk-space usage per partition. |
| [Transaction TPS](day-end-report-reference.md#rt-transaction-tps) | Day-end | Per-transaction performance and throughput. |
| [Daily Data Collection Report](day-end-report-reference.md#rt-daily-data-collection) | Day-end | Host, component, and JIM data availability. |
| [Application Uptime Summary](day-end-report-reference.md#rt-application-uptime-summary) | Day-end | Application availability and uptime over a range. |

## Report References {#report-references}

-   [Current-Day Report Reference](current-day-report-reference.md)
-   [Day-End Report Reference](day-end-report-reference.md)

Email delivery requires administrator-configured mail-server settings and permitted recipients.
