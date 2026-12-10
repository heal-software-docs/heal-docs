---
title: "Monitor and Retrigger Roll-Up Jobs"
description: "View the roll-up schedulers and failed roll-up jobs in the Classic Control Center, and retrigger the failed jobs."
reading_time: 3
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.484Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "9b03daec-0773-4f5b-b397-49bfdf71ee5b"
---

**Classic Control Center**

Roll-up jobs aggregate the 1-minute collated KPI data into 15-minute, 30-minute, 60-minute and 1440-minute indices (see [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md)). Use **Setup &gt; Scheduler** and **Setup &gt; Jobs** in the Classic Control Center to view the roll-up schedulers, find the failed roll-up jobs and their failure reasons, and retrigger the failed jobs.

## Before you start {#before-you-start}

-   The roll-up jobs are set up in the Percona DB: the recurring jobs are enabled and the historical (non-recurring) jobs are inserted as described in [Roll-Up Database Changes &amp; Queries](roll-up-data-guide-db-changes-and-queries.md).
-   For the limits on running roll-up jobs in parallel, see the notes under **Non-Recurring Jobs** in [Roll-Up Database Changes &amp; Queries](roll-up-data-guide-db-changes-and-queries.md).
-   Setup &gt; Scheduler and Setup &gt; Jobs are in the Classic Control Center. For its address, see [Control Center Overview](control-center-overview.md).

## <span id="retrigger-rollup-data"></span>Retrigger Rollup Data in Control Center UI {#retrigger-rollup-data-in-control-center-ui}

To configure and manage roll-up jobs in Control Center, follow the steps below:

1.  Log in to the Control Center UI.
2.  Navigate to **Setup &gt; Scheduler** to view and modify scheduled jobs.
3.  The Scheduler page appears. Click the **Manage Schedulers** pod to view the list of schedulers.
    
    > Note: The total count of schedulers is displayed in the Manage Scheduler tab.
    
4.  All schedulers are listed with the following details:
    -   **Name:** Name of the scheduler service.
    -   **Job Type:** The type of job.
    -   **Argument Details:** Click the "eye" icon to view the argument details. This provides information about the type of argument and the respective queue.
    -   **Cron Expression:** Specifies the roll-up aggregation duration. For example, `*5/15*` means that for 15-minute aggregation, data is collated every 5th minute.
    -   **Start Time:** Indicates the start date and time of the roll-up data.
    -   **End Time:** Indicates the end date and time set to stop the roll-up data.
    -   **Last Modified By:** Specifies the user who made the recent changes.
    -   **Last Modified On:** Indicates the date and time of the recent changes.
5.  To display the number of failed jobs and their details, navigate to **Setup &gt; Jobs** and select a specific time.
6.  Under the Job Name, hover over the "i" icon to view the aggregation time.
7.  Under the argument details, hover over the "eye" icon to view the argument duration, lag\_duration time, and other details.
8.  Under the Status, hover over the "i" icon to view the failure reason.
9.  Retrigger the failed roll-up jobs manually. To retrigger failed jobs:
    -   Select the failed job names you want to retrigger and click the dropdown in the left corner.
    -   Select **ReTrigger**. The recommended maximum number of jobs to retrigger in parallel is 3.
    -   After a successful retrigger, a confirmation message appears: "Retrigger action on selected jobs is successful".
10.  To filter jobs based on scheduler names, click the filter icon and select the Scheduler Name. Choose the required name and click **Apply** to see the specific failed jobs related to the selected scheduler name. The specific list is displayed. Select the jobs and retrigger them.

**Related**

-   [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md) — what roll-up does and when each roll-up duration is collated.
-   [Roll-Up Database Changes &amp; Queries](roll-up-data-guide-db-changes-and-queries.md) — the job IDs and the database changes for recurring and non-recurring roll-up jobs.
-   [Roll-Up Consul Keys and Verification](roll-up-data-guide-consul-keys.md#post-roll-up-verification) — the Consul keys, and the index sizes to check after the roll-up.
-   [Control Center Overview](control-center-overview.md) — find other Control Center tasks.
