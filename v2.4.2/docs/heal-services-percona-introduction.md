---
title: "A1 Event Handler"
description: "Configuration reference for the service that forwards messages to plugins such as Notifications Sink and Forensics."
reading_time: 2
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.337Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7a8f2511-1fea-4402-a44c-b58e87481e59"
---

## A1 Event Handler {#a1-event-handler}

### Introduction {#introduction}

The A1 Event Handler incorporates Redis cache as a fundamental component to enhance its message forwarding capabilities. It is designed to efficiently forward messages to a variety of plugins, like Notifications Sink and Forensics.

Within the A1 Event Handler, there are two queues utilized to optimize message processing:

-   RMQ Worker queue and
-   Message Executor queue.

These queues play a crucial role in ensuring that messages are handled and dispatched effectively to the respective plugins.

To troubleshoot the A1 Event Handler, see [A1 Event Handler Issues](a1-event-handler-issues.md).

### Consul Keys {#consul-keys}

The A1 Event Handler module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/a1eventhandler/qname
service/keycloak/cassandranodes
service/a1eventhandler/isssl
service/rabbitmq/hostname
service/rabbitmq/port
service/rabbitmq/username
service/rabbitmq/password
service/rabbitmq/sslenable
service/rabbitmq/sslprotocol
service/redis/nodes
service/redis/sslenable
service/a1eventhandler/rabbitmq/prefetch/count 10
service/a1eventhandler/rabbitmq/threads/multiplier 2
service/a1eventhandler/worker/threads/multiplier 10
```

Update the above consul keys in the below files of A1 Event Handler.

```plaintext
conf.properties.tmpl
plugin-details.json.tmpl
```

### Health Metrics {#health-metrics}

The health metrics of the A1 Event Handler are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metric | Description |
| --- | --- |
| ErrorCount | A1 event handler reads from the queue corresponding to `'service/a1eventhandler/qname'` consul key. This is the number of errors while processing or reading from the queue.<br>The initial value for this metric is 0. |
| PluginWiseCount | This is a map - Map &lt;String, Integer&gt;. Key is a String which is the plugin type. Value is Integer which is the number of calls A1 Event Handler makes to the respective plugin for sending messages to the plugin. |
| MessageExecutorActiveSize | This is the total number of active threads.<br>The initial value for this metric is 0. |
| MessageExecutorPoolSize | This is the total number of threads in the pool. This is the maximum number of threads that can go into an active state.<br>The initial value for this metric is 0. |
| MessageExecutorQueueSize | This is the total number of tasks present in the Message Executor queue which are pending due to active threads count matching the pool size.<br>Initial value for this metric is 0. |
| RMQReadData | A1 Event Handler continuously reads data from RMQ worker queue. This is the number of messages which A1 Event Handler read successfully from RMQ worker queue. |
| RMQWorkerActiveSize | This is the total number of active threads.<br>Initial value for this metric is 0. |
| RMQWorkerPoolSize | This is the total number of threads in the pool. This is the maximum number of threads that can go in active state.<br>Initial value for this metric is 0. |
| RMQWorkerQueueSize | This is the total number of tasks present in the RMQ Worker queue which are pending due to active threads count matching the pool size. Initial value for this metric is 0. |

You can view the KPIs of HEAL modules such as the A1 Event Handler in Control Center, and set thresholds for them at service level and instance level. See [Set KPI thresholds for a service](mltg-set-service-thresholds.md#heal-modules).
