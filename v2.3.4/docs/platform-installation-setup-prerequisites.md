---
title: "Pre-Upgrade Backups"
description: "Take OS snapshots, index backups, and database dumps before upgrading."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.385Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2d6f1e3a-a0da-49eb-a992-332ccc010d57"
---

### Both Standalone and HA {#both-standalone-and-ha}

Follow the below step on both standalone and HA environment:

1.  Take OS Snapshot: It is recommended to create an OS snapshot before proceeding with the upgrade. Mandatory to take critical indices backup. Refer to: OpenSearch document.
2.  Backup Databases: Please take Percona SQL backups of the following databases, appsone

**appsone**

```bash
mysqldump -h <server_ip> -u <username> -p'<password>' -P 3307 --ssl-mode=disabled --routines --events --triggers appsone > appsone.sql
```

**appsonekeycloak**

```bash
mysqldump -h <server_ip> -u <username> -p'<password>' -P 3307 --ssl-mode=disabled --routines --events --triggers appsonekeycloak > appsonekeycloak.sql
```

**appsone\_mle**

```bash
mysqldump -h <server_ip> -u <username> -p'<password>' -P 3307 --ssl-mode=disabled --routines --
events --triggers appsone_mle > appsone_mle.sql
```

**grafana**

```bash
mysqldump -h <server_ip> -u <username> -p'<password>' -P 3307 --ssl-mode=disabled --routines --
events --triggers grafana > grafana.sql
```

These SQL backups are necessary to facilitate the rollback feature if required.

**Note:** If the AD Integrated user exists, follow the steps in the section: Migration of AD Integrated Users.

### Backup Script Signatures {#backup-script-signatures}

1.  Backup the Signature Tables: Execute the following commands to back up the `ssh_producer` and `shell_producer` tables:

**ssh\_producer**

```bash
mysqldump --no-create-info -h <perconaIP> -P <port> -u <username> -p'<passwd>' --lock-
tables=false appsone ssh_producer > ssh_producer_old.sql
```

**shell\_producer**

```bash
mysqldump --no-create-info -h <perconaIP> -P <port> -u <username> -p'<passwd>' --lock-
tables=false appsone shell_producer > shell_producer_old.sql
```

Replace `<perconaIP>`, `<port>`, `<username>`, and `<passwd>` with the appropriate values.

### OpenSearch Files Backup {#opensearch-files-backup}

The upgrade process creates a backup from the OpenSearch-artifact. Any configuration files missing from the artifact but present in the OS DB may not be backed up post the upgrade.

Hence, follow the below steps:

1.  Verify that all configuration files stored in the OS DB are also available in the OpenSearch-artifact folder.
    
2.  Add any missing files into the artifact package before initiating the upgrade.
    
3.  Validate the OpenSearch-artifact folder to ensure all required configuration files are included.
