---
title: "Architecture Overview"
reading_time: 5
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T09:58:27.892Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4411814e-82cc-46d1-abaf-ce2df55b1cfb"
---

This section includes both the HEAL Architecture and HEAL Installation flow chart, providing insight into HEAL's design, components, and installation procedure for smooth and efficient deployment experience.

## <span id="2-1-heal-architecture"></span>HEAL Architecture {#heal-architecture}

The HEAL architecture presents a comprehensive overview of the various components, interdependencies, and interactions, offering a clear understanding of the design and functionality for effective deployment and management.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mvq6gq57_xpkx48cwg.png" alt=""><figcaption class="fd-image-caption">HEAL Architecture</figcaption></figure>

## <span id="2-2-installation-flow-chart"></span>Installation Flow Chart {#installation-flow-chart}

The HEAL software installation flow chart provides a visual representation of the sequential steps and decision points involved in the installation and configuration process, ensuring a smooth and efficient deployment.

<figure><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/upg241-installation-flow-chart.png" alt=""></figure>

## <span id="2-3-infrastructure-components"></span>Infrastructure Components {#infrastructure-components}

The HEAL installer will install list of Infrastructure components along with the HEAL Services.

| Infra Component Name | Version | Purpose |
| --- | --- | --- |
| Zulu (open source JRE/JDK) | 8.98.0.107 | Provides an open-source Java environment for running all Java-based jar files required by the HEAL software. |
| Percona (Open-source MySQL DB) | 8.4.8 | Acts as the database for storing KPI and transaction data, ensuring efficient data storage and retrieval for the HEAL services. |
| Docker | 29.9.2 | Enables containerization, allowing for the deployment and management of lightweight, isolated, and portable application environments using Docker images (For RHEL 7.x) |
| Keycloak | 26.5.3 | Offers Single Sign-On (SSO) capabilities, streamlining user authentication and access management across multiple HEAL services. |
| RabbitMQ | 4.3.2 | Serves as a queue manager, handling message-based communication between various components of the HEAL system using the Advanced Message Queuing Protocol (AMQP). |
| HAProxy | 3.3.10 | Provides load balancing capabilities, ensuring optimal distribution of workloads across multiple servers, resulting in improved performance and reliability. |
| Nomad | 2.1.1 | Facilitates job orchestration, managing and scheduling the deployment and execution of tasks across the HEAL infrastructure. |
| Consul | 2.1.0 | Supplies key/value storage and service discovery, enabling dynamic configuration and efficient communication between various components of the HEAL system. |
| OpenSearch | 2.19.4 | Stores analytical data for Java applications, offering a scalable and performant solution for data storage and retrieval. |
| Jaeger Query | 2.18 | Captures code-level analytical details, aiding in the identification and resolution of performance issues and software bugs. |
| OTEL Collector | 1.3.1 | Simplifies the aggregation and collection of telemetry data across various services. |
| OTEL Collector LB | 1.3.1 | Tailored for load balancing purposes. It enhances the capability of the OTEL Collector by distributing the collection and processing loads across multiple instances. |
| Grafana | 12.3.2 | Presents are customizable dashboards for visualizing and analyzing data from various sources, enabling informed decision-making and proactive issue resolution. |
| Trino | 480 | Optimizes querying of vast amounts of data using distributed queries, ensuring efficient data processing and analysis for the HEAL services. |
| Redis | 8.8.0 | Stores configuration data in the form of keys, providing a fast and scalable solution for managing application settings. |
| NginX | 1.31 | Acts as a reverse proxy between Grafana and OpenSearch, routing Grafana’s data source requests to the OpenSearch cluster. It provides a single, stable endpoint for Grafana to query analytical data, simplifying connectivity and keeping access to OpenSearch controlled and secure. |
| Caddy | 2.11.4 | Acts as an open-source web server. |

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>RAN is no longer part of HEAL v2.4.2</strong></p><p>The upgrade does not remove an existing RAN installation. Uninstall RAN manually.</p></div>

## <span id="2-4-heal-modules-overview"></span>HEAL Modules Overview {#heal-modules-overview}

The following table provides an overview of the HEAL modules, including their versions and purposes:

