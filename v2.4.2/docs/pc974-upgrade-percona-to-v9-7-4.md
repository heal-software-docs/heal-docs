---
title: "Upgrade Percona from v9.7.1 to v9.7.4"
description: "Upgrade the Percona image and the client packages to v9.7.4"
reading_time: 4
updated: "Dec 24, 2026"
updated_iso: "2026-12-24T13:31:16.902Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6fd7d9f8-b109-47e1-919d-7634441dabd6"
---

Use these procedures to upgrade Percona from v9.7.1 to v9.7.4 on HEAL v2.4.2. You upgrade two parts: the MySQL client packages (the connector RPMs) on the Percona nodes, and the Percona image that runs in Nomad. Do the procedures in the order shown.

The steps are for a High Availability (HA) deployment with two Percona nodes. In a standalone deployment, do them on your one node, and skip the steps marked **HA only**.

## Before you begin {#before-you-begin}

Make sure that the following conditions are met:

-   HEAL is upgraded to v2.4.2; see [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md).
-   Percona runs v9.7.1. If it runs an earlier version, such as v8.4.8, it must be upgraded to v9.7.1 first. Contact HEAL Support for that upgrade.
-   The Percona nodes run RHEL 9.x.
-   **HA only:** Both nodes are healthy and in sync. To check this, do step 3 of [To verify the upgrade](pc974-upgrade-percona-to-v9-7-4.md#verify-974).
-   You have an approved maintenance window and a rollback procedure. Percona is not available while it restarts.

You need these files from the release. HEAL Support provides them.

| File | What it is |
| --- | --- |
| `mysql9_rpm.tar.gz` | MySQL client packages v9.7.4 for RHEL 9.x |
| `percona_9.7.4.tar` | Percona v9.7.4 image |
| `check_replication.sh` | Latest replication check script (HA only) |

## <span id="client-packages"></span>To upgrade the MySQL client packages {#to-upgrade-the-mysql-client-packages}

Do these steps on both Percona nodes:

1.  Copy `mysql9_rpm.tar.gz` to the node.
2.  Extract the archive, and go to the extracted directory:
    
    ```bash
    tar -xzf mysql9_rpm.tar.gz
    cd <extracted_directory>
    ```
    
3.  As the root user, or with `sudo`, upgrade the packages:
    
    ```bash
    rpm -Uvh *.rpm
    ```
    
4.  Check the installed versions:
    
    ```bash
    rpm -qa | grep percona
    ```
    
    The list must include these three packages:
    
    ```text
    percona-server-client-plugins-9.7.4-4.1.el9.x86_64
    percona-server-shared-9.7.4-4.1.el9.x86_64
    percona-server-client-9.7.4-4.1.el9.x86_64
    ```
    

## <span id="nomad-file-974"></span>To update the Nomad file {#to-update-the-nomad-file}

Do these steps on the primary node:

1.  Copy `percona_9.7.4.tar` to the node.
2.  In `<a1home>/nomadFile`, open `percona.nomad`, and change the version in the `image` line:
    
    ```text
    Current: image = "<HOST_ENTRY>:8091/percona:9.7.1"
    Updated: image = "<HOST_ENTRY>:8091/percona:9.7.4"
    ```
    
    **HA only:** Change the `image` line of both nodes.

3.  Save the file. The change takes effect when you start Percona with this file.

## <span id="back-up"></span>To back up the databases {#to-back-up-the-databases}

Do these steps before you stop Percona.

1.  Back up each database to its own file. Every command asks for the password. Do not type the password in the command, because it would show in the shell history and in the process list.
    
    `appsone`:
    
    ```bash
    mysqldump -h <percona_ip> -u <username> -p -P 3307 \
      --ssl-mode=disabled --set-gtid-purged=OFF \
      --routines --events --triggers \
      appsone > <appsone_backupfile>.sql
    ```
    
    `appsonekeycloak`:
    
    ```bash
    mysqldump -h <percona_ip> -u <username> -p -P 3307 \
      --ssl-mode=disabled --set-gtid-purged=OFF \
      --routines --events --triggers \
      appsonekeycloak > <appsonekeycloak_backupfile>.sql
    ```
    
    `appsone_mle`:
    
    ```bash
    mysqldump -h <percona_ip> -u <username> -p -P 3307 \
      --ssl-mode=disabled --set-gtid-purged=OFF \
      --routines --events --triggers \
      appsone_mle > <appsone_mle_backupfile>.sql
    ```
    
2.  Make sure that every command finished without errors, and that no file is empty. The last line of a complete file starts with `-- Dump completed`.

The option `--set-gtid-purged=OFF` keeps global transaction identifiers (GTIDs) out of the backup. This prevents GTID conflicts and replication issues when you restore it. If your Percona accepts only TLS connections, leave out `--ssl-mode=disabled`.

To back up the `grafana` database as well, run the same command with `grafana` as the database name.

## <span id="load-deploy-974"></span>To load and deploy the updated image {#to-load-and-deploy-the-updated-image}

Do these steps on the primary node. The commands in steps 1 to 3 are for Podman. If the node uses Docker, type `docker` instead of `podman`.

1.  Go to the directory that contains `percona_9.7.4.tar`, and load the image archive:
    
    ```bash
    podman load -i percona_9.7.4.tar
    ```
    
    The output shows the name of the loaded image.

2.  Tag the image with the registry and image name:
    
    ```bash
    podman tag <loaded_image> <HOST_ENTRY>:8091/percona:9.7.4
    ```
    
    For `<loaded_image>`, use the name from step 1. For `<HOST_ENTRY>`, use the host name from the `image` line in `percona.nomad`.

3.  Push the tagged image to the image registry:
    
    ```bash
    podman push <HOST_ENTRY>:8091/percona:9.7.4
    ```
    
4.  Go to `<a1home>/nomadFile`, and stop Percona:
    
    ```bash
    nomad stop percona
    ```
    
5.  Start Percona with the updated Nomad file:
    
    ```bash
    nomad run percona.nomad
    ```
    
6.  Make sure that Percona is running and healthy:
    
    ```bash
    nomad status percona
    ```
    
    **HA only:** Check that the allocations of both nodes are running.

## <span id="verify-974"></span>To verify the upgrade {#to-verify-the-upgrade}

1.  Sign in to Percona, and check the version:
    
    ```sql
    SELECT VERSION();
    ```
    
    The result must be `9.7.4-4`. **HA only:** Check both nodes.

2.  **HA only:** Copy the new `check_replication.sh` to `<a1home>` to replace the earlier script, and run it in the same way as the earlier script.
3.  **HA only:** On both nodes, check the replication:
    
    ```sql
    SHOW REPLICA STATUS\G
    ```
    
    `Replica_IO_Running` and `Replica_SQL_Running` must be `Yes`, and `Seconds_Behind_Source` must be `0`.

## <span id="checklist-974"></span>Completion checklist {#completion-checklist}

The upgrade is complete when all these points are true:

-   The MySQL client packages have version 9.7.4-4.1.el9 on both nodes.
-   The backups of `appsone`, `appsonekeycloak` and `appsone_mle` are complete.
-   The Percona v9.7.4 image is loaded, tagged and pushed, and `percona.nomad` uses it for both nodes.
-   Percona is running and healthy, and `SELECT VERSION();` returns `9.7.4-4`.
-   **HA only:** The replication works on both nodes.
