---
title: "Auto Discovery"
description: "How HEAL automatically discovers hosts, components, and connections."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.322Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d46afb7e-b0c5-4744-ae2f-97b5dfde0968"
---

HEAL's Auto Discovery feature automatically discovers hosts, components, connections, and host/component attributes on monitored servers — without manual registration.

## How It Works {#how-it-works}

Auto Discovery is a Java-based module that scans target servers to detect running applications and components. It populates the [Service Dependency Map](heal-apm-service-dependency-map.md) by discovering the application topology.

The module runs on three triggers:

| Trigger | When | Purpose |
| --- | --- | --- |
| **Startup scan** | At agent startup | Builds the first complete map of discovered components |
| **Change detection** | At the discovery interval configured for the deployment | Detects new or removed components and updates the topology |
| **Full re-discovery** | At the configured full-discovery interval | Complete re-scan of the host to catch changes the incremental checks may have missed |

This ensures monitoring configurations are always up-to-date, reducing manual configuration efforts and maintaining comprehensive coverage of the monitored environment.

## What Gets Discovered {#what-gets-discovered}

| Discovery Type | Examples |
| --- | --- |
| **Hosts** | Physical servers, virtual machines, containers |
| **Components** | Apache Tomcat, JBoss, WebSphere, WebLogic, IIS, Nginx, MySQL, Oracle, and other supported technologies |
| **Connections** | Network connections between components, inter-service call paths |
| **Attributes** | Host OS version, component version, installed Java version, listening ports |

## Discovery Agent {#discovery-agent}

The Discovery Agent is responsible for scanning the target system. It:

1.  Scans for running processes on the host (e.g., Tomcat, JBoss, .NET, Node.js)
2.  Identifies application servers, web servers, databases, and other components
3.  Captures version information and key attributes
4.  Maps network connections between discovered components
5.  Reports findings to the HEAL Control Center

The Discovery Agent runs on the target server alongside the Component Agent.

## Discovery Intervals {#discovery-intervals}

| Setting | Default | Description |
| --- | --- | --- |
| Startup scan | At agent startup | Full discovery of all components |
| Change detection | At the discovery interval configured for the deployment | Detects new or removed components |
| Full re-discovery | At the configured full-discovery interval | Complete re-scan of the host |

## Viewing Discovered Components {#viewing-discovered-components}

After discovery completes, you can view the results in two places:

### Control Center {#control-center}

Discovered components and their attributes can be viewed in the Control Center under the **SDM (Service Dependency Map)** section, where hosts and instances are mapped to services.

### HEAL UI — Service Dependency Map {#heal-ui-service-dependency-map}

The service topology built from discovered components is visible in the HEAL UI. See [Service Dependency Map](heal-apm-service-dependency-map.md) for navigation details.

## Supported Application Types {#supported-application-types}

Auto Discovery can detect components across all [Supported Technologies](supported-technologies/index.md), including:

-   **Application Servers**: Apache Tomcat, JBoss, WebSphere, WebLogic, Resin, SAP
-   **Web Servers**: Apache HTTPD, Nginx, IIS, IHS, OHS
-   **Database Servers**: Oracle, MySQL, PostgreSQL, MSSQL, MongoDB, DB2
-   **Runtimes**: Java, .NET, Node.js
-   **Queue Systems**: RabbitMQ, Kafka, IBM MQ, ActiveMQ, Solace

## How Discovery Feeds Other Features {#how-discovery-feeds-other-features}

Auto Discovery is the foundation for several HEAL capabilities:

| Feature | How Discovery Helps |
| --- | --- |
| [Service Dependency Map](heal-apm-service-dependency-map.md) | Topology is built from discovered components and connections |
| [Component Monitoring](heal-apm-infrastructure-monitoring-overview.md) | Discovered components are automatically monitored for KPIs |
| [ConfigWatch](configuration-and-file-change-monitoring/index.md) | Discovered component config files are tracked for drift |
| [Alert Management](heal-apm-alert-management.md) | Alerts are tied to discovered components and services |
