---
title: "HEAL Services Overview"
description: "Each HEAL service and its purpose, with links to every service page and to the shared Redis, Percona and OpenSearch keys."
reading_time: 3
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.268Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9071010e-09e6-4cf4-ac17-e823634ba02e"
---

## HEAL Services Overview {#heal-services-overview}

The following table summarizes the HEAL modules and their purpose. Select a service to open its page, which describes what the service does and lists its Consul keys and, where documented, its health metrics. For current module version numbers, see HEAL Modules Overview (sign-in required).

| HEAL Module/Service | Purpose |
| --- | --- |
| [A1 Event Handler](heal-services-percona-introduction.md) | Responsible for storing forensic data in OpenSearch, allowing for efficient analysis and retrieval of forensic information. |
| [Action Detector](heal-services-action-detector.md) | Creates forensic commands, allowing for targeted and effective issue resolution. |
| [Advanced Analytics DS](heal-services-advanced-analytics-ds.md) | Fetches configuration data from MLE and updates the baseline status in Percona, ensuring accurate and up-to-date configuration information. |
| [Computed Service](heal-services-computed-service.md) | Computes values for user created KPIs, providing tailored insights into system performance. |
| [Control Center Service](heal-services-control-center-service.md) | Facilitates account management, allowing administrators to add and manage user accounts and permissions. |
| [Data Emitter](heal-services-data-emitter.md) | Collates transaction, KPIs, filewatch, and config watch data, providing a unified view of system performance and health. |
| [Data Receiver](heal-services-data-receiver.md) | Consumes data from agents and external resources and inserts it into OpenSearch, ensuring comprehensive and centralized data collection. |
| [Event Detector](hardware-requirements-for-event-detector.md) | Detects violations and generates anomalies, enabling proactive issue identification and resolution. |
| [HEAL UI Service](heal-services-heal-ui-service.md) | Manages the HEAL user interface, providing an intuitive and accessible way for users to interact with the software. |
| [Incident Management Broker](heal-services-incident-management-broker.md) | Creates tickets in third-party tools, integrating HEAL with existing IT service management solutions. |
| [Job Executor](heal-services-job-executor.md) | Executes transformation jobs in OpenSearch to store time series data, overcoming hardware storage limitations and enabling efficient data management. |
| [MLWB](heal-services-mlwb.md) | Generates NORs (Normal Operating Range) to provide insights into system performance and health. |
| [Notification Processor](heal-services-notification-processor.md) | Processes notifications, managing the delivery and receipt of important updates and alerts. |
| [Redis Microservice](heal-services-redis-microservice.md) | Updates keys from Percona to Redis, ensuring consistent and efficient data storage and retrieval. |
| [Reporting Service](heal-services-reporting-service.md) | Generates and sends reports via email, offering stakeholders a comprehensive view of system health and performance. |
| [Rules Engine](heal-services-rules-engine.md) | Interprets and applies prescribed rules to IMPS transactions and raises alerts based on volume, amount, and decline parameters. |
| [Scheduler Service](heal-services-scheduler-service.md) | Consolidates HEAL schedulers into a single module for efficient scheduling and flexibility using Percona. |
| [Signal Detector](heal-services-signal-detector.md) | Generates signals, providing actionable insights into system events and behaviors. |
| [Supervisor Controller](heal-services-supervisor-controller.md) | Collects forensic actions, enabling deeper analysis and understanding of system events. |

## Plugins and Data Stores {#plugins-and-data-stores}

The following components work with the HEAL services. They have no page in this section.

| Component | Purpose |
| --- | --- |
| [Percona](percona-guide.md) | Provides the MySQL 8.x-compatible relational database that stores HEAL master and configuration data. |
| [OpenSearch](heal-opensearch-guide/index.md) | Time series datastore that holds all monitored data and serves as the backend for data visualization. |
| [Redis Cluster](redis-cluster-and-consul-keys.md) | Centralized cache of the configuration data that all HEAL modules read, instead of querying Percona directly. |
| Forensic Plugin<sup><a href="#fn-plugin">†</a></sup> | Collects forensic data, enabling the identification and resolution of issues within the system. |
| Notification Plugin<sup><a href="#fn-plugin">†</a></sup> | Sends SMS and email notifications to users, ensuring timely updates regarding system events and issues. |
| [Unified Ticketing Plugin](utp-overview.md)<sup><a href="#fn-plugin">†</a></sup> | Consolidates various ITSM plugins for ticketing systems, streamlining incident management across multiple platforms. |

<sup id="fn-plugin">†</sup> These plugins do not have a dedicated section in this reference. They are documented in HEAL Modules Overview (sign-in required).

## Consul Keys {#consul-keys}

Each service page lists the Consul keys for its module. The keys of the data stores that several services use are documented with those modules:

-   Redis cluster (`service/redis/*`): [Redis Cluster and Consul Keys](redis-cluster-and-consul-keys.md)
-   Percona (`service/perconadb/*`): [Percona Guide](percona-guide.md)
-   OpenSearch (`service/opensearch/*`): [HEAL OpenSearch Guide — Consul Keys](os-guide-consul-keys.md)

## Related Tasks {#related-tasks}

-   To change the log level of the Event Detector, Action Detector, Notification Processor, Supervisor Controller or Redis Microservice without restarting it, see [Change a Service's Log Level at Runtime](heal-services-change-log-level.md).
-   To view the health of these services in the HEAL UI, see [Viewing HEAL Platform Health](heal-health-kpis.md).
-   To set thresholds for the KPIs of HEAL's own modules, see [Set KPI thresholds for a service](mltg-set-service-thresholds.md#heal-modules).
