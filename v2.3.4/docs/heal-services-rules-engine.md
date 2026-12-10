---
title: "Rules Engine"
description: "Configuration reference for the Rules Engine and Incident Management Broker services."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.706Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c80413f4-8d59-4797-bcbc-8019f801a822"
---

## Rules Engine {#rules-engine}

### Introduction {#introduction}

A Rules Engine module is a system designed to interpret, handle, and apply a set of prescribed rules for IMPS transactions.

By utilizing a Rules Engine, you can receive alerts of IMPS transactions (inbound and outbound) based on the following parameters:

-   Fetch Total Volume Count
-   Fetch the Total Sum of Amount
-   Business Declined
-   Technical Declined

### Consul Keys {#consul-keys}

The Rules Engine module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

Ensure that the below consul keys are added before starting the rules-engine module:

```plaintext
service/rabbitmq/channeltransaction/queue <transaction-messages> #this should be the same queue to which the connector sends data
service/rabbitmq/rulesengine/channeltransaction/queue/prefetchCount 100
service/rabbitmq/rulesengine/channeltransaction/queue/ackMode AUTO
service/rabbitmq/rulesengine/channeltransaction/queue/consumerSize 10
service/redis/rulesengine/maxidleconnections 500
service/redis/rulesengine/minidleconnections 500
service/redis/rulesengine/maxtotalconnections 500
service/redis/rulesengine/connections/maxwaittimeinsec 20
service/redis/rulesengine/share/native/connection false
service/redis/cluster/mode true
service/rulesengine/health/metrics/updateinterval/milliseconds 60000
service/rulesengine/health/metrics/loginterval/milliseconds 10000
service/rulesengine/management/endpoints/web/exposure/include *
service/rulesengine/management/endpoints/jmx/exposure/include *
service/rulesengine/management/endpoints/health/enabled true
service/rulesengine/management/server/port 8989
service/rulesengine/server/port 8989
service/rulesengine/jmx/enabled true
service/rulesengine/jvmparameters -XX:+UseContainerSupport
service/rulesengine/port/jmx 11140
service/rulesengine/port/health 11190
service/rulesengine/logs/maxfilesize 50MB
service/rulesengine/logs/totalsizecap 100MB
service/rulesengine/logs/maxhistory 3
service/rulesengine/auditlogs/maxfilesize 50MB
service/rulesengine/auditlogs/totalsizecap 100MB
service/rulesengine/auditlogs/maxhistory 3
service/rulesengine/loglevel INFO
service/rulesengine/statsloglevel INFO
service/rulesengine/rootloglevel INFO
service/rulesengine/email/source/name ChannelTransactions
service/rabbitmq/addresses
service/rabbitmq/username
service/rabbitmq/password/encrypted
service/rabbitmq/sslenable
service/rabbitmq/sslprotocol
service/rabbitmq/a1eventsqueue a1-event-messages
service/redis/nodes
service/redis/sslenabled
service/redis/username
service/redis/password/encrypted
```

> **Note:** The Queue in the below consul key, should be the same to which connector sends data, `service/rabbitmq/channeltransaction/queue <transaction-messages>`

## Incident Management Broker {#incident-management-broker}

### Introduction {#introduction-2}

The Incident Management Broker in HEAL systems serves as a critical interface designed to streamline and enhance the process of incident handling and resolution. This component acts as a bridge between various services within the HEAL ecosystem, efficiently coordinating to identify, report, and manage incidents as they arise.

Its primary function includes the aggregation of incident data from multiple sources, intelligent routing of incidents to appropriate resolution teams or automated processes, and providing updates on incident status and outcomes.

### Consul Keys {#consul-keys-2}

