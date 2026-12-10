---
title: "Roll-Up Jobs & UI Data Standards"
description: "Roll-up job IDs, UI data-viewing standards, and how visible data counts are derived."
reading_time: 3
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T07:52:00.273Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f1f8050c-0b7f-45a3-b519-594db8a79a98"
---

## Job IDs in the Database {#job-ids-in-the-database}

The following job IDs are defined in the database to differentiate recurring and non-recurring jobs:

| DB ID | Job Type | Trigger Condition |
| --- | --- | --- |
| 340 | Recurring jobs | Triggered via a cron expression |
| 341 | Non-recurring jobs | Triggered without a cron expression |

## UI Data Viewing Standards {#ui-data-viewing-standards}

The table below defines the UI data viewing interval and expected number of data points for each data range:

| Data Range | Collation Interval | Data Points | Collation Duration |
| --- | --- | --- | --- |
| 30 min | Every minute | 30 data points | 1 min |
| 1 hour | Every minute | 60 data points | 1 min |
| 4 hours | Every 15 minutes | 16 data points | 15 min |
| 12 hours | Every 30 minutes | 24 data points | 30 min |
| 24 hours | Every 1 hour | 24 data points | 60 min |
| 1 week | Every 1 day | 7 data points | 1440 min |
| 1 month | Every 1 day | 30 data points | 1440 min |

**Explanation:**

-   For a 4-hour duration, data is collated every 15 minutes, resulting in 16 data points.
-   For 12 hours, collation occurs every 30 minutes, resulting in 24 data points.
-   For 24 hours, data is collated hourly, resulting in 24 data points.
-   For a 1-week duration, collation is performed daily, resulting in 7 data points.
-   For a 1-month duration, collation is performed daily, resulting in 30 data points.

The following table summarizes how the data points in the graph are calculated based on the selected time duration:

| Time Duration | Collated Time Duration | Number of Data Points |
| --- | --- | --- |
| Last 30 minutes | Every 1 minute | 30 |
| Last 1 hour | Every 1 minute | 60 |
| Last 4 hours | Every 15 minutes | 16 |
| Last 12 hours | Every 30 minutes | 24 |
| Last 24 hours | Every 60 minutes | 24 |
| Last 1 week | Every 1440 minutes (1 day) | 7 |
| Last 1 month | Every 1440 minutes (1 day) | 30/31 (based on the selected month); 28 (February) / 29 (February leap year) |

## Visible Data Count {#visible-data-count}

The following table provides information on the type of data available for a specific duration:

| Durations | Collation Data Points | Available Data (w.r.t. time) |
| --- | --- | --- |
| Present day – last 7 days | Every 1 min | 30 min, 1 hr, 4 hr, 12 hr, 1 day, 1 week, and 1 month |
| Last 8 days – last 14 days | Every 15 min | 4 hr, 12 hr, 1 day, 1 week, and 1 month |
| Last 15 days – last 21 days | Every 30 minutes | 12 hr, 1 day, 1 week, and 1 month |
| Last 22 days – last 28 days | Every 60 minutes | 1 day, 1 week, and 1 month |
| Last 29 days – last 365 days | Every 1440 minutes (1 day) | 1 week and 1 month |

> Note: To see roll-up details for a particular day, choose a date within the specified duration above.

The following list explains how data is aggregated (rolled up) over time to balance detail and performance:

1.  **Recent data (present – last 7 days)**
    -   Collated every 1 minute (high granularity).
    -   Supports all views: 30 min to 1 month.
    -   Unavailable views: NA.
2.  **Last 8 – 14 days**
    -   Collated every 15 minutes.
    -   Supports views: 4 hrs to 1 month.
    -   Unavailable views: 30 min &amp; 1 hr.
3.  **Last 15 – 21 days**
    -   Collated every 30 minutes.
    -   Supports views: 12 hrs to 1 month.
    -   Unavailable views: 30 min to 4 hrs.
4.  **Last 22 – 28 days**
    -   Collated every 60 minutes (1 hour).
    -   Supports views: 1 day to 1 month.
    -   Unavailable views: 30 min to 12 hrs.
5.  **Last 29 – 365 days**
    -   Collated every 1440 minutes (1 day).
    -   Supports views: 1 week &amp; 1 month.
    -   Unavailable views: 30 min to 1 day.
