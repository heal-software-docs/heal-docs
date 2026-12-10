---
title: "Purpose"
description: "Purpose in HEAL Connectors – Standard Operating Procedure (SOP)."
reading_time: 4
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:02.781Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "b8efbcba-42c1-48f2-bee7-0c4de6b712d3"
---

## Purpose {#purpose}

This Standard Operating Procedure (SOP) defines the standard lifecycle, roles, and procedures for deploying, configuring, operating, and decommissioning HEAL Connectors. 

HEAL Connectors are used to collect metrics, transactions, events, and topology data from external platforms (e.g., APM tools, cloud platforms, SAP, Kubernetes, and other observability stacks) and ingest them into the HEAL platform for analysis and AI-driven operations.

This SOP covers the following areas:

-   Planning and prerequisites.
-   Installation and configuration.
-   Control Center (CC) setup.
-   Operations, monitoring, and troubleshooting.
-   Upgrade, rollback, and decommissioning.

## Scope {#scope}

This SOP applies to all HEAL Connectors deployed in the HEAL environment, including:

-   Cloud Connectors – e.g., AWS CloudWatch, Azure App Insights/Monitor.
-   SAP Connectors – e.g., SAP ABAP, SAP HANA.
-   APM / Observability Connectors – e.g., Dynatrace, AppDynamics, New Relic, Prometheus, Elasticsearch.
-   Kubernetes Connector – e.g., Kubernetes and OpenShift clusters using the Kubernetes API and Prometheus metrics 

This SOP does not replace connector-specific technical documentation, such as:

  

-   “AWS Connector – Installation &amp; Configuration Guide”
-   “Azure Connector – Installation &amp; Configuration Guide”
-   “SAP Connector / SAP HANA Connector – Installation &amp; Configuration Guide”
-   “Kubernetes Connector – Installation &amp; Configuration Guide” 

Those documents contain detailed commands (CLI), SQL scripts, configuration files (e.g., YAML), and product-specific nuances. 

This SOP references those documents and provides the standardized process and governance around them.  

## Roles and Responsibilities {#roles-and-responsibilities}

The following roles are involved in the lifecycle of HEAL Connectors. Responsibilities may be distributed across multiple teams depending on the customer’s organization, but **ownership must be** **clearly assigned** before production use.

**HEAL PD Team**

The HEAL Product / Delivery (PD) Team is responsible for:

-   Designing the connector architecture, mappings, and data flows.
-   Providing connector build artifacts (e.g., connector.tar.gz, SQL scripts, reference configuration files).
-   Performing or closely supporting initial deployments in POC, UAT, and first production rollout.
-   Supporting complex troubleshooting, root cause analysis, and performance tuning.
-   Providing guidance for upgrades, compatibility, and best practices.

**Customer / Client Platform Team (PD / Infra / SRE)**

The Customer / Client Platform Team (which may include PD, Infrastructure, and SRE teams) is responsible for the following:

-   Owning **day-to-day operations** of HEAL Connectors, including basic health checks and first-level troubleshooting.
-   Providing and maintaining the underlying infrastructure (e.g., VMs, storage, Docker/Podman runtimes, Kubernetes nodes, and OS patches).
-   Providing and managing required API credentials, certificates, and firewall/proxy configurations needed to reach external systems and the HEAL platform.
-   Raising and approving change requests (CRs) and maintenance windows for connector installation, upgrades, and decommissioning.

## Connector Architecture Overview {#connector-architecture-overview}

This section describes how HEAL Connectors fit into the overall HEAL architecture and clarifies when to use **connectors** for data collection mechanisms.

### Where Connectors Fit in HEAL {#where-connectors-fit-in-heal}

The HEAL platform ingests telemetry from multiple sources. In this document, we focus on HEAL Connectors, which are responsible for ingesting data from third-party tools and platforms such as:

-   AppDynamics
-   Dynatrace
-   SAP
-   Prometheus
-   AWS CloudWatch
-   Azure Monitor / AppInsights
-   Kubernetes and OpenShift
-   Elasticsearch and other observability stacks

> **Note:** HEAL also supports agent-based data collection (e.g., host or application agents). Those mechanisms are covered in separate agent-specific SOPs.

Why Use Connectors

HEAL Connectors are typically chosen in the following scenarios:

-   A third-party monitoring or observability tool is already deployed and widely used (e.g., AppDynamics, Dynatrace, Prometheus, cloud-native monitoring services).
-   It is not possible or not permitted to deploy HEAL agents on the underlying systems due to:
    -   Security and compliance restrictions
    -   Vendor support or contractual limitations
    -   Operational constraints (e.g., managed services, SaaS platforms)
-   The organization wants HEAL to act as a central aggregation and intelligence layer, providing the following:
    -   A single source of truth across multiple monitoring tools.
    -   Consolidated analytics and AI-driven insights without duplicating instrumentation.

In short, connectors are the preferred mechanism whenever HEAL needs to leverage existing monitoring data from external systems, rather than directly instrumenting those systems with HEAL agents.

### High-Level Connector Data Flow {#high-level-connector-data-flow}

<figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_conn_dataflow.png" alt="High-Level Connector Data Flow: third-party tools &amp; platforms feed the HEAL Connector (Data Collection, Normalization &amp; Transformation), which ingests into HEAL (Metrics &amp; Transactions via HAProxy/Data Receiver/OpenSearch, Events via RabbitMQ, Topology to Control Center / Service Dependency Map, and Analytics &amp; Dashboards)" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"><figcaption style="font-size:0.9em;margin-top:4px">High-Level Connector Data Flow</figcaption></figure>

At a high level, the connector data flow is:

**1\. Data Collection:** A HEAL Connector periodically pulls data from the target tool or platform using its supported interfaces, such as:

-   REST / HTTP(S) APIs
-   Vendor SDKs
-   JDBC / ODBC drivers (for databases like SAP HANA)
-   SAP-specific libraries and RFC/JCo interfaces
-   Kubernetes API server and/or Prometheus endpoints

**2\. Normalization and Transformation:** The raw data is normalized and mapped into HEAL’s internal data model. Connectors use a KPI Adapter / ETL model to transform raw metrics, logs, events, and topology into:

-   HEAL KPIs (workload and behavior)
-   Transactions and traces (where applicable)
-   Events, and topology relationships

**3\. Ingestion into HEAL:** The transformed data is then routed into the HEAL ingestion and processing layer. Broadly:  
a. **Metrics &amp; Transactions:**  

-   Sent via HAProxy for load balancing
-   Processed by the Data Receiver
-   Stored in OpenSearch for search, analytics, and visualization

b. **Events:**

-   Stored in OpenSearch for search, correlation, and analytics
-   Published to RabbitMQ for further processing, including HEAL Gen AI workflows

c. **Topology**: 

-   Forwarded to the Control Center (CC) module
-   Used to build and maintain service and dependency views (Service Dependency Map / SDM) within the HEAL UI

4\. **Analytics and Dashboard:** Once ingested, HEAL applies analytics and AI on top of connector data, including the following:

-   Anomaly detection and early warning
-   Correlation and Root Cause Analysis (RCA)
-   Capacity, performance, and reporting
