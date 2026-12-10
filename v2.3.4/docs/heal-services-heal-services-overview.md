---
title: "HEAL Services Overview"
description: "A reference table listing each HEAL module and service alongside its purpose."
reading_time: 6
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T02:44:55.433Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bee05bd7-9786-4e35-847e-aadfbec29ca3"
---

## HEAL Services Overview {#heal-services-overview}

The following table summarizes the HEAL modules and their purpose. For current module version numbers, see HEAL Modules Overview.

| HEAL Module/Service | Purpose |
| --- | --- |
| A1 Event Handler | Responsible for storing forensic data in OpenSearch, allowing for efficient analysis and retrieval of forensic information. |
| Forensic Plugin<sup><a href="#fn-plugin">†</a></sup> | Collects forensic data, enabling the identification and resolution of issues within the system. |
| Notification Plugin<sup><a href="#fn-plugin">†</a></sup> | Sends SMS and email notifications to users, ensuring timely updates regarding system events and issues. |
| Unified Ticketing Plugin<sup><a href="#fn-plugin">†</a></sup> | Consolidates various ITSM plugins for ticketing systems, streamlining incident management across multiple platforms. |
| MLWB | Generates NORs (Normal Operating Range) to provide insights into system performance and health. |
| Advanced Analytics DS | Fetches configuration data from MLE and updates the baseline status in Percona, ensuring accurate and up-to-date configuration information. |
| HEAL UI Service | Manages the HEAL user interface, providing an intuitive and accessible way for users to interact with the software. |
| HEAL Control Center | Facilitates account management, allowing administrators to add and manage user accounts and permissions. |
| Supervisor Controller | Collects forensic actions, enabling deeper analysis and understanding of system events. |
| Notification Processor | Processes notifications, managing the delivery and receipt of important updates and alerts. |
| Incident Management Broker | Creates tickets in third-party tools, integrating HEAL with existing IT service management solutions. |
| Data Receiver | Consumes data from agents and external resources and inserts it into OpenSearch, ensuring comprehensive and centralized data collection. |
| Data Emitter | Collates transaction, KPIs, filewatch, and config watch data, providing a unified view of system performance and health. |
| Event Detector | Detects violations and generates anomalies, enabling proactive issue identification and resolution. |
| Action Detector | Creates forensic commands, allowing for targeted and effective issue resolution. |
| Signal Detector | Generates signals, providing actionable insights into system events and behaviors. |
| Redis Microservice | Updates keys from Percona to Redis, ensuring consistent and efficient data storage and retrieval. |
| Scheduler Service | Consolidates HEAL schedulers into a single module for efficient scheduling and flexibility using Percona. |
| Job Executor | Executes transformation jobs in OpenSearch to store time series data, overcoming hardware storage limitations and enabling efficient data management. |
| Computed Service | Computes values for user created KPIs, providing tailored insights into system performance. |
| Reporting Service | Generates and sends reports via email, offering stakeholders a comprehensive view of system health and performance. |
| Percona | Provides the MySQL 8.x-compatible relational database that stores HEAL master and configuration data. |
| OpenSearch | Time series datastore that holds all monitored data and serves as the backend for data visualization. |
| Rules Engine | Interprets and applies prescribed rules to IMPS transactions and raises alerts based on volume, amount, and decline parameters. |

<sup id="fn-plugin">†</sup> These plugins do not have a dedicated section in this reference. They are documented in HEAL Modules Overview.

Each section below lists the Consul keys for its module. For a consolidated reference of platform Consul keys, see [Consul Keys](os-guide-consul-keys.md).

## Redis Microservice {#redis-microservice}

### Introduction {#introduction}

The Redis microservice interfaces with a Percona database to periodically update a Redis cluster, refreshing its cache every five minutes. It checks for any changes in data or configurations within the Percona database at these intervals, ensuring that both master data and mini-configuration data for the HEAL account are correct. This approach avoids redundant network calls every five minutes. Consequently, all HEAL modules access data through the Redis cluster, bypassing direct queries to Percona.

### Consul Keys {#consul-keys}

