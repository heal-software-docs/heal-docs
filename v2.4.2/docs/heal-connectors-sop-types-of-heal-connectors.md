---
title: "Types of HEAL Connectors"
description: "Types of HEAL Connectors in HEAL Connectors – Standard Operating Procedure (SOP)."
reading_time: 7
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T07:35:51.106Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d54dd1c4-3e70-41c6-863c-ec606f5e81fc"
---

## Types of HEAL Connectors {#types-of-heal-connectors}

HEAL provides multiple types of connectors to integrate with external platforms and monitoring tools. While each connector has its own installation and configuration guide, they all follow the same core pattern: **poll &gt; transform &gt; ingest** into the HEAL platform.

The high-level categories and examples are described below.

### Cloud Connectors {#cloud-connectors}

Cloud Connectors integrate HEAL with major cloud platforms, allowing the platform to consume native cloud metrics, logs, and events.

-   **AWS Connector**
    -   Pulls metrics, log KPIs, and transaction logs from AWS CloudWatch.
    -   Supports collection of EC2 and service-level metrics, logs, and other CloudWatch-based KPIs.
    -   Enables HEAL to perform anomaly detection, correlation, and capacity analysis on AWS workloads.
-   **Azure Connector**
    -   Pulls metrics, log KPIs, and transaction data from Azure Monitor and Application Insights (AppInsights).
    -   Supports application, infrastructure, and platform-level KPIs exposed through Azure observability services.
    -   Provides visibility into Azure-native applications and services within HEAL.

### SAP &amp; Database Connectors {#sap-database-connectors}

These connectors integrate HEAL with SAP landscapes and database platforms, enabling deep visibility into enterprise applications and their supporting databases.

-   **SAP ABAP Connector**
    -   Connects to the SAP message server using SAP JCo/RFC interfaces.
    -   Fetches workload and behavior metrics from SAP systems (e.g., dialog response times, work process utilization, queue metrics).
    -   Transforms and pushes SAP KPIs into HEAL for end-to-end visibility and correlation with surrounding systems.
-   **SAP HANA Connector**
    -   A hybrid connector that uses **JDBC (design-time)** and **ODBC (run-time)** interfaces to connect to SAP HANA databases.
    -   Collects HANA performance and workload KPIs, such as memory usage, query performance, and connection statistics.
    -   Loads HANA-derived KPIs into HEAL, enabling integrated analysis with application and infrastructure data.

### APM / Observability Connectors {#apm-observability-connectors}

APM / Observability Connectors integrate HEAL with existing monitoring and tracing tools, allowing reuse of existing instrumentation and telemetry.

-   AppDynamics Connector
    -   Fetches KPIs and transaction data from AppDynamics via its APIs.
    -   HEAL’s adapter transforms AppDynamics metrics, events, and transaction traces into HEAL’s internal format (including gRPC-based ingestion where applicable).
    -   Enables HEAL to correlate AppDynamics application data with infrastructure, logs, and other domains.
-   Dynatrace Connector
    -   Fetches KPIs and transaction data from Dynatrace APIs.
    -   Leverages Dynatrace’s Smartscape and metrics as input into HEAL’s anomaly detection and RCA.
-   New Relic / Other APM Tools
    -   Integrations for tools such as New Relic and similar APM platforms are supported through their APIs/SDKs.
    -   **Follow the same pattern:** pull relevant metrics, events, and **traces → transform → ingest** into HEAL.
-   Prometheus Connector
    -   Pulls metrics from **Prometheus** via its API.
    -   Ideal for Kubernetes and cloud-native environments that already expose metrics in Prometheus format.
    -   Allows HEAL to leverage Prometheus-based telemetry for advanced analytics.
-   **Elasticsearch Connector**
    -   Pulls log patterns and raw logs from **Elasticsearch** using its SDK / APIs.
    -   Enables HEAL to generate log-based KPIs, support search/analytics use cases, and correlate log anomalies with metrics and events.

### Kubernetes / OpenShift Connector {#kubernetes-openshift-connector}

-   Integrates HEAL with Kubernetes and OpenShift clusters.
-   Fetches:
    -   Cluster-level metrics (nodes, control plane)
    -   Pod and container-level KPIs (CPU, memory, restarts, etc.)
    -   Events and basic topology information (namespaces, deployments, services)
-   Uses the **Kubernetes API server** and **Prometheus endpoints** (where available) as data sources.
-   Deployed as a **standalone connector container** that runs outside or inside the cluster, depending on the chosen architecture. 

This connector allows HEAL to visualize and analyze containerized workloads and microservices alongside traditional infrastructure and application components.  

### Storage Connectors {#storage-connectors}

Storage Connectors bring data from storage management tools into HEAL.

-   **HPE Storage Connector**
    -   Reads the performance, capacity, and hardware status of HPE XP8 arrays from the REST API of HPE XP Performance Advisor.
    -   Reports KPIs for hosts, ports, MP blades, cache partitions, and pools.
    -   Runs as a container on a HEAL server. Nothing is installed on the arrays.
    -   See [HPE Storage — Prerequisites](prereq-storage-hpe.md).

### Network Connectors {#network-connectors}

Network Connectors bring data from network monitoring tools into HEAL.

-   **Riverbed Connector**
    -   Reads the traffic of branch links from the reporting REST API of Riverbed NetProfiler, which collects NetFlow data.
    -   Reports the utilization, bytes per second, and packets per second of each host.
    -   Runs as a container on a HEAL server. Nothing is installed on NetProfiler.
    -   See [Riverbed Integration](supported-technologies-riverbed.md).

