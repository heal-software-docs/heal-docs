---
title: "Consul Keys"
description: "Consul Keys in Roll-Up Data Guide."
reading_time: 4
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T07:52:00.497Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "39e168a8-326c-460f-94c6-18a10d7e0618"
---

## Consul Keys {#consul-keys}

Ensure that the following Consul keys are configured with the required values. If any of the listed keys are missing, add them accordingly.

```
consul kv put service/jobexecutor/accounts/configuration/cache/expire/interval/minutes 5
consul kv put service/jobexecutor/accounts/configuration/cache/max/size 50
consul kv put service/jobexecutor/application/users/configuration/cache/expire/interval/minutes 5
consul kv put service/jobexecutor/application/users/configuration/cache/max/size 100
consul kv put service/jobexecutor/consul/user/login/source false
consul kv put service/jobexecutor/sdg/time/conversion/unit MILLISECONDS
consul kv put service/jobexecutor/user/configuration/cache/expire/interval/minutes 5
consul kv put service/jobexecutor/user/configuration/cache/max/size 100
consul kv put service/schedulerservice/job/update/scheduler/mins 1
consul kv put service/schedulerservice/jobStatusUpdate/enabled true
```

## Module Restart Requirements {#module-restart-requirements}

The following modules must be restarted whenever any modification is made to the Percona DB:

-   Redis Microservice
-   Scheduler Service
-   Job Executor

## Post Roll-Up {#post-roll-up}

After the roll-up completes, the disk size of the rolled-up indices is significantly smaller than the source (1-minute) index. The following tables show the OpenSearch store size and document count per index for three sample weeks.

**Week 1:**

| Index | Store Size | Doc Count |
| --- | --- | --- |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w1 | 2gb | 9322570 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w1\_15mins | 55.3mb | 224419 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w1\_30mins | 30.9mb | 114256 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w1\_60mins | 17.9mb | 62544 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w1\_1440mins | 2.5mb | 5851 |

**Explanation:** compared with the 2 GB source index for Week 1, the roll-up reduces the 15-minute data to 55.3 mb, the 30-minute data to 30.9 mb, the 60-minute data to 17.9 mb, and the 1440-minute data to 2.5 mb.

**Week 2:**

| Index | Store Size | Doc Count |
| --- | --- | --- |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w2 | 3gb | 13940947 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w2\_15mins | 164mb | 438098 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w2\_30mins | 57.5mb | 225287 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w2\_60mins | 33.8mb | 122251 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w2\_1440mins | 4mb | 11596 |

**Explanation:** compared with the 3 GB source index for Week 2, the roll-up reduces the 15-minute data to 164 mb, the 30-minute data to 57.5 mb, the 60-minute data to 33.8 mb, and the 1440-minute data to 4 mb.

**Week 3:**

| Index | Store Size | Doc Count |
| --- | --- | --- |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w3 | 3.8gb | 18288174 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w3\_15mins | 167.7mb | 675565 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w3\_30mins | 87.9mb | 345442 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w3\_60mins | 49.7mb | 185919 |
| heal\_collated\_kpi\_d681ef13-d690-4917-9f3a-6c79b-1\_2026.w3\_1440mins | 6.4mb | 17154 |

**Explanation:** compared with the 3.8 GB source index for Week 3, the roll-up reduces the 15-minute data to 167.7 mb, the 30-minute data to 87.9 mb, the 60-minute data to 49.7 mb, and the 1440-minute data to 6.4 mb.

> Note: These figures show that the roll-up reduces the disk size by approximately 80%.

## Viewing Roll-up Data in HEAL UI {#viewing-roll-up-data-in-heal-ui}

To view the roll-up data, select a specific date and time range to analyze:

1.  Select a specific date. This can be today or a past date.
2.  Choose a time duration. Options include the last 30 minutes, 1 hour, 4 hours, 12 hours, 24 hours, 1 week, or 1 month.
3.  If the chosen time duration is not available for the selected date, a pop-up message appears to inform you.

## Retrigger Rollup Data in Control Center UI {#retrigger-rollup-data-in-control-center-ui}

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

**Next** — Return to the [Operations Overview](operations/index.md) for the full operations workflow, or review [Session Restriction in Keycloak](session-restriction-in-keycloak.md) to harden Control Center access.
