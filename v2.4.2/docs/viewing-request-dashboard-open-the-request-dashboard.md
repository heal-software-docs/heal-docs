---
title: "Using the Request Dashboard"
description: "Open the Request Dashboard and analyze request volume, response time, and errors."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.843Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "50ac51b9-c5e7-4750-bc69-22b2db69522f"
---

**Classic HEAL UI**

## Open the Request Dashboard {#open-the-request-dashboard}

The Request Dashboard opens from within a service's Service Details view:

1.  On the **Services** tab, open the service you want and go to its **Service Details** view. See [Viewing Service Details](service-details/index.md).
2.  Click any workload metric — **Errors**, **Slow**, or **Volume** — at the cluster or instance level.
3.  The Request Dashboard opens, scoped to the level you clicked.

## Tagging and grouping {#tagging-and-grouping}

Workload agents auto-discover requests, so the list can grow large fast. Tag the requests you care about (for example, ATM transactions or POS transactions) and use the tag as a filter on the dashboard to narrow the list.

## Request Dashboard at cluster level {#request-dashboard-at-cluster-level}

Click any workload metric (Errors, Slow, or Volume) at cluster level in Service Details to open the cluster-level Request Dashboard.

![Request Dashboard at cluster level](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1b9d52739e_8e809410e2df.png)

**1\. Volume.** Total inbound request count for the service. Shows the volume trend and the per-minute arrival rate.

**2\. Slow.** Total count and percentage of slow requests, plus the top five slow transactions. Successful transactions that respond later than the response-time threshold are slow.

**3\. Failed.** Total count and percentage of failed requests. HTTP 4xx or 5xx, or any error or exception.

**4\. Timed Out.** Total count and percentage of transactions where the session timed out before the response completed — an incomplete request or response.

**5\. Unknown.** Total count and percentage of transactions where the request started but the connection closed before a response.

**6\. Performance.** Per-time-segment breakdown of request performance.

**7\. Top 5 failed requests.** Sorted by descending failure percentage. The percentage next to each request name is the failure rate for that request.

**8\. Top 5 slow requests.** Sorted by descending slow percentage.

**9\. Request list.** Every monitored request, sorted by descending failure percentage by default. Each row shows:

-   **Requests.** Request name.
-   **Volume.** Inbound count for that request.
-   **Success / Success (%).** Total successful and the percentage.
-   **Slow / Slow (%).** Total slow and the percentage.
-   **Failure / Failure (%).** Total failed and the percentage.

**10\. Search.** Find requests by full or partial name.

**11\. Filter.** Open the filter panel.

**12\. Tag filter.** Lists tags set for this service. Default is **ALL**. Pick a tag to narrow the list.

**13\. Tag count.** Number of requests under the selected tag.

Hover any data point in the Performance pod for the per-segment numbers.

![Performance hover detail](https://docs.healsoftware.ai/v2.4.2/assets/media/id_15df79d413_ebb3fe2cb1e0.png)

## Filter requests {#filter-requests}

![Filter dialog](https://docs.healsoftware.ai/v2.4.2/assets/media/id_d380c84dad_aed7d4f0831f.jpg)

Filter on:

-   Total request count
-   Number or percentage of successful requests
-   Number or percentage of failed requests
-   Number or percentage of slow requests

With these comparison operators:

-   Greater Than
-   Less Than
-   Equal To

## View a specific request {#view-a-specific-request}

Click any request in the list to open a screen dedicated to that request.

![Specific request view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f3b87d5264_ab1b11e9dcef.png)

Hover any data point in the **Response Time** pod to see the request's average, min, and max response time at that moment. Different instances of the same transaction can have different response times. Min is the lowest, Max is the highest, Avg is across instances. For a 24-hour period with one data point per hour, Max is the highest value within the last hour.

![Response time hover](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a0b4f0c4f1_5a01c816786f.png)

Click the expand icon in Response Time to open the full view.

![Response time full view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_c454dad60e_d13aba79491b.png)

### Response time percentile {#response-time-percentile}

The **Response Time – Percentile** pod shows response times for five percentiles. Default percentiles are 50, 75, 90, 95, and 99. The historical Control Center workflow allowed up to five custom percentiles per application. Its classic Applications screen may be disabled; see [Transaction Response Time in Percentiles](transaction-response-time-in-percentiles.md) for current availability guidance before requesting a change. If a service belongs to multiple applications, HEAL shows unique percentiles across all of them.

![Response time percentile](https://docs.healsoftware.ai/v2.4.2/assets/media/id_5263e6a5c6_d9789fbfe091.png)

The Response Time graph appears only when HEAL has identified successful or slow requests. With only failed or unknown requests, the graph is empty. The Volume graph appears in both cases. Hover any data point to see the inbound request count and the per-percentile response times. Click the download icon to save as CSV.

Click any percentile color bar to switch that percentile on or off. Disabled percentiles disappear from the graph. Disable every percentile to see the volume graph alone.

![Toggle percentile](https://docs.healsoftware.ai/v2.4.2/assets/media/id_50c69923c9_6e4cc27a6b5d.png)

**Mid-window config changes.** If percentiles are changed at 3 PM (default to 1, 5, 50, 95, 99), the legend shows the new values for the time after 3 PM. Data for the new percentiles is unavailable for the time before 3 PM. If you pick 2:30-3:30 PM, you see default percentiles for 2:30-3:00 PM and the new ones for 3:00-3:30 PM.