### Customer-Specific Connectors {#customer-specific-connectors}

In addition to standard productized connectors, HEAL supports customer-specific connectors for other monitoring and IT operations tools, such as (but not limited to):

-   ManageEngine
-   SolarWinds
-   PRTG
-   Motadata

These connectors follow the same design principles:  

-   Poll or subscribe to data from the external tool (metrics, logs, events, or topology).
-   Transform data into HEAL-compliant KPIs and entities via the ETL/KPI Adapter model.
-   Ingest the transformed data into HEAL for unified analytics, correlation, and visualization.

## Global Prerequisites (Applicable to All Connectors) {#global-prerequisites-applicable-to-all-connectors}

The following prerequisites apply to all HEAL Connectors, regardless of the specific tool or platform being integrated. Connector-specific guides may define additional requirements, but the items in this section must be satisfied before any connector installation or configuration begins.

### Environment &amp; Infrastructure {#environment-infrastructure}

All connector deployments must meet the following baseline infrastructure requirements:

1.  Operating System
    -   A supported Linux or compatible operating system.
    -   Connectors are typically deployed as containers and require a container runtime such as the following:
        -   Docker or
        -   Podman (or an equivalent OCI-compliant runtime).
2.  Compute and Storage Resources 

The host (VM, bare-metal, or node) on which the connector runs must have sufficient resources, sized based on:  

-   Number of monitored entities (applications, hosts, namespaces, clusters, SAP systems, etc.)
-   Expected metrics and logs volume from the source tool/platform
-   Configured polling interval and retention strategy
-   Additional overhead for TLS, parsing, and ETL processing

### Network &amp; Connectivity {#network-connectivity}

The following network prerequisites must be met to ensure successful data collection and ingestion:

**Firewall Rules / Open Ports**

Ensure that network and firewall rules allow at least the following paths:

a. **Connector → External Tool / Platform:** Outbound connectivity to the APIs, databases, or clusters of the target system (e.g., AppDynamics controller, Dynatrace API, AWS/Azure endpoints, SAP message server, Kubernetes API server, Prometheus endpoints, and Elasticsearch).

b. **Connector → HEAL Ingestion Layer:** Outbound connectivity from the connector to the HEAL platform components, such as:

-   HAProxy (as the front door for ingestion). 
-   Data Receiver / OTEL Collector and related services

c. **Connector → Percona / MySQL:** Connectivity from the connector container/host to the HEAL database layer, including:

-   dataadapter\_\* schemas (connector-specific schemas)
-   appsone schema (central HEAL schema)

**Proxy Configuration (If Applicable)**

If outbound traffic to external APIs (e.g., cloud providers, SaaS tools) must pass through an HTTP/HTTPS proxy, ensure the following:

-   Proxy details (URL, port, authentication if required) are available.
-   Environment variables or connector configuration parameters for proxy usage are correctly set.
-   Firewall rules allow traffic from the connector host to the proxy.

### Authentication &amp; Credentials {#authentication-credentials}

Before deployment, the following access credentials and identities must be provisioned and approved according to the organization’s security policies:

a. **API and Platform Credentials:** API keys, tokens, client IDs, and client secrets for platforms such as:

-   Dynatrace
-   AppDynamics
-   New Relic
-   AWS (CloudWatch, logs)
-   Azure (Monitor, AppInsights)
-   Prometheus / other observability APIs 

Scope/permissions should follow a least-privilege model, providing only the access required for data collection.  
b. **Database Accounts**

-   SAP HANA or other database credentials with permissions to query required monitoring and performance views.
-   Percona/MySQL accounts (for dataadapter\_\* and appsone schemas) with appropriate read/write permissions for connector operations.

c. **SAP User**

-   For SAP ABAP connectors, a dedicated SAP user with sufficient authorizations for background jobs and RFC/JCo access.
-   The SAP user should follow SAP security best practices (non-dialog, restricted roles, audited usage).

d. **Kubernetes Service Account** For Kubernetes/OpenShift connectors, a service account with cluster-view or namespace-view permissions as required, typically including the following:

-   Access to nodes, pods, deployments, replica sets, services, ingresses, and events
-   Access to relevant metrics endpoints (directly or via Prometheus) 

All credentials must be handled and stored in accordance with the organization’s secret management and security policies (e.g., use of vaults, secret stores, and password managers).  

### HEAL Platform Readiness {#heal-platform-readiness}

Prior to deploying any connector, the target HEAL environment must be fully provisioned and reachable:

a. **Core HEAL Components** 

Verify that the following components are deployed, running, and reachable from the connector host/network:

-   HEAL UI
-   Control Center (CC)
-   Percona/MySQL (including appsone and dataadapter\_\* schemas)
-   OpenSearch
-   Keycloak (for authentication and RBAC)
-   HAProxy and associated ingestion endpoints

b. **Accounts and Tenants**

-   Required accounts/tenants/organizations must be created in Control Center (CC).
-   Appropriate roles and access permissions must be assigned to HEAL administrators and SREs responsible for the connector.

c. **KPI / Metric Definitions**

-   Standard KPIs and metric definitions required by the connector should already exist in CC, or
-   Custom KPIs must be created as per the connector design (for specialized or customer-specific metrics). 

Ensuring HEAL platform readiness before connector installation reduces rework and ensures that ingested data is immediately visible and usable in HEAL dashboards, SDM, and analytics.
