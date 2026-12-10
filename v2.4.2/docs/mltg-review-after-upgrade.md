---
title: "Review threshold settings after you upgrade to v2.4.2"
description: "Check migrated thresholds and counts before live alerting"
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T13:23:07.764Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "08411502-44ef-4b50-8efd-a317d6038fab"
---

When you upgrade HEAL from v2.3.4 to v2.4.2, HEAL migrates your existing thresholds to the new threshold levels. Review the result before you rely on live alerting. For more information about the upgrade, see [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md).

**Caution:** Each save closes the open anomalies in its scope, even if KPIs are still breaching. Signals whose anomalies all close also close, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again. Decide all the changes first, and then make them together, outside an active incident.

## What the upgrade changes {#what-the-upgrade-changes}

The following table shows how the upgrade changes existing settings and behavior.

| In v2.3.4 | In v2.4.2 |
| --- | --- |
| A threshold marked Default | A Low threshold |
| A threshold marked Severe | A Critical threshold |
| No intermediate level | Warning is available, but no threshold migrates to it. |
| One Persistence and Suppression pair for each KPI | A pair for each level, in two **Anomaly Configurations** cards: **Less than 1hr** and **Greater than or equal to 1hr** |
| Anomalies close on a fixed 15-minute account setting | Anomalies close after the Closing Window count of normal readings. |
| No setting for missing data | Max Data Breaks sets how many consecutive missing readings HEAL tolerates. |
| A new anomaly for each completed suppression cycle | One anomaly for each continuous breach |
| Signal severity Severe or Default | Signal severity Low, Warning, or Critical, following the latest violating event |
| Notification preferences for Severe and Default | Notification preferences for Low, Warning, and Critical |
| Thresholds set in the Classic Control Center | Thresholds set in the Control Center of the New HEAL UI (UI 2.x) |

Anomaly counts on dashboards and reports can drop sharply after the upgrade, because a continuous breach now creates one anomaly with several events. For more information, see [Anomaly counts dropped after the upgrade](mltg-troubleshoot.md#fewer-anomalies).

## <span id="review-the-migrated-settings"></span>To review the migrated settings {#to-review-the-migrated-settings}

1.  Review the selected severity levels, starting with the account and continuing with each application and service. Make sure that each level that you need is selected. For more information, see [Set severity levels and closure counts for an account](mltg-set-account-anomaly-settings.md) and [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md).
2.  Review the saved Closing Window and Max Data Breaks values of the account and of each application and service. Do not assume a product default. Closing Window counts readings, not minutes, so it is not equivalent to the old 15-minute setting. Set it for the collection intervals of your KPIs.
3.  Review Persistence and Suppression in both **Anomaly Configurations** cards of each application and service.
4.  On the **Monitoring Thresholds** page, compare a sample of migrated threshold values with the approved configuration from before the upgrade.
5.  Add Warning thresholds where you need them. For more information, see [Set KPI thresholds for a service](mltg-set-service-thresholds.md).
6.  For each group KPI that you monitor, make sure that the intended threshold covers every attribute that you need. For more information, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md).
7.  For each availability KPI that you need, make sure that violations are turned on with the intended severity. For more information, see [Set the severity for availability KPIs](mltg-set-availability-severity.md).
8.  In the notification preferences, check the severity subscriptions, escalation paths, recipients, delivery channels, and external templates for Low, Warning, and Critical. For more information, see [Set your signal notification preferences](mltg-set-notification-preferences.md).
9.  After you finish all changes, compare live anomalies with the settings. For more information, see [Check anomalies after you change thresholds](mltg-check-anomalies.md).
