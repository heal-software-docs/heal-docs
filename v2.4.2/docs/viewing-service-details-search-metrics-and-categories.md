---
title: "Searching and Analyzing KPIs"
description: "Search service metrics and KPI categories, then analyze the trends you select."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:34.988Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9e90edc1-f0f6-4de3-9a01-d0a53e263631"
---

**Classic HEAL UI**

## Search metrics and categories {#search-metrics-and-categories}

Click the search box to see every metric in a category, then pick the ones you want. Data for the selected metrics is shown.

![Selected metrics view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_de5b4a8a30_3e9ae19c5b61-r1.png)

HEAL keeps your selection across cluster and instances. If you pick three KPIs for one instance and switch to another, the new instance shows those same three. **All** shows every KPI you ever selected; **Events** filters down to KPIs with events. Use the icon in the left pane to search KPI categories by full or partial name.

## KPI event details {#kpi-event-details}

Hover a KPI point to read its timestamp and value. Select an event marker when available to inspect the recorded event details. Threshold markers can use Low, Warning or Critical colors; a marked reading does not by itself prove that an event or anomaly was created. Compare the event time with the anomaly timeline.

![KPI event details](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7840f1bc88_759699e7547e-r1.png)

**1.** Date and time the event occurred.

**2.** KPI value at that moment.

**3.** The condition or range recorded for the event. For a configured threshold, compare its operator and value with the event severity and the applicable occurrence counts.

**4.** Forensics linked to the event. Shows `NA` when none are available.

**Anomaly score.** For an MLE-generated event, a value from 0 to 1 that indicates the anomaly score. It is not shown for SOR events.

**Cluster and instance readings.** The same KPI is collected for the cluster as a whole and for each instance, and each level is evaluated against its own thresholds. For how to switch between them and read the severity marks on a chart, see [KPI Data at Cluster and Instance Level](viewing-kpi-data-cluster-instance.md).

## KPI full view and descriptions {#kpi-full-view-and-descriptions}

Click the expand icon in any KPI pod to open the full view.

![KPI full view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_597b3d5ac2_6bc457bb8e2c-r1.png)

Hover any KPI name in a pod to see its description. If none is available, the message reads "KPI description not available".

![KPI description hover](https://docs.healsoftware.ai/v2.4.2/assets/media/id_993f232b00_abe80b93a02d-r1.png)

## Group KPIs {#group-kpis}

Group KPI pods have an attribute legend for the members plotted together. This is separate from the Low, Warning and Critical severity legend. Click the group pod's legend icon to see its attributes; attributes with events come first. Search the tooltip of a group metric pod (partial or full match) to pick or drop attributes, and the pod updates to show data for the selected ones.

![Group KPIs overview](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e8984db0a1_ea09242ab45e-r1.png)

## Legends {#legends}

Click **Legends** for a color-coded key to everything on the dashboard.

![Service Details legends](https://docs.healsoftware.ai/v2.4.2/assets/media/id_0444f2ba95_a5c95a473fe7.png)

Click the help icon at any time to open in-screen help for the dashboard.

![Service Details help panel](https://docs.healsoftware.ai/v2.4.2/assets/media/id_302d68c5a1_8aaf5e1eb545-r1.png)

## External dashboard link {#external-dashboard-link}

If you have a Grafana dashboard for an application in HEAL, the Service Details screen shows an **External Dashboard** link. Click it to open the Grafana dashboard in a new tab, with this service pre-selected. If the service belongs to several applications, a dropdown lets you pick the right dashboard.

![External dashboard link](https://docs.healsoftware.ai/v2.4.2/assets/media/id_deed68a7a9_a0c6fb32d040-r1.png)

Next

-   [Application Summary](application-summary.md) — the application-level drill-down.
-   [How Detection Works](aiops-how-detection-works.md) — how HEAL turns operating ranges into events and signals.
-   [Viewing Application Health](viewing-application-health.md) — read health across the whole application.
