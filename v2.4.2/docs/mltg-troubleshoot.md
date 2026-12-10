---
title: "Troubleshoot multi-level thresholds"
description: "Fix missing, extra, or unexpected anomalies and save errors"
reading_time: 8
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.815Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8dd2e519-a9e1-4211-a4c6-9c84e608d0f3"
---

Each section of this article lists the possible causes of a symptom and their solutions. Find the symptom that you see, and then check each cause in order. For more information about how HEAL evaluates readings, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## <span id="level-unavailable"></span>A severity level is unavailable {#a-severity-level-is-unavailable}

| Cause | Solution |
| --- | --- |
| The level is disabled at a parent scope. A level disabled at the account, application, or service is unavailable at every lower scope. | Select the level at each scope where it is cleared, starting with the account, and then set its threshold. For more information, see [Set severity levels and closure counts for an account](mltg-set-account-anomaly-settings.md) and [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md). |

## <span id="save-fails"></span>A threshold cannot be saved {#a-threshold-cannot-be-saved}

| Cause | Solution |
| --- | --- |
| The levels leave no normal range. For example, Low &gt; 10 with Warning &lt; 20 matches every value. | Change the values so that a range of values matches no level, or clear one of the levels. |
| A **&lt;&gt;** (not between) condition is missing a value. | Type both the lower and the upper value. |

## <span id="service-missing"></span>The service is missing from the Service list {#the-service-is-missing-from-the-service-list}

| Cause | Solution |
| --- | --- |
| A different account or application is selected. | Check the account list in the upper-right corner of the page, and then select the application again. Changing the application clears the service. |
| The service is not mapped to the application, or you do not have access to it. | In **Topology**, check the application of the service, and ask your administrator to check your access. |

## <span id="no-anomaly"></span>A KPI breaches, but no anomaly opens {#a-kpi-breaches-but-no-anomaly-opens}

First make sure that no anomaly opened for the KPI. In the Incidents list of the New HEAL UI (UI 2.x), keep the **Type**, **Status**, and **Severity** filters broad. If the service has an incident in the period, look for events of the KPI on the **Timeline** of its signal, including the earlier events. For more information, see [Find and read a signal in the Classic HEAL UI](mltg-read-signals.md). Then, on the chart of the KPI, compare the value of each reading with the saved condition of each level. A run of violating readings with no anomaly usually means that Persistence was not met. For more information, see [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md).

| Cause | Solution |
| --- | --- |
| Someone saved a threshold or anomaly setting in scope after the breach started. HEAL counts violations from zero after each save. | Wait until the breach meets Persistence again after the time of the save, and then check again. |
| The level is disabled at a parent scope. | See [A severity level is unavailable](#level-unavailable). |
| The KPI has no threshold: no level is selected in its row, and it has no instance threshold. | Set a threshold. For more information, see [Set KPI thresholds for a service](mltg-set-service-thresholds.md). |
| The threshold is on the other row of the KPI: **instances** or **clusters**. | On the **Component Based** tab, set the row that evaluates the breaching value: **instances** for the readings of each instance, or **clusters** for the cluster-level value. |
| The severity check box of an availability KPI is cleared. | Select the check box. For more information, see [Set the severity for availability KPIs](mltg-set-availability-severity.md). |
| A group KPI attribute has no block, there is no **ALL** block, and the KPI has no service threshold. The attribute is collected but raises no violations. | Add a block for the attribute. For more information, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md). |
| The breach is shorter than Persistence. One normal reading resets the count, and missing readings freeze it. | If short breaches matter, lower Persistence for that level. |
| The Persistence value that applies is higher than you expect. | See [Persistence or Suppression seems to be ignored](#counts-ignored). |
| The readings are in the normal range or equal to a bound. A reading equal to a bound is not a violation. | Compare the recorded readings with the conditions of each level. For more information, see [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md). |
| An instance threshold or an attribute block replaces the threshold that you changed. | Open the **Set Threshold** dialog box of the KPI on the instance, and check its values. For more information, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md). |
| The KPI is under maintenance. HEAL ignores violations during a maintenance window. | Check the maintenance windows of the service and instance. In the Service Dependency Map of the Classic HEAL UI, a UM icon marks a service, or some of its instances, under maintenance. For more information, see [What happens during a maintenance window](mltg-how-heal-evaluates-thresholds.md#maintenance). |

## <span id="counts-ignored"></span>Persistence or Suppression seems to be ignored {#persistence-or-suppression-seems-to-be-ignored}

| Cause | Solution |
| --- | --- |
| The KPI uses the **Anomaly Configurations** card that matches its collection interval, not the card that you changed. A KPI collected exactly every hour uses **Greater than or equal to 1hr**. | On the Metrics page of the instance, check **Collection Interval (min)**, and then check the values in the matching card. |
| The KPI has an instance threshold or an attribute block, which has its own Persistence and Suppression values. | Open the **Set Threshold** dialog box of the KPI on the instance, and check its values. For more information, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md). |

## <span id="does-not-close"></span>An anomaly does not close {#an-anomaly-does-not-close}

