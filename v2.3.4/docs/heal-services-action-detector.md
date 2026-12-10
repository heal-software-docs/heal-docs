---
title: "Action Detector"
description: "Configuration reference for the service that triggers forensic and healing actions."
reading_time: 5
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.371Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4cf52541-f14b-419b-8bea-7f603ccb3973"
---

## Action Detector {#action-detector}

### Introduction {#introduction}

Action Detector is a standalone microservice based on the Spring framework. This module triggers forensic and healing actions. Action-detector fetches all the required configurations from the Redis-Cluster.

Below are the functionalities of Action Detector:

**Configuration Data:** It uses hash names to get the configuration data.

**Event handling:** It handles KPIs and transaction violations.

**Integration Points**

-   **Input Queue:** It receives data from the ‘anomaly-event-action-messages’ queue.
-   **Output Queue:** It generates CommandRequestProtos and pushes it into the ‘command-messages’ queue.

You can run multiple Action Detectors.

### Consul Keys {#consul-keys}

The Action Detector module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/rabbitmq/hostname
service/rabbitmq/port
service/rabbitmq/username
service/rabbitmq/password
service/rabbitmq/sslenable
service/rabbitmq/sslprotocol
service/rabbitmq/anomalyactionsqueue
service/rabbitmq/commandmessagesqueue
service/redis/nodes
service/redis/sslenabled
service/forensic/workloadkpiwindowsizemin
service/forensic/behaviourkpiwindowsizemin
service/actiondetector/health/metrics/updateinterval/milliseconds
service/actiondetector/management/endpoints/web/exposure/include
service/actiondetector/management/endpoints/jmx/exposure/include
service/actiondetector/management/endpoints/health/enabled
service/actiondetector/jmx/enabled
service/actiondetector/loglevel
service/actiondetector/rootloglevel
service/actiondetector/auditlogs/maxfilesize
service/actiondetector/auditlogs/totalsizecap
service/actiondetector/auditlogs/maxhistory
service/actiondetector/logs/maxfilesize
service/actiondetector/logs/totalsizecap
service/actiondetector/logs/maxhistory
```

### Health Metrics {#health-metrics}

The health metrics of the Action Detector are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metrics | Description |
| --- | --- |
| ReadQueueName | This is the name of the input queue. This queue is the same as the value for 'service/rabbitmq/anomalyactionsqueue' consul key.<br>The initial value for this metric is 'anomaly-event-action-messages'. |
| WriteQueueName | This is the name of the output queue. This queue is the same as value for 'service/rabbitmq/commandmessagesqueue' consul key.<br>The initial value for this metric is 'command-messages'. |
| ForensicsSuppressionTimeInMins | This is the time in minutes for forensics suppression.<br>The initial value for this metric is 0. |
| RMQReads | This is the number of incoming messages from the queue corresponding to 'service/rabbitmq/anomalyactionsqueue' consul key. Initial value for this metric is 0. |
| RMQWrites | This is the number of outgoing messages to queue corresponding to 'service/rabbitmq/commandmessagesqueue' consul key. Initial value for this metric is 0. |
| RedisKeysNotAvailable | Action Detector reads data from Redis cache using Redis keys. If action detector does not receive data for any Redis key(s), value for this metric increases by 1. Initial value for this metric is 0. |
| Snapshots | This metric stores the number of incoming or outgoing messages to or from the queues corresponding to 'service/rabbitmq/anomalyactionsqueue' and 'service/rabbitmq/commandmessagesqueue' consul keys. It also stores the Redis keys that are not found in Redis cluster.<br>Initial value for this metric is {}. Value of this metric resets periodically as per the value of 'service/actiondetector/health/metrics/updateinterval/milliseconds' consul key. |
| WorkerActiveSize | This is the total number of active threads. Initial value for this metric is 0. |
| WorkerPoolSize | This is the total number of threads in the pool. This is the maximum number of threads that can go in active state. Initial value for this metric is 0. |
| WorkerQueueSize | This is the total number of tasks present in the queue which are pending due to active threads count matching the pool size. Initial value for this metric is 0. |
| RmqReadDataErrors | This is the number of errors while Action Detector reads data from RabbitMQ. Initial value for this metric is 0. |

## Supervisor Controller {#supervisor-controller}

### Introduction {#introduction-2}

Supervisor Controller (Sup Ctrl) works in dockerised mode. Sup Ctrl is in self-docker in JAR format. Keycloak (Wildfly) docker runs separately. Multiple Sup Ctrls can run simultaneously in any setup. All these Sup Ctrls connect to the Redis cache for the required configuration information. Redis provides a centralized caching mechanism. For every call to Sup Ctrl, Sup Ctrl connects to the Redis cache for the required configuration and for horizontal scaling. Sup Ctrl is involved in starting, stopping, and restarting agents. In the case of HEAL Offline, Sup Ctrl runs on the target server along with the Supervisor. Sup Ctrl triggers the forensics both remotely as well as via the Supervisor. Agents Maintenance Tool has a set of commands (Refer Agents Installation &amp; Configuration using Supervisor document). All these commands execute via Sup Ctrl.

### Consul Keys {#consul-keys-2}

The Supervisor Controller module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/supervisorcontroller/http2enabled
service/supervisorcontroller/port
service/supervisorcontroller/sslprotocol
service/supervisorcontroller/keystore
service/supervisorcontroller/truststore
service/supervisorcontroller/keystorepassword
service/rabbitmq/hostname
service/rabbitmq/port
service/rabbitmq/username
service/rabbitmq/password
service/rabbitmq/sslenable
service/rabbitmq/sslprotocol
service/rabbitmq/commandmessagesqueue
service/rabbitmq/a1eventsqueue
service/rabbitmq/forensicmessagesqueue
service/rabbitmq/agentmaintenancequeue
service/keycloak/hostname
service/keycloak/port/https
service/keycloak/ds/connectiontimeout
service/keycloak/ds/readtimeout
service/supervisorcontroller/threadPoolCoreSize
service/supervisorcontroller/threadPoolMaxSize
service/supervisorcontroller/threadSleepInterval
service/redis/nodes
service/redis/sslenable
service/cassandra/contactpoints
service/cassandra/port
service/cassandra/schema
service/supervisorcontroller/loglevel
service/supervisorcontroller/rootloglevel
service/supervisorcontroller/logs/maxfilesize
service/supervisorcontroller/logs/totalsizecap
service/supervisorcontroller/logs/maxhistory
service/supervisorcontroller/auditlogs/maxfilesize
service/supervisorcontroller/auditlogs/totalsizecap
service/supervisorcontroller/auditlogs/maxhistory
service/supervisorcontroller/health/metrics/updateinterval/milliseconds
service/supervisorcontroller/management/endpoints/web/exposure/include
service/supervisorcontroller/management/endpoints/jmx/exposure/include
service/supervisorcontroller/management/endpoints/health/enabled
service/supervisorcontroller/jmx/enabled
service/supervisorcontroller/redis/cache/mode 0
service/supervisorcontroller/accounts/configurationcache/expire/interval/minutes 5
service/supervisorcontroller/accounts/configurationcache/max/size 1000
service/supervisorcontroller/supervisor/identifier/configurationcache/expire/interval/minutes 5
service/supervisorcontroller/supervisor/identifier/configurationcache/max/size 1000
service/supervisorcontroller/instances/configurationcache/expire/interval/minutes 5
service/supervisorcontroller/instances/configurationcache/max/size 1000
service/supervisorcontroller/host/availability/update/queue/size 1000
service/supervisorcontroller/host/availability/data/send/updateinterval/milliseconds 60000
service/host/availability/kpi/identifier HEAL_HOST_AVAILABILITY
```

