---
title: "KeyDB — Prerequisites & Deployment"
description: "Prerequisites and deployment steps for out-of-the-box KeyDB monitoring."
reading_time: 2
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T10:01:45.888Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "a9218bf2-58c8-4f87-9f60-7d55325169d5"
---

This article covers the prerequisites and deployment steps to enable out-of-the-box (OOB) monitoring of KeyDB in HEAL. KeyDB is monitored in the same way as Redis: HEAL producer scripts run through a Component Agent and push the collected metrics to the HEAL Ingestion API layer.

## Prerequisites {#prerequisites}

Complete the following before adding the KeyDB component in the HEAL Control Center:

-   HEAL 2.3.2\_Upgrade and above — KeyDB OOB component support can be migrated on top of this baseline.
-   Network reachability from the Component Agent host to the KeyDB instance on its monitor port.
-   KeyDB authentication credentials (username and password) if authentication is enabled on the instance.
-   For SSL-enabled monitoring: the CA certificate, the client certificate, and the client key files available on the Component Agent host, with read permissions for the user that runs the Component Agent.
-   A Component Agent that can be deployed on the KeyDB server (or on a host with network access to it).

## Deployment {#deployment}

The deployment steps are as follows:

1.  Copy the following database migration scripts to the database migration directory:
    
    -   `20260720113842-add-key-db-component.up.sql`
    -   `20260720113842-add-key-db-component.down.sql`
    
    Destination:
    
    ```bash
    /<Install_Path>/Appsone_Service/migrate-db/appsone
    ```
    
2.  Run the following command to apply the database migration:
    
    ```bash
    env 'MIGRATION-DIR=./appsone' SUBNAME=//<percona_ip>:3307/appsone username=<username> password=<password> java -jar migrate-db.jar --migrate
    ```
    
3.  Once the database migration completes successfully, log in to the HEAL Control Center.
4.  Create a new KeyDB component instance from the SDM (Service Definition Model) page.
    
    #### Create a KeyDB instance {#create-a-keydb-instance}
    
    Provide the required attributes for the KeyDB instance in the SDM form. The Control Center shows the fields relevant to the selected SSL mode.
    
    > Note: To monitor all required KeyDB ports, create a separate component instance for each port, similar to Redis monitoring.
    
5.  Create a Component Agent and map it to the corresponding KeyDB component instance.
6.  Deploy the Component Agent on the KeyDB server.
7.  Copy the following scripts to the Component Agent producers directory:
    -   `Fetch_KeyDB_Host_Availability.sh`
    -   `Fetch_KeyDB_Cluster_Availability.sh`
    -   `Fetch_KeyDB_Core_Non_Group.sh`
8.  Update the required ownership and permissions for the scripts.
9.  Start the Component Agent and verify that KeyDB metrics are being collected successfully.

> Note: For SSL-enabled KeyDB monitoring, ensure that the certificate files (CACerts, KeyDB Cert, and KeyDB Key) have appropriate read permissions. The Component Agent must run as the same user that has access to these certificate files.

---

**See also:** [KeyDB (what HEAL monitors)](supported-technologies-keydb.md) · [KeyDB KPIs](supported-technologies-keydb.md) · [Viewing KeyDB KPIs](component-kpis-keydb.md)