| HEAL Name/Service | Version | Purpose |
| --- | --- | --- |
| A1 Event Handler | 2.2.1 | Responsible for storing forensic data in OpenSearch, allowing for efficient analysis and retrieval of forensic information. |
| Forensic Plugin | 2.2.1 | Collects forensic data, enabling the identification and resolution of issues within the system. |
| Notification Plugin | 2.2.1 | Sends SMS and email notifications to users, ensuring timely updates regarding system events and issues. And stores the notification details in OpenSearch. |
| Unified Ticketing Plugin | 2.3.1 | Consolidates various ITSM plugins for ticketing systems, streamlining incident management across multiple platforms. |
| mle-wb | 2.0.1 | Generates NORs (Normal Operating Range) to provide insights into system performance and health. |
| Advance Analytics DS | 1.5.1 | Fetches configuration data from MLE and updates the baseline status in Percona, ensuring accurate and up-to-date configuration information. |
| HEAL UI Service | 2.2.1 | Manages the HEAL user interface, providing an intuitive and accessible way for users to interact with the software. |
| HEAL Control Center | 2.3.1 | Facilitates account management, allowing administrators to add and manage user accounts and permissions. |
| Supervisor Controller | 2.2.1 | Collects forensic actions, enabling deeper analysis and understanding of system events. |
| Notification Processor | 2.2.1 | Processes notifications, managing the delivery and receipt of important updates and alerts. |
| Incident Management Broker | 1.3.2 | Creates tickets in third-party tools, integrating HEAL with existing IT service management solutions. |
| Data Receiver | 2.4.1 | Consumes data from agents and external resources and inserts it into OpenSearch, ensuring comprehensive and centralized data collection. |
| Data Emitter | 2.2.1 | Collates transaction, KPIs, filewatch, and config watch data, providing a unified view of system performance and health. |
| Event Detector | 2.2.1 | Detects violations and generates anomalies, enabling proactive issue identification and resolution. |
| Action Detector | 2.2.1 | Creates forensic commands, allowing for targeted and effective issue resolution. |
| Signal Detector | 2.3.1 | Generates signals, providing actionable insights into system events and behaviors. |
| Redis Microservice | 2.2.1 | Updates keys from Percona to Redis, ensuring consistent and efficient data storage and retrieval. |
| Scheduler Service | 1.3.1 | Consolidates HEAL schedulers into a single module for efficient scheduling and flexibility using Percona. |
| Job Executor | 1.4.1 | Executes transformation jobs in OpenSearch to store time series data, overcoming hardware storage limitations and enabling efficient data management. |
| Computed Service | 2.2.1 | Computes values for user-created KPIs, providing tailored insights into system performance. |
| Reporting Service | 2.3.1 | Generates and sends reports via email, offering stakeholders a comprehensive view of system health and performance. |
| Correlation Engine | 1.3.1 | Reduces alert fatigue by identifying relationships between related events, stitching them into incidents, and using ML-trained models to trace root causes during real-time monitoring. |
| MLFlow | 1.0.4 | It's an open-source platform for managing the end-to-end machine learning (ML) lifecycle, including tracking code, models, data, experiments, and related metrics to ensure reproducibility and version control. |
| Minio | 1.0.0 | An open-source distributed object storage server for storing data files, ML artifacts, and models, enabling easy tracking and reproducibility of machine learning experiments. |
| UI 2.X | 1.1.1 | Enhanced view of HEAL UI. |
| HEAL API Service | 1.1.1 | HEAL-API-Service is the backend for the new UI based on GraphQL API, allowing future data access directly from the backend via tools like Grafana, etc (without relying solely on Heal-UI). |
| HEAL LLM Integration Service | 1.1.1 | Serves as a bridge between the LLM module and HEAL, facilitating all communication through the integration service. It includes criteria to determine when to create RCA (Root Cause Analysis) for signals, with the integration service forming the requests to the LLM and receiving the RCA results. |
| HEAL OpenTelemetry collector | 1.3.1 | Provides a unified framework for collecting telemetry data—traces, metrics, logs—enhancing observability across complex distributed systems and comprehensive correlation of multiple signals to improve debugging and performance monitoring. |
| Event Graph Generator | 1.3.0 | Generates a graph to visually represent the sequence of events (in a signal) created by the event-correlation module. |
| Heal Data Aggregator (new) | 1.1.1 | Core system component that processes OpenTelemetry Protocol (OTLP) span data to derive transaction-level and agent-level insights. It operates as a Spring Boot-based consumer of RabbitMQ Streams, enabling near real-time analysis of distributed tracing data. |

## <span id="2-5-agents-overview"></span>Agents Overview {#agents-overview}

<div class="heal-table-scroll"><table><thead><tr><th>Agent Name</th><th colspan="5">Version</th></tr></thead><tbody><tr><td></td><td><strong>RHEL</strong></td><td><strong>Solaris</strong></td><td><strong>AIX</strong></td><td><strong>HP-UX</strong></td><td><strong>Windows</strong></td></tr><tr><td>Component Agent</td><td colspan="4">2.2.1</td><td></td></tr></tbody></table></div>