The Redis module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/redismicroservice/threadpoolcoresize
service/redismicroservice/threadpoolmaxsize
service/redismicroservice/schedulerpoolmaxsize
service/redismicroservice/scheduler/rateofexecution
service/redismicroservice/scheduler/keyexpirationTimeoutMultiple
service/redismicroservice/redisloglevel
service/redismicroservice/rootloglevel
service/redismicroservice/txnkpiid
service/redismicroservice/maintainancewindowdaycount
service/redismicroservice/health/metrics/updateinterval/milliseconds
service/redismicroservice/management/endpoints/web/exposure/include
service/redismicroservice/management/endpoints/jmx/exposure/include
service/redismicroservice/management/endpoints/health/enabled
service/redismicroservice/redisloglevel
service/redismicroservice/rootloglevel
service/redismicroservice/logs/maxfilesize
service/redismicroservice/logs/totalsizecap
service/redismicroservice/logs/maxhistory
service/redismicroservice/auditlogs/maxfilesize
service/redismicroservice/auditlogs/totalsizecap
service/redismicroservice/auditlogs/maxhistory
service/pipeline/forensicbehaviourwindowsizeminute
```

### Health Metrics {#health-metrics}

The health metrics of the Redis Microservice are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metric Name | Description |
| --- | --- |
| accountKeys | This is the number of account-related key-value pairs that Redis Microservice pushes into the Redis cluster.<br>The initial value for this metric is 0. |
| agentKeys | This is the number of agent-related key-value pairs that Redis Microservice pushes into the Redis cluster.<br>The initial value for this metric is 0. |
| applicationKeys | This is the number of application-related key-value pairs that Redis Microservice pushes into the Redis cluster.<br>The initial value for this metric is 0. |
| categoryKeys | This is the number of category-related key-value pairs that Redis Microservice pushes into the Redis cluster.<br>The initial value for this metric is 0. |
| componentKeys | This is the number of component-related key-value pairs that Redis Microservice pushes into the Redis cluster.<br>The initial value for this metric is 0. |
| failureKeys | This is the number of failure related key-value pairs that Redis Microservice pushes into Redis cluster.<br>The initial value for this metric is 0. |
| instanceKeys | This is the number of instance related key-value pairs that Redis Microservice pushes into Redis cluster.<br>The initial value for this metric is 0. |
| schedulerActiveSize | Workers are within the scheduler. This is the total number of active schedulers. The initial value for this metric is 0. |
| schedulerPoolSize | This is the total number of schedulers in the pool. This is the maximum number of threads that can go in active state.<br>The initial value for this metric is 0. |
| schedulerQueueSize | This is the total number of tasks present in the queue which are pending due to active schedulers count matching the pool size.<br>The initial value for this metric is 0. |
| serviceKeys | This is the number of services related key-value pairs that Redis Microservice pushes into Redis cluster.<br>The initial value for this metric is 0. |
| snapshots | Initial value for this metric is {}. Value of this metric resets periodically as per the value of '`service/redismicroservice/health/metrics/updateinterval/milliseconds`' consul key. It stores the Redis keys that are not found in Redis cluster. |
| supervisorKeys | This is the number of Supervisor related key-value pairs that Redis Microservice pushes into Redis cluster.<br>The initial value for this metric is 0. |
| totalKeys | This is the total number of key-value pairs that Redis Microservice pushes into Redis cluster from the start of the Redis Microservice till the current instance in time.<br>The initial value for this metric is 0. |
| transactionKeys | This is the number of transactions related key-value pairs that Redis Microservice pushes into Redis cluster.<br>The initial value for this metric is 0. |
| WorkerActiveSize | This is the total number of active threads.<br>The initial value for this metric is 0. |
| WorkerPoolSize | This is the total number of threads in the pool. This is the maximum number of threads that can go in active state.<br>The initial value for this metric is 0. |
| WorkerQueueSize | This is the total number of tasks present in the queue which are pending due to active threads count, matching the pool size.<br>The initial value for this metric is 0. |
| unchangedKeys | This is the count of keys which did not change on each cache interval (from last minute to current time instance).<br>The initial value for this metric is 0. |

> **Note:** Health metrics with suffix as 'Keys' above, help in figuring out any issues with these keys.

**For example:** The supervisor keys metric may indicate errors for some keys, caused by an invalid supervisor.

### Redis Cluster {#redis-cluster}

The Redis Cluster functions as a centralized caching mechanism for the HEAL ecosystem, optimizing memory usage and performance across all HEAL modules. It maintains a comprehensive repository of configuration data, accessible by any module in need of this information.

The cluster is designed based on a master-slave architecture, comprising three master nodes paired with three corresponding slave nodes.

This setup ensures redundancy and high availability, with configuration data evenly distributed among the masters. In the event of a master node failure, its designated slave node automatically takes over, maintaining system integrity and continuity.

> **Note:** The cluster must always include three master-slave pairs, each operating on separate servers to enhance reliability and fault tolerance.

### Redis Cluster Consul Keys {#redis-cluster-consul-keys}

Consul keys serve as a bridge between the Redis Cluster and its operational environment, allowing for automated updates and adjustments to the cluster's settings based on real-time changes within the infrastructure.

```plaintext
service/redis/nodes
service/redis/sslenabled
service/redis/username
service/redis/password
service/redis/maxidleconnections
service/redis/minidleconnections
service/redis/maxtotalconnections
service/redis/connections/maxwaittimeinsec
```
