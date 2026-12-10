---
title: "Standard Installation Procedure (All Connectors)"
description: "The common installation pattern shared by all HEAL Connectors."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.548Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "18c60f0a-cc4e-4f68-b19f-1e058b5504f1"
---

## Standard Installation Procedure (All Connectors) {#standard-installation-procedure-all-connectors}

> **Note:** This section describes the common installation pattern across all HEAL Connectors (e.g., AWS, Azure, SAP HANA, AppDynamics, Kubernetes). Always refer to the connector-specific installation guide for exact filenames, parameters, and any additional steps.

Obtain Artifacts

From the HEAL PD team or approved distribution channel, obtain the connector package:

-   **connector.tar.gz** – top-level archive for the connector, which typically contains:
    -   conf.tar – configuration files
    -   sql.tar – database scripts
    -   ext-system-adapter\_&lt;tag&gt;.tar – connector container image (where &lt;tag&gt; is the connector version/build tag)

### Prepare Connector Directory {#prepare-connector-directory}

On the HEAL server where the connector will run:

a. Create or navigate to the desired installation directory (for example /opt/heal/&lt;connector&gt;).  
b. Extract the connector archives:  

```
tar -xvf connector.tar.gz       # or specific connector tar file name
```

After extraction, you should see a structure similar to the following:

```
connector/
conf.properties, logback.xml
adapter.sql
adapter_insert.sql...
ext-system-adapter_<tag>.tar
```

Create a directory for logs:

```
mkdir -p connector/logs
```

### Load Connector Image {#load-connector-image}

Load the connector image into the container runtime:

```
docker load -i ext-system-adapter_<tag>.tar
```

For environments using Podman (for example, some Kubernetes or OpenShift setups), use the equivalent podman load command.

### Prepare Schema – Run SQL Scripts {#prepare-schema-run-sql-scripts}

Each connector supplies database scripts under sql/&lt;ConnectorName&gt;/ (for example: Kubernetes, SapHana, AppD, AWS):

-   adapter.sql
    -   Creates the data adapter schema objects (tables, indexes, etc.).
-   adapter\_insert.sql and other tool-specific scripts
    -   Seed initial data such as configuration records, worker chains, parameters, and default mappings. 

Run these scripts against the Percona/MySQL instance:

```
mysql -h <percona-ip> -u <user> -p'<password>' -P <port> --ssl-mode=DISABLED dataadapter_script.sql
```

Use the exact script names and order specified in the connector-specific documentation (e.g., HANA, SAP, Kubernetes), as additional or updated scripts may be provided.

### Import Certificates (If TLS Is Required) {#import-certificates-if-tls-is-required}

HEAL connectors include a helper script, typically importCert.sh, to import trusted certificates into the connector’s truststore (for example, when connecting to HTTPS APIs or TLS-enabled databases).

General steps:

1\. Place required certificate files (.crt, .pem, etc.) in a known directory on the connector host.  
2\. Run importCert.sh with appropriate arguments, such as:

-   Keystore path
-   Alias name
-   Certificate file path 

Refer to the connector-specific guide for the exact syntax and any environment-specific considerations.  

### Run the Connector Container {#run-the-connector-container}

Start the connector as a container service. A typical Docker run pattern is the following:

```
docker run -d \
 --name heal-<connector-name> \
 -v /opt/heal/<connector>/conf:/opt/app/conf \
 -v /opt/heal/<connector>/logs:/opt/app/logs \
 --network <heal_network_or_host> \
 -e JAVA_OPTS="..." \
 ext-system-adapter_<tag>
```

> **Notes:**
> 
> -   Replace &lt;connector-name&gt;, &lt;connector&gt;, &lt;heal\_network\_or\_host&gt;, and &lt;tag&gt; with actual values.
> -   JAVA\_OPTS can include memory settings, system properties, or proxy configuration.
> -   For Podman or Kubernetes-based deployments, adapt this pattern to the appropriate deployment spec (Pod/Deployment YAML, etc.).

### Health Check {#health-check}

After starting the connector:

1\. Check container status  

```
docker ps
```

Confirm that the container is running and not restarting repeatedly.

2\. Inspect logs  

```
docker logs -f heal-<connector-name>
```

***Verify that:***

-   Database connections to dataadapter\_&lt;connector&gt; and appsone are successful.
-   No authentication or connectivity errors are reported for the target tool/platform.
-   Worker chains and scheduled jobs are starting as expected. 

Once these checks pass, the connector is ready for **Control Center (CC) configuration and data validation** as described in subsequent sections.  

## Control Center (CC) Configuration {#control-center-cc-configuration}

After the connector is installed and running, it must be configured in HEAL Control Center (CC) so that ingested data is correctly mapped to applications, services, hosts, and components in HEAL. 

This section describes the standard CC configuration steps applicable to all connectors.

### Create or Select Account {#create-or-select-account}

All connector configurations are associated with an **Account / Organization** in Control Center.

1\. Log in to HEAL Control Center (CC) with an administrator account.  
2\. Navigate to **Setup &gt; Accounts.**  
3\. Either:

-   **Create** a new Account / Organization for the customer or environment (e.g., Bank-Prod, Retail-UAT), or
-   **Select** an existing account / Organization if one is already defined for this environment.

4\. Ensure that the correct users and roles are associated with this account so that SREs and admins can view and manage connector-related entities.  

### Configure Applications, Services, Hosts, Component Instances {#configure-applications-services-hosts-component-instances}

Within CC, the Service Dependency Map (SDM) is used to logically model the environment that the connector will feed data into.

1\. Navigate to the SDM (Service Dependency Map) section.  
2\. **Applications:** Define logical business applications that the connector data will support. 

**For examples:** CoreBanking, DigitalBanking, eCommerce-Portal.  
3\. Services: Under each application, define services that represent major functional or technical units. 

**For examples**:

-   AWS\_Service for AWS-based workloads
-   Azure\_App for Azure-hosted applications
-   SAP\_Landscape for SAP systems
-   K8s\_Microservices for Kubernetes-based services

4\. **Hosts:** Create host entries representing the underlying systems or logical groupings behind the connector. Examples:

-   SAP-PRD-Host for a SAP production system
-   K8S-Master-01 for a Kubernetes control plane node
-   AWS-us-east-1 as a pseudo-host for a region or account 
-    These hosts act as anchor points for mapping connector-fed components and metrics.

5\. **Component Instances:** Create component instances to model the technical components that the connector will populate with metrics and events. Examples:

-   AWS\_EC2
-   Azure\_App
-   SAP\_MessageServer
-   SAP\_ApplicationServer
-   K8s\_Cluster, K8s\_Node, K8s\_Namespace, K8s\_Deployment 

Map each component instance to the corresponding host and service.  
6\. **Component Agents / Connectors Mapping:** Configure component agents/connectors within CC so that the data coming from the HEAL connector is correctly associated with the following:

-   The right application and service
-   The correct host and component instance Verify that the connector’s output (metrics, events, topology) appears under the intended components in SDM and other HEAL views.