The Incident Management Broker module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/imb/hostname:incident-management-broker.example
service/incident-management-broker/alerts_data_duration:30
service/incident-management-broker/application_alerts_per_incident:0
service/incident-management-broker/cache_update_interval:1
service/incident-management-broker/http_content_type:dummy
service/incident-management-broker/http_server_headers:dummy
service/incident-management-broker/http_server_ip:127.0.0.1
service/incident-management-broker/http_server_port:8080
service/incident-management-broker/http_server_url_path:/axis/services/USD_R11_WebService
service/incident-management-broker/incident_enable:0
service/incident-management-broker/incident_suppression_duration:60
service/incident-management-broker/jmx_port:1112
service/incident-management-broker/jvmparameters:-XX:+UseContainerSupport
service/incident-management-broker/log/mode:WARN
service/incident-management-broker/sms_enabled:0
service/incident-management-broker/sms_gateway_headers:${binding.variables["access_key"] ?: "NA"}
service/incident-management-broker/sms_gateway_url:http://localhost:7575/message
service/incident-manamgent-broker/log/mode:ERROR
```

## Changing Log Level with Spring Boot Actuator {#changing-log-level-with-spring-boot-actuator}

### Introduction {#introduction-3}

There are consul keys available for updating the log level for each module. If you update the log level using these consul keys, then you need to restart the respective module.

Using the Spring Boot Actuator framework, you can change the log level for a module at the class level or root level without using the consul keys and without restarting the respective module.

### Prerequisites {#prerequisites}

**1.** You should build the module on Spring Boot and the module should use Spring Boot Actuator dependency.

**2.** The module should have a Web server running.

**For Example:** Tomcat

**3.** Expose the `/logger` actuator endpoint to the Web server and enable it. Use the consul key for the same.

In the case of Event Detector, it is

```plaintext
service/eventdetector/management/endpoints/jmx/exposure/include
```

### Procedure {#procedure}

Follow the below steps to change the Log Level with the Spring Boot Actuator:

**1.** Check the log level you configured to set at the respective class level using the CURL command or any REST API client.

```bash
curl -X GET http://<host>:<port>/<base-path>/loggers/<class-path>
```

**For Example:**

```bash
curl -X GET http://localhost:8988/measure/loggers/com.heal.module
```

**Expected Output:**

```plaintext
{"configuredLevel":"WARN","effectiveLevel":"WARN"}
```

**2.** Say, you set the log level at **'WARN'** mode. You can change the log level set at the respective class level using the following **CURL** command or using any **REST API** client.

```bash
curl -i -X POST -H 'Content-Type: application/json' -d '{"configuredLevel": "TRACE"}' http://<host>:<port>/<base-path>/loggers/<class-path>
```

`<host>:<port>`: IP Address and port number of the host where you run the module

`<base-path>`: This should be **'measure'**.

**For Example:**

```bash
curl -i -X POST -H 'Content-Type: application/json' -d '{"configuredLevel": "TRACE"}' http://192.0.2.108:8988/measure/loggers/com.heal.module
```

**Expected Output:**

```plaintext
HTTP/1.1 204
```

**3.** For Supervisor Controller module, use **'https'** instead of **'http'** in CURL command.

For all other modules, use **'http'** in CURL command.

**For Example:**

```bash
curl -kX GET https://localhost:8988/measure/loggers/com.heal.supervisor.controller
curl -k -i -X POST -H 'Content-Type: application/json' -d '{"configuredLevel": "TRACE"}' https://192.0.2.108:8988/measure/loggers/com.heal.supervisor.controller
```

### Class Path for Modules {#class-path-for-modules}

Provide one of the following for the respective module in `<class-path>` in the CURL command.

**1.** Event Detector

-   Core log level: ROOT
-   File log level: com.heal.event.detector
-   Audit log level: com.heal.event.detector.scheduler.StatisticsScheduler

**2.** Action Detector

-   Core log level: ROOT
-   File log level: com.heal.action.detector
-   Audit log level: com.heal.action.detector.scheduler.StatisticsScheduler

**3.** Notification Processor

-   Core log level: ROOT
-   File log level: com.heal.notification.processor
-   Audit log level: com.heal.notification.processor.scheduler.StatisticsScheduler

**4.** Supervisor Controller

-   Core log level: ROOT
-   File log level: com.heal.supervisor.controller
-   Audit log level: com.heal.supervisor.controller.scheduler.StatisticsScheduler

**5.** Redis Microservice

-   Core log level: ROOT
-   File log level: com.heal.redis.service
-   Audit log level: com.heal.redis.service.monitoring

**Next** — For module version numbers and packaging, see HEAL Modules Overview. For the relational datastore, see the [Percona Guide](percona-guide.md). To segregate and scale data ingestion, see the [HEAL Data Receiver Segregation and Configuration Guide](data-receiver-segregation-config-guide.md).
