---
title: "Supervisor Controller KPI reference"
description: "KPI names, identifiers, units and descriptions for SupervisorController in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.783Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4f61b219-4043-455a-ba56-1628f790f1e8"
---

Component key: `SupervisorController`. Inventory type: Services.

See also: [Supervisor Controller](heal-services-supervisor-controller.md).

## Config {#config}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snapshots | `SupervisorController##@@##Snapshots` | Count | 'refers to the number or frequency of snapshots taken of a system or applications configuration or state, which can be used for backup, recovery, or analysis purposes.' |
| A1 Event Messages Queue Name | `SupervisorController##@@##A1eventMessagesQueueName` | Count | The name of the queue WHERE A1 event messages are stored. |
| Agent Maintenance Queue Name | `SupervisorController##@@##AgentMaintenanceQueueName` | Count | refers to the name of a queue used for maintenance tasks related to the softwares agents. |
| Forensic Notification Queue Name | `SupervisorController##@@##ForensicNotificationQueueName` | Count | The name of the queue where forensic notifications are stored for further analysis in the application. |

## CPU {#cpu}

Category identifier: `AppserverCPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Process CPU Load | `ProcessCpuLoad` | Percentage | The percentage of CPU usage by the process running the server. |

## Drop / Failed Counts {#drop-failed-counts}

Category identifier: `Drop_Failed_Counts`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| External Data Queue Overflows | `SupervisorController##@@##ExternalDataQueueOverflows` | Count | Total number of external data queue overflow events |
| Host Availability Data Queue Overflows | `SupervisorController##@@##HostAvailabilityDataQueueOverflows` | Count | Total number of host availability queue overflow events |

## Error Metrics {#error-metrics}

Category identifier: `Error_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Api Error Count | `SupervisorController##@@##ApiErrorCount` | Count | Total number of failed external DR API calls |
| Command Response Process Errors | `SupervisorController##@@##CommandResponseProcessErrors` | Count | Total number of command response processing errors |
| Request From Invalid Supervisor | `SupervisorController##@@##RequestFromInvalidSupervisor` | Count | Cumulative number of requests received from invalid supervisors grouped by supervisor ID |
| Request From Invalid Component Agent | `SupervisorController##@@##RequestFromInvalidComponentAgent` | Count | Cumulative number of requests received from invalid component agents grouped by agent ID |

## GC-Stats {#gc-stats}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Collection Count | `CollectionCount` | Count | Total number of collections that have occurred. |
| Collection Time | `CollectionTime` | Milliseconds | Approximate accumulated collection elapsed time in milliseconds. |

## Health Info {#health-info}

Category identifier: `Health_Info`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| RMQ Reads | `SupervisorController##@@##RMQReads` | Count | Number of reads from the RabbitMQ. |
| Errors | `SupervisorController##@@##Errors` | Count | It tracks the number of errors encountered. |
| Read Queue Name | `SupervisorController##@@##ReadQueueName` | Count | The name of the queue from which data is being read. |
| Redis Keys Not Available | `SupervisorController##@@##RedisKeysNotAvailable` | Count | Number of Redis keys that are not available. |
| Worker Active Size | `SupervisorController##@@##WorkerActiveSize` | Count | the number of active worker threads in the thread pool. |
| Worker Pool Size | `SupervisorController##@@##WorkerPoolSize` | Count | the maximum number of worker threads in the thread pool. |
| Worker Queue Size | `SupervisorController##@@##WorkerQueueSize` | Count | the size of the work queue for the thread pool. |
| Rmq Write A1 Event Message Data | `SupervisorController##@@##RmqWriteA1EventMessageData` | Count | The data being written to the RabbitMQ for A1 events. |
| Rmq Write Agent Maintenance Message Data | `SupervisorController##@@##RmqWriteAgentMaintenanceMessageData` | Count | Measures the amount of data sent by the RabbitMQ write agent during maintenance activities. |
| Rmq Write Forensic Message Data | `SupervisorController##@@##RmqWriteForensicMessageData` | Count | Measures the amount of data sent by the RabbitMQ write agent during forensic activities. |
| Total Redis Requests | `DataReceiver##@@##RedisRequests` | Count | Total number of requests/interactions made with Redis by the Data Receiver component |
| Rmq Write Custom Alert | `SupervisorController##@@##RmqWriteCustomAlert` | Count | Total number of custom alert messages written to RabbitMQ |
| Api Success Count | `SupervisorController##@@##ApiSuccessCount` | Count | Total number of successful external DR API calls |

## Memory {#memory}

Category identifier: `AppserverMemory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Heap Memory Usage | `HeapMemoryUsage-used` | Bytes | Total amount of heap memory being used by the application. |
| Max NonHeap Memory | `NonHeapMemoryUsage-committed` | Kilobytes | the maximum amount of non-heap memory used by the HEAL Appnomic software. |
| Max Heap Memory | `HeapMemoryUsage-committed` | Kilobytes | the maximum amount of heap memory used by the HEAL Appnomic software. |
| NonHeap Memory Usage | `NonHeapMemoryUsage-used` | Bytes | Current Non-heap memory usage (in MB) of the server. |

## Uncategorized {#uncategorized}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Thread Count | `ThreadCount` | Count | Total number of threads currently running in the system. |

## Performance {#performance}

Category identifier: `LLM_Performance`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Redis Requests | `SupervisorController##@@##RedisRequests` | Count | Total number of Redis requests made since application start |
| Incoming Requests | `SupervisorController##@@##IncomingRequests` | Count | Current map of incoming requests grouped by request type |

## Queue Metrics {#queue-metrics}

Category identifier: `Queue_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Health Metrics Worker Pool Size | `SupervisorController##@@##HealthMetricsWorkerPoolSize` | Number | Current number of threads in the health metrics worker pool |
| Health Metrics Worker Active Size | `SupervisorController##@@##HealthMetricsWorkerActiveSize` | Number | Current number of active threads in the health metrics worker pool |
| Health Worker Queue Size | `SupervisorController##@@##HealthWorkerQueueSize` | Count | Current number of tasks waiting in the health metrics worker queue |
| Scheduler Metrics Worker Pool Size | `SupervisorController##@@##SchedulerMetricsWorkerPoolSize` | Number | Current number of threads in the scheduler worker pool |
| Scheduler Metrics Worker Active Size | `SupervisorController##@@##SchedulerMetricsWorkerActiveSize` | Number | Current number of active threads in the scheduler worker pool |
| Scheduler Worker Queue Size | `SupervisorController##@@##SchedulerWorkerQueueSize` | Count | Current number of tasks waiting in the scheduler worker queue |
| Host Availability Data Queue Size | `SupervisorController##@@##HostAvailabilityDataQueueSize` | Count | Current number of items in the host availability data queue |

## Threads {#threads}

Category identifier: `AppserverThreads`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Daemon Threads | `DaemonThreadCount` | Count | The total number of threads available in a process. Daemon threads include started and alive threads too. |
| TotalPeakThreads | `PeakThreadCount` | Count | Total number of currently running threads |
| Total Live Threads | `ThreadCount` | Count | The total number of threads that are running. A thread automatically expires once it completes its execution. |
| Total Started Threads | `TotalStartedThreadCount` | Count | Total number of threads that have been started since the application started. |