### Health Metrics {#health-metrics-2}

The health metrics of the Supervisor Controller are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metric Name | Description |
| --- | --- |
| rmqReadData | This indicates the number of incoming command requests to Sup Ctrl. Default value is 0. |
| readQueueName | This indicates the input queue name corresponding to 'service/rabbitmq/commandmessagesqueue' consul key from which Sup Ctrl picks up the messages. Default value is command-messages. |
| a1eventMessagesQueueName | This indicates the output queue name for the forensics response messages which A1 Event Handler consumes. Default value is a1-event-messages. |
| forensicNotificationQueueName | This indicates the output queue name for the forensics response messages corresponding to 'service/rabbitmq/forensicmessagesqueue' consul key which Notification Processor consumes. Default value is raw-forensic-messages. |
| agentMaintenanceQueueName | This indicates the output queue name for the commands corresponding to 'service/rabbitmq/agentmaintenancequeue' consul key which Agent Maintenance Tool (AMT) triggers. AMT consumes these messages. Default value is agent-maintenance-response-messages. |
| rmqWriteA1EventMessageData | This indicates the number of messages Sup Ctrl writes to queue corresponding to 'service/rabbitmq/a1eventsqueue' consul key. Default value is 0. |
| rmqWriteForensicMessageData | This indicates the number of messages Sup Ctrl writes to queue corresponding to 'service/rabbitmq/forensicmessagesqueue' consul key. Default value is 0. |
| rmqWriteAgentMaintenanceMessageData | This indicates the number of messages Sup Ctrl writes to queue corresponding to 'service/rabbitmq/agentmaintenancequeue' consul key. Default value is 0. |
| redisKeysNotAvailable | This indicates the number of failures in fetching the necessary configuration data from Redis cache. Sup Ctrl reads data from Redis cache using Redis keys. If Sup Ctrl does not receive data for any Redis key(s), value for this metric increases by 1.<br>The initial value for this metric is 0. |
