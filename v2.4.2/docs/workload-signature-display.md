---
title: "Workload Signature Display"
description: "See your application's usage pattern as workload-cluster compositions over time."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.248Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "18b478e1-03a5-457b-9bb7-f8b8ef871f22"
---

**Classic HEAL UI** · Requires workload clustering and at least one completed MLE baseline.

Workload Signature Display shows your application's usage pattern as workload-cluster compositions over time. The Machine Learning Engine (MLE) builds clusters during each baseline so you can see what kinds of transaction mixes drive resource use.

## Open the display {#open-the-display}

Open the application's [Application Health](viewing-application-health.md) dashboard, then click **View Application Usage Pattern** to open the Workload Signature Display.

**Prerequisite.** Workload signatures appear only after an administrator enables workload clustering for the application in the back-end configuration and the MLE has completed at least one baseline. Until then, the display has no clusters to show.

## How it works {#how-it-works}

HEAL correlates workload with system behavior. Key system metrics depend on the workload at any moment, so the expected behavior of each component is a function of that workload. During every baseline, the MLE forms workload clusters. Each cluster has a different transaction composition and a different impact on resources across nodes.

The display shows the top three workload clusters for the selected time period and rolls the rest up under **Others**. The number of clusters can change with every MLE baseline. Pick from these time ranges: 1 day, 1 week, 1 month, 2 months, or 3 months.

### Example {#example}

Say an application has three transaction types: T1, T2, and T3. The MLE produces clusters C0, C1, and so on. C0 might contain 50 of T1, 70 of T2, and 20 of T3. Each minute, transactions arrive in some mix and the MLE fits the minute's mix to the closest cluster. The percentage shown for a cluster is how often that cluster matched the mix in the time interval you picked.

## Day view {#day-view}

The Day view plots the workload-cluster mix across a single day, so you can see how the transaction composition shifts hour to hour.

![Day-wise workload signature](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7a7b7244f7_0bbe91dfda18.png)

## Week view {#week-view}

The Week view plots the cluster mix day by day across a week; hover any cluster to see its percentage at that point in time.

![Week-wise workload signature with cluster hover](https://docs.healsoftware.ai/v2.4.2/assets/media/id_d5cdbfda34_1dc92e5fcaf4.png)

## Month views {#month-views}

The 1-, 2-, and 3-month views plot the cluster mix over the longer window so you can spot seasonal or trend-level changes in how your application is used.

![Monthly workload signature](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7b8d720912_f5a175b73de1.png)

Next

-   [Viewing ML Insights Dashboard](viewing-mle-insights-dashboard.md) — AI view of your most important metrics.
-   [Viewing Capacity Heat Map](viewing-capacity-heat-map.md) — weekly capacity trend.
-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
