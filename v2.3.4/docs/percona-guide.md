---
title: "Percona Guide"
description: "Percona as HEAL's config database: architecture, replication, and upgrade procedures."
reading_time: 7
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.912Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ad0b05f3-71e4-4cce-8727-9faca0bb4895"
---

## Introduction {#introduction}

Percona is integrated within the HEAL platform as the underlying database layer, providing a robust, high-performance, and scalable foundation for storing only config data.

Percona plays a critical role in ensuring efficient data ingestion and consistent data availability across components like Control Center, data receivers, and analytics modules. Its support for replication and clustering enables HEAL to maintain fault tolerance and seamless data synchronisation across nodes, which is essential for large-scale, high-load environments.

> **Looking for supported versions?** For the list of MySQL/Percona versions certified for HEAL, see [Supported Technologies: MySQL / Percona](supported-technologies-mysql-percona.md). This guide covers deployment, behavior, and upgrade of the Percona database layer.

## Architecture {#architecture}

<figure><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/perc-p05-01.png" alt="Architecture diagram showing Percona at the center connected to Trino DB, Advance Analytic DS UI, HEAL Control Center, Redis Micro-Service, HEAL API Service, Event Correlation, ML Flow, Job Executor, and Keycloak" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

## Percona Behavior {#percona-behavior}

### Master–Master Replication {#master-ndash-master-replication}

Master–master replication is a **bi-directional replication configuration** in which two Percona nodes function as both **master and replica simultaneously**. In this setup, each node supports read and write operations, and any changes performed on one node are automatically replicated to the other, ensuring data consistency and high availability.

**Key characteristics** are as follows:

-   Both nodes accept **read and write operations**.
-   Data changes are **synchronized across nodes in real time**.
-   Provides **high availability and redundancy** for critical systems.

In this configuration, replication occurs in both directions:

<figure><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/perc-p06-01.png" alt="Percona Node 1 Master/Replica and Percona Node 2 Master/Replica bi-directional replication diagram" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

This setup ensures **high availability and redundancy** by maintaining synchronized data across both nodes:

1.  Each node acts as both **master and replica**.
2.  Changes (writes) on **Node 1** are replicated to **Node 2**.
3.  Changes on **Node 2** are simultaneously replicated back to **Node 1**.
4.  Replication uses **binary logs and relay logs** to sync data between nodes.

> **Note:** Although referred to as “Master–Master” replication, this setup is technically implemented as two **Master–Replica replication configurations**, established in reverse directions between the nodes.

## Percona Tables Overview {#percona-tables-overview}

The following section provides a structured description of a few database tables used in HEAL for configuration, data collection, and system management.

***For example:***

**1\. Timezone and Type Configuration**

-   **`mst_timezone`:** Stores timezone details for accounts, applications, and users. Contains only master data.
-   **`mst_type`:** Defines attribute types used across HEAL modules (e.g., KPI, agent, signal). Non-modifiable master data.
-   **`mst_subtype`:** Defines subtypes corresponding to each type. Non-modifiable master data.

**2\. Component and Version Management:**

-   **`mst_component_type`:** Lists supported component types for data collection.
-   **`mst_component`:** Contains component details; supports custom entries via API.
-   **`mst_component_mapping`:** Maps component types to components.
-   **`mst_component_version` / `mst_common_version`:** Defines supported versions and groups similar versions.

**3\. Attribute and KPI Configuration:**

-   **`mst_common_attributes`:** Stores attributes used in data collection.
-   **`mst_component_attribute_mapping`:** Maps components to attributes.
-   **`mst_kpi_group` / `mst_kpi_details`:** Defines grouped and non-grouped KPIs.
-   **`mst_component_version_kpi_mapping`:** Maps components with KPIs.

**4\. Producer Configuration:**

-   **`mst_producer_type`:** Defines supported data collection methods (JDBC, JMX, SSH, HTTP, etc.).
-   **`mst_producer` &amp; related tables:** Store producer configurations and parameters.

**5\. Mapping and Tagging**

-   **`tag_details` / `tag_mapping`:** Enables flexible mapping across entities (KPI, services, agents, etc.).

**6\. Agent and Account Management:**

-   **`agent` / `component_agent` / `jim_agent`:** Stores agent configurations.
-   **`agent_account_mapping` / `agent_comp_instance_mapping`:** Defines agent relationships.

**7\. Maintenance and Scheduling:**

-   **`maintenance_details`:** Defines maintenance windows for filtering KPI data.
-   **`service_maintenance_mapping` / `recurring_details`:** Maps and schedules maintenance.

**8\. Access Control and User Management:**

-   **`mst_roles` / `mst_access_profiles`:** Defines roles and access profiles.
-   **`user_attributes` / `user_access_details`:** Stores user access and permissions.

**9\. Routing and UI Configuration:**

-   **`mst_routes` / `mst_page_actions`:** Defines API routes and UI actions.
-   **`mst_routes_mapping`:** Maps routes to features and permissions.

