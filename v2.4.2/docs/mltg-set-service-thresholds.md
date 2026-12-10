---
title: "Set KPI thresholds for a service"
description: "Set Low, Warning, and Critical conditions for service KPIs, including the KPIs of HEAL's own modules"
reading_time: 5
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.149Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5bb1dbbc-b0e7-4af9-8253-72f4b192f195"
---

On the **Monitoring Thresholds** page, you set the threshold conditions for the KPIs of a service. A condition defines when a reading is a violation. The Persistence and Suppression values in the anomaly settings decide when a violation records an event. For more information, see [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md).

Use the **Component Based** tab for host and component KPIs and the **Transaction Based** tab for transaction KPIs. For availability KPIs, see [Set the severity for availability KPIs](mltg-set-availability-severity.md). To give one KPI on one instance its own threshold, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).

## Before you begin {#before-you-begin}

Make sure that each level that you need is selected in the anomaly settings of the service. A level that is disabled there, or at a parent scope, is unavailable on this page.

**Caution:** Saving thresholds closes the open anomalies in the service, even if KPIs are still breaching. Signals whose anomalies all close also close, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="open-monitoring-thresholds"></span>To open the Monitoring Thresholds page {#to-open-the-monitoring-thresholds-page}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Control Center** (the gear icon). To see the name of an icon, point to it.
2.  Click **Monitoring**, and then click the **Thresholds** card.
3.  In the upper-right corner of the page, make sure that the correct account is selected.
4.  In the **Application** list, select the application, and then, in the **Service** list, select the service. If you change the application, select the service again.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ncc-11-monitoring-thresholds.png" alt="Control Center with Monitoring selected and the Thresholds card, described as Set and handle thresholds at the service level." style="max-width:100%;height:auto"><figcaption>The Thresholds card under Monitoring.</figcaption></figure>

## <span id="component-kpi"></span>To set a threshold for a host or component KPI {#to-set-a-threshold-for-a-host-or-component-kpi}

1.  Click the **Component Based** tab.
2.  In the **Search Metric Name or Category** box, type the name or category of the KPI.
3.  Find the row of the KPI that you want to evaluate. Use the **instances** row for the readings of each instance. Use the **clusters** row for the cluster-level value, which HEAL aggregates from the instances. The following table describes the columns.
    
    | Column | Description |
    | --- | --- |
    | Check box at the left of the row | Selects the row for **Bulk Actions**. It does not turn on a threshold. |
    | **Metric Name** and **Category** | The KPI and its category. |
    | **Level** | The evaluation level, not a severity level. The **instances** row is the rule for the readings of each instance. The **clusters** row is the rule for the cluster-level value. The two rows are separate rules: saving one row does not change the other. |
    | **Low**, **Warning**, and **Critical** | One cell for each level. Each cell has a check box, an operation list, and a value box. |
    | **Unit** | The unit of the values that you type, such as Percentage or Count. |
    
4.  For each level that you want, select the check box in the cell of that level. To remove a level, clear its check box.
5.  In the operation list, select an operation, and then type the value in the unit of the row. The following table describes the operations.
    
    | Operation | A reading is a violation when it is | Example |
    | --- | --- | --- |
    | **&gt;** (greater than) | Higher than the value. | &gt; 60 matches 61, but not 60. |
    | **&lt;** (less than) | Lower than the value. | &lt; 40 matches 39, but not 40. |
    | **&lt;&gt;** (not between) | Lower than the first value or higher than the second value. The cell shows two value boxes for this operation: type the lower value in the first box. | &lt;&gt; 20 and 80 matches 15 and 82, but not 20 or 80. |
    
6.  Make sure that the levels leave a normal range, that is, a range of values that matches no level. If they do not, the save fails. For example, Low &gt; 10 with Warning &lt; 20 fails, because every value matches at least one level.
7.  Click **Save**.
8.  To verify, search for the KPI again, and then check the saved values in its row.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-component-based-operations.png" alt="The Component Based tab for App-1 and Ser-1. CPU KPIs appear on a clusters row and an instances row, and the operation list is open with the less than, greater than, and not between operations." style="max-width:100%;height:auto"><figcaption>The Component Based tab with the operation list open.</figcaption></figure>

Levels can overlap. Each level counts its own violations. If several levels are due to record an event on the same reading, HEAL records one event at the highest severity. For a worked example, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## <span id="transaction-kpi"></span>To set a threshold for a transaction KPI {#to-set-a-threshold-for-a-transaction-kpi}

1.  Click the **Transaction Based** tab.
2.  In the **Search Metric Name or Category** box, type the name or category of the KPI.
3.  In the row for the KPI, check the **Unit**. Type all values in that unit. For example, a row in Milliseconds needs values in milliseconds.
4.  Set each level as described in steps 4 through 6 of the preceding procedure.
5.  Click **Save**.
6.  To verify, search for the KPI again, and then check the saved values in its row.

A threshold for one KPI does not apply to a related KPI. For example, a threshold for **Fail** does not apply to **Fail %**.

## <span id="several-kpis"></span>To set the same threshold for several KPIs {#to-set-the-same-threshold-for-several-kpis}

1.  On the **Component Based** or **Transaction Based** tab, select the check box at the left of each KPI row. Select only KPIs that use the same unit.
2.  In the **Bulk Actions** list, select **Update thresholds**. A pane opens and lists the KPIs under **Selected Metrics**. On the **Component Based** tab, the pane is titled **Threshold - Component**.
3.  For each level that you want to set, select its check box. A level that you leave cleared keeps its current settings.
4.  For each selected level, select the operation, and then type the value.
5.  Click **Save**.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-threshold-component-panel.png" alt="The Threshold - Component pane opened from Bulk Actions. It lists CPU Busy under Selected Metrics and has a Low, Warning, and Critical block, each with a check box, an operation list, and a value box, and the Save and Cancel buttons." style="max-width:100%;height:auto"><figcaption>The Threshold - Component pane.</figcaption></figure>

## <span id="heal-modules"></span>Thresholds for HEAL's own modules {#thresholds-for-heal-s-own-modules}

HEAL's own modules are services in the HEAL self-monitoring account (healhealth), and they take thresholds like any other service. You can view all the KPIs in Control Center for the HEAL modules like Supervisor Controller, Action Detector, Event Detector, Redis, A1 Event Handler, Redis Microservice, Notification Processor, HEAL UI service, and CC UI service. You can set threshold for these KPIs at service level and instance level using Control Center: select the self-monitoring account and the module's service, and then follow the procedures on this page; for one instance, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).

For what each module does, see [HEAL Services Overview](heal-services-heal-services-overview.md). To view the health of these services, see [Viewing HEAL Platform Health](heal-health-kpis.md).

## Next step {#next-step}

Continue with the task that applies:

-   If the service has availability KPIs, see [Set the severity for availability KPIs](mltg-set-availability-severity.md).
-   To give one instance its own threshold, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).
-   For a group KPI, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md).
-   Otherwise, see [Set your signal notification preferences](mltg-set-notification-preferences.md).
