---
title: "Batch Job Monitoring"
description: "Track batch jobs with ML-based insights that flag delays, failures, and anomalies."
reading_time: 4
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:40:16.732Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cb7b3b32-ac32-45f7-9be4-51d46134c6fa"
---

Batch Job Monitoring (BJM) tracks every batch job running across your environment. ML-based insights flag delays, failures, and abnormal behavior so you do not have to keep tabs on each job by hand.

A batch job is a set of background processes you group together. Processes have identifiers and arguments, and a job can be scheduled or ad hoc.

**BJM is a separate module, not a screen inside the HEAL console.** When installed and configured, it is reached from the user menu → **External Links** and opens in its own browser tab. If BJM is not set up for your environment, the entry does not appear.

**Prerequisite.** BJM is a separate module. An administrator must install and configure it, register it as an external link, and define the batch jobs, groups, and servers before any data appears. If BJM is not set up, it will not show under External Links.

## Open BJM {#open-bjm}

When the BJM module is installed and configured, you can reach it from the user menu.

1.  Click the **user icon** in the top-right corner.
2.  Click **External Links**. HEAL supports multiple external links and lists every BJM application.
3.  Click the batch job application you want. It opens in a new tab.

![Open BJM from External Links](https://docs.healsoftware.ai/v2.4.2/assets/media/id_352bd7e847_560693627d34-r1.png)

## Batch Job Summary {#batch-job-summary}

![Batch Job Summary](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f59c5fd837_35e9da885407.png)

**1\. Date picker.** Pick any date to see jobs scheduled for that day.

**2\. Filter by Group.** Pick a group to see jobs in that group.

**3\. Filter by SOL.** Pick a server to see jobs on that server. A **SOL** (SOL IDs) is the unique identifier of the server a job runs on; each job runs on one server, and log files are kept per server with unique names.

**4\. Status.** A job is in one of these states.

-   **Yet to run.** Scheduled for today, but the scheduled time has not been reached.
-   **Running.** Running right now.
-   **Not Started.** The scheduled start has passed, but execution has not begun.
-   **Completed.** Execution ended. Completion result:
    -   **Success.** Ended successfully.
    -   **Failure.** Ended unsuccessfully.
    -   **Unknown.** A technical error or status-code mapping issue means HEAL cannot tell if the job succeeded or failed.

**5\. Top 5 worst groups.** Five groups with the most failed jobs.

-   **Group name.**
-   **Total Jobs.** Total in the group.
-   **Completed.** Jobs that finished.
-   **Time Taken.** Last job end time minus first job start time, in seconds.
-   **Failed.** Percentage of failed jobs.

**6\. Top 5 worst SOLs.** Five SOL IDs with the most failed jobs. Same columns plus **Total Time Taken** for the SOL.

Long SOL names are truncated — hover the SOL name for the full string. Use the **Filter by SOL** and **Filter by Group** boxes to narrow the summary; one group can belong to multiple SOLs.

![Filter by SOL](https://docs.healsoftware.ai/v2.4.2/assets/media/id_df50256224_f3db5bbd4f40.png)

Click the menu icon and pick **Download as CSV file** to save the group or server summary.

## Job details {#job-details}

Click **Job Details** to see every configured job. In Job Summary, click **see more** to page through all jobs for a server.

![Job Details list](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1dd2041172_a705bf049a40.png)

From Job Summary you can drill in several ways:

-   Click a **SOL name** to see all jobs on that server (the name shows in the **SOL IDs** box).
-   Click a **group name** to see all jobs in that group.
-   Click a **status bar** (for example, Success or Completed) to see jobs in that status.
-   Search a group or server by full or partial name to see all jobs that belong to it.

![Jobs filtered by SOL](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f8f7fe76e4_5411725f39d4.png)

## Process details {#process-details}

Click any job ID in Job Details to see its processes. The Process Details section shows the process name, arguments, and the number of servers running the process. Click any process to see its details and the server paths. If a job has no processes, an empty view is shown.

![Process details](https://docs.healsoftware.ai/v2.4.2/assets/media/id_ef6ef5ecf6_220616959038.png)

## Historical data {#historical-data}

Click **Historical Data** to see jobs from past dates. If you select a non-present run-on date in Job Summary and then open Historical Data, that date carries over; otherwise the historical view defaults to yesterday.

Historical data has two layouts:

-   **Table View.** A sortable, row-per-entry table of the group or server summaries — total jobs, failed jobs, jobs processed, and total time taken — best for scanning many groups at once or exporting. Hover a SOL IDs for the full SOL name, and use the menu icon and **Download as CSV file** to save the summary.
-   **Tile View.** One widget per defined group. Click **1 day** for the last day relative to the run-on date, or **30 days** for the last 30 days; click **see more** to open Job Details for that group.

![Historical data Table and Tile views](https://docs.healsoftware.ai/v2.4.2/assets/media/id_4f6613a23c_e90552bfc9c0.png)

In the 30-day tile view, hover any data point for that day's details:

-   **Total Jobs.** Total jobs that day.
-   **Failed Jobs.** Failed jobs that day.
-   **Jobs Processed.** Processed jobs that day.
-   **Total Time Taken.** Time taken to process the jobs, in minutes.

![30 days historical data](https://docs.healsoftware.ai/v2.4.2/assets/media/id_f6f0ce05dd_55769fcdcc39.png)

## Batch job alerts {#batch-job-alerts}

HEAL raises a batch job alert when:

-   A batch job does not start at its expected start time.
-   A batch job takes longer than expected to complete (delay starting, slow run, or both).
-   A batch job behaves abnormally compared to its baseline.

Next

-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
-   [Transaction Monitoring](user-guide-transaction-monitoring.md) — transaction health across services.
-   [HEAL Health KPIs](heal-health-kpis.md) — monitor HEAL itself.
