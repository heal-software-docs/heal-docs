---
title: "Set the severity for availability KPIs"
description: "Turn on availability violations and choose one severity"
reading_time: 2
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.590Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f8e4ab46-63b9-4217-9ace-dbbc41875d02"
---

Availability KPIs report only up (1) or down (0), so they have no threshold value. For each availability KPI of a service, you turn on violations and choose one severity. A reading of 0 is a violation. The Persistence and Suppression values of that severity decide when a violation records an event. HEAL takes them from the **Anomaly Configurations** card that matches the collection interval of the KPI.

The severity applies to the KPI as a whole. For an availability KPI that reports several attributes, you set one severity for the KPI on the **Availability Based** tab. You do not set a severity for each attribute in the **Set Threshold** dialog box.

## Before you begin {#before-you-begin}

Make sure that the severity that you need is available from the anomaly settings of the service and its parent scopes. For more information, see [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md).

**Caution:** Saving the **Availability Based** tab closes the open anomalies in the service, even if KPIs are still breaching. Signals whose anomalies all close also close, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="open-availability-based"></span>To open the Availability Based tab {#to-open-the-availability-based-tab}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Control Center** (the gear icon). To see the name of an icon, point to it.
2.  Click **Monitoring**, and then click the **Thresholds** card.
3.  In the upper-right corner of the page, make sure that the correct account is selected.
4.  In the **Application** list, select the application, and then, in the **Service** list, select the service.
5.  Click the **Availability Based** tab.

## <span id="set-availability-severity"></span>To set the severity for an availability KPI {#to-set-the-severity-for-an-availability-kpi}

1.  In the **Search Metric Name** box, type the name of the KPI.
2.  In the row for the KPI, select the check box directly to the left of the **Low**, **Warning**, and **Critical** buttons. This check box turns on violations for the KPI. The check box at the far left of the row only selects the row for **Bulk Actions**.
3.  Click **Low**, **Warning**, or **Critical**. You can select only one severity for each KPI. A blue highlight marks the selected button; it is not a severity color.
4.  Click **Save**.
5.  To verify, search for the KPI again, and then make sure that its severity check box is selected and that the correct severity button is highlighted.

<figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-12-availability-based.png" alt="The Availability Based tab. Each row has a check box at the far left, the metric name, and in the Severity column a check box followed by Low, Warning, and Critical buttons. Save and Reset are at the bottom." style="max-width:100%;height:auto"><figcaption>The Availability Based tab. No KPI is turned on in this example, and some metric names are hidden.</figcaption></figure>

If the severity check box of a KPI is cleared, HEAL still collects the KPI and shows its status. HEAL does not open anomalies for the KPI.

## Next step {#next-step}

Continue with the task that applies:

-   To give one instance its own threshold, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).
-   For a group KPI, see [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md).
-   Otherwise, see [Set your signal notification preferences](mltg-set-notification-preferences.md).