| Cause | Solution |
| --- | --- |
| Readings have not stayed normal for the full Closing Window. Any violation restarts the closing count. | Check the readings of the KPI for the period. |
| The Closing Window is long for the collection interval. For example, Closing Window 30 on a KPI collected every 30 minutes needs about 15 hours of normal readings. | Check the Closing Window value against the collection interval, and lower it for the scope if needed. |
| The KPI is still breaching. Suppression can leave long gaps between events. | Check the readings, not only the Timeline. |
| Missing readings have not exceeded Max Data Breaks. | No action is needed. With Max Data Breaks N, the anomaly closes on missing reading N + 1 if readings do not resume. |
| HEAL data ingestion or background processing, which closes anomalies on missing readings, might not be running. | Make sure that the KPI stopped reporting and that readings were due. Then check HEAL data ingestion and background processing with your platform health checks. If they are healthy, contact HEAL Support with the information in [Information to collect before you contact support](#contact-support). |
| The anomaly closed, but other open anomalies in the signal might keep the signal open. | Check the remaining open anomalies of the signal, and the closure reasons of its closed anomalies, before you treat the open signal as a fault. |

## <span id="too-many-events"></span>An anomaly has too many events {#an-anomaly-has-too-many-events}

| Cause | Solution |
| --- | --- |
| Suppression is 0 or low, so almost every violation records an event. | Raise Suppression for the level that records the events. |
| The KPI moves back and forth across a threshold. Each normal reading resets the count, so each new run of violations can record a new Persistence event. | Move the threshold away from the usual value of the KPI, or raise Persistence. |

## <span id="too-few-events"></span>An anomaly opens, but then records few events {#an-anomaly-opens-but-then-records-few-events}

| Cause | Solution |
| --- | --- |
| Suppression is high for the collection interval. For example, Suppression 30 on a KPI collected every 30 minutes skips events for 15 hours of violations. | Lower Suppression to match how long breaches usually last. |

## <span id="short-anomalies"></span>One problem produces many short anomalies {#one-problem-produces-many-short-anomalies}

| Cause | Solution |
| --- | --- |
| Closing Window is very short, so a brief return to normal closes the anomaly, and the next breach opens a new one. | Raise Closing Window. A useful starting point is the Persistence value of the lowest enabled level. |
| A routine collection gap misses more readings than Max Data Breaks allows. The gap closes the anomaly while the KPI is still breaching. | Set Max Data Breaks higher than the number of readings that a routine gap, such as an agent restart, usually misses. |

## <span id="closed-unexpectedly"></span>Anomalies closed unexpectedly {#anomalies-closed-unexpectedly}

| Cause | Solution |
| --- | --- |
| Someone saved a change to thresholds or anomaly settings. | Read the closure reason of each anomaly, and compare the time with your change records. A continuing breach opens a new anomaly after it meets Persistence again. |
| A maintenance window started. | No action is needed. The closure reason is **Maintenance window**. After the maintenance window, a continuing breach opens a new anomaly when it meets Persistence. |
| The anomalies reached the maximum open duration, which is 6 hours by default. | A breach that lasts for hours usually means that a threshold is too tight for normal operation, or that an incident needs action. Review the thresholds. |
| An attribute of a group KPI was renamed or removed in **Group Values**, so its block no longer matches it. The change closes the open anomaly for that attribute. | Check the attribute and its block. For more information, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md). |

## <span id="cluster-instance-differ"></span>The cluster and instance anomalies of a KPI differ {#the-cluster-and-instance-anomalies-of-a-kpi-differ}

| Cause | Solution |
| --- | --- |
| HEAL evaluates the two separately, and cluster data can arrive later than instance data. | Compare the two anomalies at the same reading time. To see the readings, open the charts of the cluster and of the instance. For more information, see [Read the KPI charts of an instance or a cluster](mltg-read-kpi-charts.md). |
| The **clusters** and **instances** rows have different conditions, or only one of them is set. The cluster value can be in its normal range while one instance breaches. | On the **Component Based** tab, compare each anomaly with its own row. |

## <span id="value-looks-old"></span>The value or severity on a signal looks old {#the-value-or-severity-on-a-signal-looks-old}

| Cause | Solution |
| --- | --- |
| An open anomaly shows its latest event, not its latest reading. Suppression can delay the next event. | Compare the event times with the chart readings, in the same time zone. For more information, see [Find and read a signal in the Classic HEAL UI](mltg-read-signals.md). |

## <span id="fewer-anomalies"></span>Anomaly counts dropped after the upgrade {#anomaly-counts-dropped-after-the-upgrade}

| Cause | Solution |
| --- | --- |
| One continuous breach now produces one anomaly with several events, instead of many anomalies. | Compare event counts, not anomaly counts. Check that violations are still recorded for the KPI. |

## <span id="contact-support"></span>Information to collect before you contact support {#information-to-collect-before-you-contact-support}

If no cause in this article explains the behavior, collect the following information:

-   The account, application, service, instance, and KPI, and for a group KPI, the attribute.
-   Where the threshold is set: the service (clusters or instances row), an instance threshold, or an attribute or **ALL** block.
-   The enabled levels, with their operations, values, Persistence, and Suppression.
-   The collection interval of the KPI.
-   The anomaly ID, start time, status, severity, the latest Timeline event with its time and time zone, and the closure reason if it closed.
-   Any change to thresholds, anomaly settings, or maintenance windows during the period.
