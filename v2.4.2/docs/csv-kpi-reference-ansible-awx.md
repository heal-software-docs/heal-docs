---
title: "Ansible AWX KPI reference"
description: "KPI names, identifiers, units and descriptions for Ansible AWX in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.893Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4d496bc1-e2ac-4af1-ac4e-7f8b82fed934"
---

Component key: `Ansible AWX`. Inventory type: Services.

## Callback Receiver {#callback-receiver}

Category identifier: `awx_callback_receiver`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CR Events Queue Size Redis | `awx_CrEventsQueueSizeRedis` | Count | Current number of events in redis queue. Sustained growth indicates event processing backlog. |
| CR Events Popped Redis | `awx_CrEventsPoppedRedis` | Count | Number of events popped from redis (cumulative); rate derived downstream. |
| CR Events In Memory | `awx_CrEventsInMemory` | Count | Current number of events in memory (in transfer from redis to db). |
| CR Batch Events Errors | `awx_CrBatchEventsErrors` | Count | Number of times batch insertion failed (cumulative). Any growth indicates database insert problems. |
| CR Events Insert DB Seconds | `awx_CrEventsInsertDbSeconds` | Seconds | Total time spent saving events to database (cumulative); rate derived downstream. |
| CR Events Insert DB | `awx_CrEventsInsertDb` | Count | Number of events batch inserted into database (cumulative); rate derived downstream. |
| CR Events Broadcast | `awx_CrEventsBroadcast` | Count | Number of events broadcast to other control plane nodes (cumulative). |
| CR Batch Insert Sum | `awx_CrBatchInsertDbSum` | Count | Cumulative events batch inserted into database (histogram \_sum) per node. Average batch size = \_sum / \_count derived downstream. True P95 (histogram\_quantile) requires le-keyed bucket extraction - use ##node@@le##\_bucket variant if quantiles are required. |
| CR Batch Insert Count | `awx_CrBatchInsertDbCount` | Count | Cumulative number of batch database insertions (histogram \_count) per node. |
| CR Event Processing Avg Seconds | `awx_CrEventProcessingAvgSeconds` | Seconds | Average processing time per event per callback receiver batch. |

## Database {#database}

Category identifier: `awx_database`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DB Connections | `awx_DatabaseConnectionsTotal` | Count | Number of connections to database. |

## Dependency Manager {#dependency-manager}

Category identifier: `awx_dependency_manager`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DM Get Tasks Seconds | `awx_DmGetTasksSeconds` | Seconds | Time spent loading pending tasks from db. |
| DM Generate Dependencies Seconds | `awx_DmGenerateDependenciesSeconds` | Seconds | Time spent generating dependencies for pending tasks. |
| DM Schedule Seconds | `awx_DmScheduleSeconds` | Seconds | Time spent in running the entire \_schedule. |
| DM Schedule Calls | `awx_DmScheduleCalls` | Count | Number of calls to \_schedule after lock is acquired (cumulative); rate derived downstream. |
| DM Recorded Timestamp | `awx_DmRecordedTimestamp` | timestamp | Unix timestamp when dependency manager metrics were last recorded. Age = now - value computed downstream. |
| DM Pending Processed | `awx_DmPendingProcessed` | Count | Number of pending tasks processed (cumulative). |

## Dispatcher {#dispatcher}

Category identifier: `awx_dispatcher`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Dispatcher Pool Scale Up Events | `awx_DispatcherPoolScaleUpEvents` | Count | Number of times local dispatcher scaled up a worker since startup (cumulative). |
| Dispatcher Pool Active Task Count | `awx_DispatcherPoolActiveTaskCount` | Count | Number of active tasks in the worker pool when last task was submitted. |
| Dispatcher Pool Max Worker Count | `awx_DispatcherPoolMaxWorkerCount` | Count | Highest number of workers in worker pool in last collection interval (about 20s). |
| Dispatcher Availability | `awx_DispatcherAvailability` | Ratio | Fraction of time (in last collection interval) dispatcher was able to receive messages. Multiply by 100 for availability %. |

## Instance Resources {#instance-resources}

Category identifier: `awx_instance_resources`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Instance Capacity | `awx_InstanceCapacity` | Count | Capacity of each node in the system (forks). Input for Instance Capacity Utilization together with consumed/remaining capacity. |
| Instance CPU | `awx_InstanceCpu` | Count | CPU cores on each node in the system. |
| Instance Memory | `awx_InstanceMemory` | Kilobytes | RAM (Kb) on each node in the system. |
| Instance Info | `awx_InstanceInfo` | Number | Info about each node - value 1.0 per instance; attribute identifies the hostname (labels also carry node\_type version enabled managed\_by\_policy). |
| Instance Consumed Capacity | `awx_InstanceConsumedCapacity` | Count | Consumed capacity of each node in the system. Input for Instance Capacity Utilization. |
| Instance Remaining Capacity | `awx_InstanceRemainingCapacity` | Count | Remaining capacity of each node in the system. Input for Instance Capacity Utilization. |

## Inventory {#inventory}

