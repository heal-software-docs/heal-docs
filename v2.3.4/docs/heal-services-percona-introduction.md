---
title: "Introduction"
description: "What Percona is and how HEAL uses it as its relational database service."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.088Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d2069a04-7445-413a-a8ae-b3bf0d919aa7"
---

### Introduction {#introduction}

Percona is a service, and support solution for managing and optimizing databases. Percona aims to ensure optimal performance, high availability, and scalability for databases. Percona stands out for its strong emphasis on security, reliability, and performance for database operations. HEAL uses a Percona (MySQL 8.x-compatible) database as its relational store.

For installation, tuning, and operational procedures, see the [Percona Guide](percona-guide.md).

### Consul Keys {#consul-keys}

The Percona module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/perconadb/idleconnections
service/perconadb/maxpoolsize
service/perconadb/connectiontimeout
service/perconadb/idleconnectiontimeout
service/perconadb/maxlifetime
service/perconadb/tls1.2/jdbcparams
service/perconadb/ip
service/perconadb/port
service/perconadb/username
service/perconadb/password_ui
```

## A1 Event Handler {#a1-event-handler}

### Introduction {#introduction-2}

The A1 Event Handler incorporates Redis cache as a fundamental component to enhance its message forwarding capabilities. It is designed to efficiently forward messages to a variety of plugins, like Notifications Sink and Forensics.

Within the A1 Event Handler, there are two queues utilized to optimize message processing:

-   RMQ Worker queue and
-   Message Executor queue.

These queues play a crucial role in ensuring that messages are handled and dispatched effectively to the respective plugins.

### Consul Keys {#consul-keys-2}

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

## Event Detector {#event-detector}

### Introduction {#introduction-3}

The Event Detector is a `standalone` microservice developed using the Spring framework, incorporating functionalities for SOR and Anomaly Processing within its module. It retrieves necessary configuration data directly from the Redis Cluster, utilizing specific hash names to access this configuration information.

### SOR Part of Event Detector {#sor-part-of-event-detector}

The SOR component within the Event Detector processes the data received from the **'static-aggregated-kpi'** queue. This data arrives in the **AggregatedKpiProtos** format. Upon receiving data, the SOR functionality applies a threshold breach check to identify any violations within the events.

### Anomaly Part of Event Detector {#anomaly-part-of-event-detector}

The Anomaly Detection component of the Event Detector microservice processes data from two primary sources:

**1.** The `'violated-events'` queue and

**2.** Direct input in the `ViolatedEventProtos` format from the SOR part of the Event Detector.

The `'violated-events'` queue is populated with inputs from the MLE (Machine Learning Engine) module, highlighting events that have breached predefined thresholds.

This component also receives data from the `'nor-thresholds'` queue in ThresholdProtos format. It categorizes and filters this data based on event type, directing it to the appropriate Cassandra tables: `'kpis_thresholds'` and `'transactions_thresholds'`.

Moreover, raw violated event data is classified and stored in `'raw_kpis_violations'`, `'raw_transactions_violations'`, and `'raw_batchjob_violations'` tables, again according to the event type.

The Anomaly Detection functionality implements persistence and suppression logic on the received violated events to generate anomaly events. These are then filtered as necessary and stored in `'kpis_anomalies'`, `'transactions_anomalies'`, `'anomalies'`, and `'anomalies_enrich_details'` Cassandra tables, with the output formatted in AnomalyEventProtos.

Finally, this processed data is dispatched to `'anomaly-event-signal-messages'` and `'anomaly-event-action-messages'` queues for further action, ensuring comprehensive monitoring and responsive actions to detected anomalies.
