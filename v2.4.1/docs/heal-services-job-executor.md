---
title: "Job Executor"
description: "Configuration reference for the service that runs the daily roll-up (transformation) jobs, with its Consul keys."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.362Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "4c7d8fb5-47ed-4053-8d05-f7ce1d533864"
---

## Job Executor {#job-executor}

### Introduction {#introduction}

Job Executor executes predefined tasks or jobs. It allocates resources, manages job queues, and ensures tasks are executed according to specific priorities and dependencies, optimizing the workflow.

Every day, transformation jobs are carried out to aggregate data, rolling up both the raw data and minutely aggregated transaction and KPI information into indexes.

This tasks is carried out through the use of scripts and crontab scheduling.

For how the roll-up jobs are scheduled and run, see the [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md).

### Consul Keys {#consul-keys}

The Job-Executor module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/jobexecutor/host/availability/health/exp/time 3
service/jobexecutor/host/availability/kpi/lag/time 1
service/jobexecutor/host/availability/kpi/lead/time 1
```

For the Job Executor and Scheduler Service keys that the roll-up requires, see [Roll-Up Consul Keys and Verification](roll-up-data-guide-consul-keys.md).