Category identifier: `awx_Inventory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Organizations | `awx_OrganizationsTotal` | Count | Number of organizations. |
| Users | `awx_UsersTotal` | Count | Number of users. |
| Teams | `awx_TeamsTotal` | Count | Number of teams. |
| Inventories | `awx_InventoriesTotal` | Count | Number of inventories. |
| Projects | `awx_ProjectsTotal` | Count | Number of projects. |
| Job Templates | `awx_JobTemplatesTotal` | Count | Number of job templates. |
| Workflow Job Templates | `awx_WorkflowJobTemplatesTotal` | Count | Number of workflow job templates. |
| Schedules | `awx_SchedulesTotal` | Count | Number of schedules. |
| Hosts | `awx_HostsTotal` | Count | Number of hosts. \[group: all/active\] |

## Jobs {#jobs}

Category identifier: `awx_jobs`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Running Jobs | `awx_RunningJobsTotal` | Count | Number of running jobs on the system (instantaneous). |
| Pending Jobs | `awx_PendingJobsTotal` | Count | Number of pending jobs on the system (instantaneous). |
| Jobs by Status | `awx_StatusTotal` | Count | Status of job launched - cumulative count per status; rate derived from counter delta per interval downstream. \[group: waiting/running/pending/successful/error/failed/canceled\]. |
| Instance Jobs by Launch Type | `awx_InstanceLaunchTypeTotal` | Count | Type of job launched - cumulative count grouped node#launch\_type; rate derived downstream. \[group: manual/relaunch/scheduled per node dldcpransc01/02\]. |
| Instance Jobs by Status | `awx_InstanceStatusTotal` | Count | Status of job launched per node - cumulative count grouped node#status; rate derived downstream. \[group: successful/failed/error/canceled per node\]. |

## Licensing {#licensing}

Category identifier: `awx_licensing`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| License Instance Total | `awx_LicenseInstanceTotal` | Count | Total number of managed hosts provided by your license. Input for License Utilization together with License Instance Free. |
| License Instance Free | `awx_LicenseInstanceFree` | Count | Number of remaining managed hosts provided by your license. Input for License Utilization. |

## Sessions {#sessions}

Category identifier: `awx_sessions`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Sessions | `awx_SessionsTotal` | Count | Number of sessions. \[group: all/user/anonymous\]. |

## Subsystem Metrics {#subsystem-metrics}

Category identifier: `awx_subsystem_metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Subsystem Pipe Execute Seconds | `awx_SubsystemPipeExecuteSeconds` | Seconds | Time spent saving metrics to redis grouped node#subsystem. \[group: dispatcherd/callback\_receiver per node\]. |
| Subsystem Pipe Execute Calls | `awx_SubsystemPipeExecuteCalls` | Count | Number of calls to pipe\_execute (cumulative) grouped node#subsystem; rate derived downstream. |
| Subsystem Send Metrics Seconds | `awx_SubsystemSendMetricsSeconds` | Seconds | Time spent sending metrics to other nodes grouped node#subsystem. |

## System {#system}

Category identifier: `awx_system`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System Info | `awx_SystemInfo` | Number | AWX system information - constant 1.0 per scrape; the attribute identifies the license\_type label (sample: trial). Also carries tower\_version/license\_expiry labels in the exposition. Liveness signal for the metrics endpoint. |

## Task Manager {#task-manager}

Category identifier: `awx_task_manager`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| TM Get Tasks Seconds | `awx_TmGetTasksSeconds` | Seconds | Time spent in loading tasks from db. |
| TM Start Task Seconds | `awx_TmStartTaskSeconds` | Seconds | Time spent starting task. |
| TM Process Running Tasks Seconds | `awx_TmProcessRunningTasksSeconds` | Seconds | Time spent processing running tasks. |
| TM Process Pending Tasks Seconds | `awx_TmProcessPendingTasksSeconds` | Seconds | Time spent processing pending tasks. |
| TM Schedule Seconds | `awx_TmScheduleSeconds` | Seconds | Time spent in running the entire \_schedule. |
| TM Schedule Calls | `awx_TmScheduleCalls` | Count | Number of calls to \_schedule after lock is acquired (cumulative); rate derived from delta downstream. |
| TM Recorded Timestamp | `awx_TmRecordedTimestamp` | timestamp | Unix timestamp when task manager metrics were last recorded. Age = now - value computed downstream. |
| TM Tasks Started | `awx_TmTasksStarted` | Count | Number of tasks started (cumulative); rate derived downstream. |
| TM Running Processed | `awx_TmRunningProcessed` | Count | Number of running tasks processed (cumulative). |
| TM Pending Processed | `awx_TmPendingProcessed` | Count | Number of pending tasks processed (cumulative). |
| TM Tasks Blocked | `awx_TmTasksBlocked` | Count | Number of tasks blocked from running (cumulative); nonzero indicates starvation of task execution. |
| TM Commit Seconds | `awx_TmCommitSeconds` | Seconds | Time spent in db transaction including on\_commit calls. |

## Workflow Manager {#workflow-manager}

Category identifier: `awx_workflow_manager`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| WM Schedule Seconds | `awx_WmScheduleSeconds` | Seconds | Time spent in running the entire \_schedule. |
| WM Schedule Calls | `awx_WmScheduleCalls` | Count | Number of calls to \_schedule after lock is acquired (cumulative); rate derived downstream. |
| WM Recorded Timestamp | `awx_WmRecordedTimestamp` | timestamp | Unix timestamp when workflow manager metrics were last recorded. Age = now - value computed downstream. |
| WM Spawn Workflow Graph Jobs Seconds | `awx_WmSpawnWorkflowGraphJobsSeconds` | Seconds | Time spent spawning workflow tasks. |
| WM Get Tasks Seconds | `awx_WmGetTasksSeconds` | Seconds | Time spent loading workflow tasks from db. |
