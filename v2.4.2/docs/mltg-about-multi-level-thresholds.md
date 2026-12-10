---
title: "About multi-level thresholds"
description: "What the three threshold levels do and where you set them"
reading_time: 4
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T13:23:07.793Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "be719d8d-d4a0-465c-a824-726d7e35eedd"
---

In HEAL v2.4.2, each KPI can have up to three threshold levels: Low, Warning, and Critical. Each level has its own condition and its own Persistence and Suppression values. For each continuous breach, HEAL opens one anomaly and records later events on it. The anomaly shows the severity of its latest event, so the severity can go down as well as up. HEAL closes an anomaly that stays open longer than the maximum open duration, which is 6 hours by default.

## Threshold levels {#threshold-levels}

The following table describes the three levels.

| Level | Color | Use it for |
| --- | --- | --- |
| Low | Gold | Minor variations in KPI values. Low is the lowest severity, but it is still a breach, not a normal state. |
| Warning | Orange | Variations that can lead to an issue of higher impact. |
| Critical | Red | Variations that can make an application or a service unavailable. |

**Note:** Identify a level by its label, not by its color or position. The Add/Edit Account form lists the levels as Critical, Warning, Low, and the other screens list them as Low, Warning, Critical.

## Key terms {#key-terms}

The following terms appear on the configuration screens and in signal reports.

| Term | Meaning |
| --- | --- |
| Violation | A KPI value that breaches an enabled threshold level. |
| Persistence | The number of consecutive violations of a level that HEAL needs to record an event for that level. |
| Suppression | After an event, the number of further violations of a level that do not record an event. The next violation of that level records an update event. |
| Event | An entry on the Timeline of an anomaly. HEAL records an event when a level meets its Persistence count, on the first violation after each Suppression count, and when the anomaly closes. |
| Anomaly | The record of one continuous breach of a KPI evaluation, such as one instance, the cluster value, or one group KPI attribute. The first event opens it, later events update it, and a close event ends it. |
| Closing Window | The number of consecutive normal readings that close an open anomaly. |
| Max Data Breaks | The number of consecutive missing readings that HEAL tolerates before it closes an open anomaly. |
| Signal | A record that correlates related anomalies. Its severity follows its latest violating event. |

All counts are numbers of readings (collection occurrences), not minutes. The time that a count takes depends on how often HEAL collects the KPI.

## Where you set each value {#where-you-set-each-value}

You set all threshold and anomaly values in the Control Center of the New HEAL UI (UI 2.x). The following table shows where you set each value and the scopes that it applies to.

| Value | Where you set it | Scopes |
| --- | --- | --- |
| Available severity levels | The Add/Edit Account form, the anomaly settings of an application or a service, and the **Set Threshold** dialog box of an instance KPI | Account, application, service, instance KPI, and group KPI attribute |
| Threshold condition (operation and value) | The **Monitoring Thresholds** page and the **Set Threshold** dialog box of an instance KPI | Service, instance KPI, and group KPI attribute |
| Persistence and Suppression | The anomaly settings of an application or a service, and the **Set Threshold** dialog box of an instance KPI. The anomaly settings have one card for KPIs collected more often than every hour and one card for the others. | Application, service, instance KPI, and group KPI attribute |
| Closing Window and Max Data Breaks | The Add/Edit Account form and the anomaly settings of an application or a service | Account, application, and service |
| Availability severity | The **Availability Based** tab of the **Monitoring Thresholds** page | Service |

The following rules apply across the scopes:

-   A new application starts with the values of its account. A new service starts with the values of its application.
-   A level that is disabled at a scope is unavailable at every lower scope. For example, if Warning is disabled for application App-1, you cannot use Warning for its service Ser-1 or for any KPI in Ser-1.
-   The most specific saved value applies. For example, a threshold saved for one KPI on one instance replaces the service threshold for that KPI on that instance.

**Caution:** Saving a change to thresholds or anomaly settings closes the open anomalies in that scope, even if a KPI is still breaching. Signals whose anomalies all close also close, HEAL sends close notifications, and ticketing integrations can close the related tickets. A continuing breach opens a new anomaly only after it meets Persistence again. Make related changes together, outside an active incident.

## Tasks {#tasks}

To set up multi-level thresholds, complete the following tasks in order. Skip any task that you do not need.

1.  [Set severity levels and closure counts for an account](mltg-set-account-anomaly-settings.md)
2.  [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md)
3.  [Set KPI thresholds for a service](mltg-set-service-thresholds.md)
4.  [Set the severity for availability KPIs](mltg-set-availability-severity.md)
5.  [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md)
6.  [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md)
7.  [Set your signal notification preferences](mltg-set-notification-preferences.md)

To check and monitor the results, see the following articles:

-   [Check anomalies after you change thresholds](mltg-check-anomalies.md)
-   [Find and read a signal in the Classic HEAL UI](mltg-read-signals.md)
-   [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md)

If you upgraded from an earlier release, start with [Review threshold settings after you upgrade to v2.4.2](mltg-review-after-upgrade.md). For more information about how HEAL turns readings into anomalies, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md). If anomalies do not behave as you expect, see [Troubleshoot multi-level thresholds](mltg-troubleshoot.md).

Multi-level thresholds are different from Multi-Level Signal Escalation, which notifies tiers of recipients while a signal stays open. For more information, see [Multi-Level Signal Escalation](multi-level-signal-escalation.md).
