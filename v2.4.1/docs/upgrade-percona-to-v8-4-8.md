---
title: "Upgrade Percona to v8.4.8 (HEAL v2.3.2 to v2.3.4)"
description: "Upgrade the two Percona nodes from v8.0.42 to v8.4.8 on HEAL v2.3.2, v2.3.3 and v2.3.4, with the replication checks."
reading_time: 4
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:44:14.169Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "5205fb34-4243-45b8-81f9-e24dbd8e1e87"
---

Use this procedure to upgrade Percona from v8.0.42 to v8.4.8 on the two Percona nodes of a HEAL v2.3.2, HEAL v2.3.3 or HEAL v2.3.4 deployment. For the Percona architecture and its master–master replication, see the [Percona Guide](percona-guide.md). To upgrade Percona to v9.7.1, see Upgrading Percona to v9.7.1 (sign-in required).

Follow the steps below to deploy Percona v8.4.8:

## Before you begin {#before-you-begin}

> **Note:**
> 
> -   Percona is installed using the HEAL installer and the following steps must be performed after installing the respective HEAL version.
> -   After upgrading, Percona does not support reverting to an older version.
> -   Before upgrading to **HEAL v2.3.3 or above**, if the system already has **Percona v8.4.8 installed**, **ensure** that the **Percona upgrade is disabled** by **removing the Percona image entry** from the **config.txt file** located at: `a1home/HEAL_Upgrade_2.3.4/conf`

### Prerequisites {#prerequisites}

Ensure the following prerequisites are met:

1.  Ensure both Percona nodes are in sync.
2.  Take a backup of the following databases:
    -   `appsone`
    -   `appsonekeycloak`
    -   `appsone_mle`
    -   grafana DB

For the backup commands for these databases, see [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md).

## Upgrade procedures {#upgrade-procedures}

Use the procedure for your HEAL version. Both procedures change the Percona image in **percona.nomad** from `percona:8.0.42` to `percona:8.4.8`.

### <span id="heal-v2-3-3-and-v2-3-4"></span>Upgrading Percona for HEAL v2.3.3 and HEAL v2.3.4 {#upgrading-percona-for-heal-v2-3-3-and-heal-v2-3-4}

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
    
    ```plaintext
    auto_increment_offset=2
    ```
    
    > **Note:** Default value is 1. Node 1 should retain its default value.
    
5.  Backup the Percona data directory on both nodes in the following path:
    
    `/<Installation_Path>/Appsone_Service/data`
    
6.  Update the Percona image version by editing the **percona.nomad** file:
    
    ```plaintext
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
     

### <span id="heal-v2-3-2"></span>Upgrading Percona for HEAL v2.3.2 {#upgrading-percona-for-heal-v2-3-2}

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
    
    ```plaintext
    auto_increment_offset=2
    ```
    
    > **Note:** Default value is 1. Node 1 should retain its default value.
    
4.  Backup the Percona data directory on both nodes in the following path:
    
    `/<Installation_Path>/Appsone_Service/data`
    
5.  Update the Percona image version by editing the **percona.nomad** file:
    
    ```plaintext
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
     

**Related**

-   [Percona Guide](percona-guide.md) — architecture, replication, tables and Consul keys of HEAL’s Percona database.
-   Upgrading Percona to v9.7.1 (sign-in required) — upgrade Percona to v9.7.1 in HA and standalone deployments.
-   [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md) — back up the appsone, appsonekeycloak, appsone\_mle and grafana databases.