**10\. KPI Configuration:**

-   **`comp_instance_kpi_configuration`:** Stores persistence and suppression settings.
-   **`comp_instance_kpi_threshold_details`:** Stores threshold configurations per KPI.

> **Note:** Do not modify the tables below:
> 
> -   `mst_access_profile_feature_mapping`
> -   `mst_access_profile_mapping`
> -   `mst_access_profiles`
> -   `mst_big_features`
> -   `mst_category_details`
> -   `mst_common_attribute_type_values`
> -   `mst_common_attributes`
> -   `mst_common_version`
> -   `mst_component`
> -   `mst_component_attribute_auto_discovery_mapping`
> -   `mst_component_attribute_mapping`
> -   `mst_component_files`
> -   `mst_component_mapping`
> -   `mst_component_type`
> -   `mst_component_version`
> -   `mst_component_version_kpi_mapping`
> -   `mst_computed_kpi_details`
> -   `mst_computed_kpi_mappings`
> -   `mst_connector_chain_worker_mapping`
> -   `mst_connector_chains`
> -   `mst_connector_details`
> -   `mst_connector_instance_details`
> -   `mst_connector_instance_worker_parameters_mapping`
> -   `mst_connector_template`
> -   `mst_connector_worker_parameters`
> -   `mst_connector_workers`
> -   `mst_dashboard`
> -   `mst_dashboard_filters`
> -   `mst_dashboard_filters_mapping`
> -   `mst_date_component_data`
> -   `mst_date_picker_setting`
> -   `mst_datepicker_dashboard_mapping`
> -   `mst_domain_entities`
> -   `mst_domain_feature_mapping`
> -   `mst_error_codes`
> -   `mst_features`
> -   `mst_filter_types`
> -   `mst_graphql_queries`
> -   `mst_graphql_query_entities_mapping`
> -   `mst_jim_exit_details`
> -   `mst_jim_exit_type_mapping`
> -   `mst_kpi_details`
> -   `mst_kpi_group`
> -   `mst_llm_commands`
> -   `mst_page_actions`
> -   `mst_producer`
> -   `mst_producer_attributes`
> -   `mst_producer_kpi_mapping`
> -   `mst_producer_type`
> -   `mst_refresh_conf_details`
> -   `mst_role_feature_mapping`
> -   `mst_roles`
> -   `mst_routes`
> -   `mst_routes_mapping`
> -   `mst_sub_type`
> -   `mst_timezone`
> -   `mst_type`
> -   `mst_widget_types`

## Percona v8.4.8 Deployment {#percona-v8-4-8-deployment}

Follow the steps below to deploy Percona v8.4.8:

> **Note:**
> 
> -   Percona is installed using the HEAL installer and the following steps must be performed after installing the respective HEAL version.
> -   After upgrading, Percona does not support reverting to an older version.
> -   Before upgrading to **Heal v2.3.3 or above**, if the system already has **Percona v8.4.8 installed**, **ensure** that the **Percona upgrade is disabled** by **removing the Percona image entry** from the **config.txt file** located at: `a1home/HEAL_Upgrade_2.3.4/conf`

### Prerequisites {#prerequisites}

Ensure the following prerequisites are met:

1.  Ensure both Percona nodes are in sync.
2.  Take a backup of the following databases:
    -   `appsone`
    -   `appsonekeycloak`
    -   `appsone_mle`
    -   grafana DB

### Installation {#installation}

Percona installation is performed automatically as part of the HEAL installer.

## Upgradation {#upgradation}

Follow the steps below for the installation of the latest Percona:

### Upgrading Percona for Heal v2.3.3 and Heal v2.3.4\_upgrade {#upgrading-percona-for-heal-v2-3-3-and-heal-v2-3-4-upgrade}

Follow the steps below for the upgrade:

1.  Navigate to Percona Node 1 and validate the replication by executing the following command:
    
    ```sql
    show replica status\G;
    ```
    
    > **Note:** Ensure there are no errors. Fix any issues before proceeding.
    
    **a.** Stop replication on Node 1:
    
    ```sql
    stop replica;
    reset replica all;
    ```
    
2.  Navigate to Percona Node 2 and validate the replication by executing the following command:
    
    ```sql
    show replica status\G;
    ```
    
    > **Note:** Ensure there are no errors. Fix any issues before proceeding.
    
    **a.** Stop replication on Node 2:
    
    ```sql
    stop replica;
    reset replica all;
    ```
    
3.  Copy the latest **my.cnf** file (on both nodes) to the following path:
    
    `/<Installation_Path>/Appsone_Service/conf/PERCONA`
    
    > **Note:** Take a backup of the existing **my.cnf**.
    
4.  Update the **my.cnf** configuration for Node 2:
    
    ```ini
    auto_increment_offset=2
    ```
    
    > **Note:** Default value is 1. Node 1 should retain its default value.
    
