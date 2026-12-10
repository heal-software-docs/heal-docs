---
title: "Change a Service's Log Level at Runtime"
description: "Change the log level of a HEAL service at class or root level with Spring Boot Actuator, without Consul keys or a restart."
reading_time: 2
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.411Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "f565e7eb-b181-4169-9475-b3d3c5a0562b"
---

## Changing Log Level with Spring Boot Actuator {#changing-log-level-with-spring-boot-actuator}

### Introduction {#introduction}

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

**1.** [Event Detector](hardware-requirements-for-event-detector.md)

-   Core log level: ROOT
-   File log level: com.heal.event.detector
-   Audit log level: com.heal.event.detector.scheduler.StatisticsScheduler

**2.** [Action Detector](heal-services-action-detector.md)

-   Core log level: ROOT
-   File log level: com.heal.action.detector
-   Audit log level: com.heal.action.detector.scheduler.StatisticsScheduler

**3.** [Notification Processor](heal-services-notification-processor.md)

-   Core log level: ROOT
-   File log level: com.heal.notification.processor
-   Audit log level: com.heal.notification.processor.scheduler.StatisticsScheduler

**4.** [Supervisor Controller](heal-services-supervisor-controller.md)

-   Core log level: ROOT
-   File log level: com.heal.supervisor.controller
-   Audit log level: com.heal.supervisor.controller.scheduler.StatisticsScheduler

**5.** [Redis Microservice](heal-services-redis-microservice.md)

-   Core log level: ROOT
-   File log level: com.heal.redis.service
-   Audit log level: com.heal.redis.service.monitoring