5.  Backup the Percona data directory on both nodes in the following path:
    
    `/<Installation_Path>/Appsone_Service/data`
    
6.  Update the Percona image version by editing the **percona.nomad** file:
    
    ```ini
    From: percona:8.0.42
    To: percona:8.4.8
    ```
    
7.  Load, tag, and push the latest image.
    
    **File: percona\_8.4.8.tar**
    
    ```bash
    docker load -i percona_8.4.8.tar
    docker tag <module name> <hostname:port>/<build name>
    docker push <serverhostname>:8091/<module_name>:<version>
    ```
    
8.  Update the following Consul key:
    
    ```bash
    consul kv put service/percona/replication/status 1
    ```
    
9.  Stop the Percona service by executing the command below:
    
    ```bash
    nomad stop percona
    ```
    
10.  Start the Percona service by executing the command below:
     
     ```bash
     nomad run percona.nomad
     ```
     
11.  Verify node status as below:
     -   Up
     -   Healthy
12.  Update the **startServices** &amp; **check\_replication** script.
     
     **a.** Copy the latest **startServices.sh** and **check\_replication.sh** to `a1home` (primary server).
     
13.  Execute the following script:
     
     ```bash
     ./startServices.sh Default
     ```
     
     > **Note:** This script enables HA replication. Wait until execution completes.
     
14.  Validate replication on both Node 1 &amp; Node 2 by executing the following command:
     
     ```sql
     show replica status\G;
     ```
     
     **Expected output:**
     
     ```plaintext
     Replica_IO_Running: Yes
     Replica_SQL_Running: Yes
     ```
     
15.  Check the binary log status (to obtain the log file name and position) by executing the following command:
     
     ```sql
     show binary log status\G;
     ```
     
     > **Note:** In **Percona Server 8.4.8**, the command **SHOW MASTER STATUS\\G;** has been replaced with the above command.
     

### Upgrading Percona for Heal v2.3.2 {#upgrading-percona-for-heal-v2-3-2}

Follow the steps below for the upgrade:

1.  Navigate to Percona Node 2 and validate the replication by executing the following command:
    
    ```sql
    show replica status\G;
    ```
    
    > **Note:** Ensure there are no errors. Fix any issues before proceeding.
    
    **a.** Stop replication on Node 2:
    
    ```sql
    stop replica;
    reset replica all;
    ```
    
2.  Copy the latest **my.cnf** file (on both nodes) to the following path:
    
    `/<Installation_Path>/Appsone_Service/conf/PERCONA`
    
    > **Note:** Take a backup of the existing **my.cnf**.
    
3.  Update the **my.cnf** configuration for Node 2:
    
    ```ini
    auto_increment_offset=2
    ```
    
    > **Note:** Default value is 1. Node 1 should retain its default value.
    
4.  Backup the Percona data directory on both nodes in the following path:
    
    `/<Installation_Path>/Appsone_Service/data`
    
5.  Update the Percona image version by editing the **percona.nomad** file:
    
    ```ini
    From: percona:8.0.42
    To: percona:8.4.8
    ```
    
6.  Load, tag, and push the latest image.
    
    **File: percona\_8.4.8.tar**
    
    ```bash
    docker load -i percona_8.4.8.tar
    docker tag <module name> <hostname:port>/<build name>
    docker push <serverhostname>:8091/<module_name>:<version>
    ```
    
7.  Update the following Consul key:
    
    ```bash
    consul kv put service/percona/replication/status 1
    ```
    
8.  Stop the Percona service by executing the command below:
    
    ```bash
    nomad stop percona
    ```
    
9.  Start the Percona service by executing the command below:
    
    ```bash
    nomad run percona.nomad
    ```
    
10.  Verify node status as below:
     -   Up
     -   Healthy
11.  Update the **startServices** &amp; **check\_replication** script.
     
     **a.** Copy the latest **startServices.sh** and **check\_replication.sh** to `a1home` (primary server).
     
12.  Execute the following script:
     
     ```bash
     ./startServices.sh Default
     ```
     
     > **Note:** This script enables HA replication. Wait until execution completes.
     
13.  Validate replication on Node 2 by executing the following command:
     
     ```sql
     show replica status\G;
     ```
     
     **Expected output:**
     
     ```plaintext
     Replica_IO_Running: Yes
     Replica_SQL_Running: Yes
     ```
     
14.  Check the binary log status (to obtain the log file name and position) by executing the following command:
     
     ```sql
     show binary log status\G;
     ```
     
     > **Note:** In **Percona Server 8.4.8,** the command **SHOW MASTER STATUS\\G;** has been replaced with the above command.
     

**Next**

-   [Supported Technologies: MySQL / Percona](supported-technologies-mysql-percona.md) — certified MySQL/Percona versions for HEAL.
-   [HEAL Services](heal-services/index.md) — platform services that depend on the Percona database layer.
-   [Data Receiver Segregation and Configuration Guide](data-receiver-segregation-config-guide.md) — update endpoint mappings stored in Percona.
