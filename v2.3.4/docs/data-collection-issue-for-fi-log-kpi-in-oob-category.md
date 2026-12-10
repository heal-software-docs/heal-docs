---
title: "Data Collection Issue for FI Log KPI in OOB Category"
description: "Data Collection Issue for FI Log KPI in OOB Category in Percona Issues."
reading_time: 4
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:04.808Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "5be96127-55a1-4fb2-85ef-235cc410c074"
---

### Data Collection Issue for FI Log KPI in OOB Category {#data-collection-issue-for-fi-log-kpi-in-oob-category}

Absence of data for the FI log KPI category in the UI. The issue was traced to the producer parameter not being updated in Percona.

**Solution:** Follow the below steps to rectify the issue:

1.  Initial Check: As part of the validation process, it is necessary to confirm that the logfile path provided was correct.
2.  Producer Parameter Update: If the logfile path was not specified, execute the following query to update the producer parameter in Percona:
    
    ```
    mysql> update producer_parameters set parameter_value
    ='/f10Profiles_NP/FENPHA/common/log/fsb/fsbhttp' where id=<rowid>;
    ```
    
3.  After the update of the producer parameter, data collection will commence successfully.

### Issue with IHS Data Collection {#issue-with-ihs-data-collection}

IHS data collection was not occurring due to an invalid protocol in the status URL.

**Solution:**

1.  Protocol Attribute Update: Update the protocol attribute in the comp\_instance\_attribute\_values table in Percona to include the correct protocol (http or https):
    
    ```
    update comp_instance_attribute_values set attribute_value='http'
    where comp_instance_id=<>;
    ```
    

### Password Encryption/Decryption for Percona DB {#password-encryption-decryption-for-percona-db}

When updating passwords in the Percona DB or creating SDMs, passwords should be in encrypted format.

**Encryption/Decryption Format:**

1.  Always use single quotes ('') for encrypting or decrypting passwords.
2.  Example commands for encryption and decryption using the encryption tool are as below:
    
    **Encryption:**
    
    ```
    java -cp bcprov-jdk15on-1.54.jar:. EncryptionTool 'F@55sure$123'
    ```
    
    **Decryption:**
    
    ```
    java -cp bcprov-jdk15on-1.54.jar:. EncryptionTool
    '<encrypted-password>=' decrypt
    ```
    

### Unable to Start Percona Slave {#unable-to-start-percona-slave}

Encountered an error while attempting to start the Percona slave:

```
mysql> start slave user='replicator' password='<password>'
default_auth='mysql_native_password';
ERROR 1200 (HY000): The server is not configured as a slave; fix in
the config file or with CHANGE MASTER TO.
```

**Solution:**

To resolve this issue, set the value of the following Consul key to 1:

```
service/percona/replication/status
```

After making this adjustment, restart the Percona service and initiate the slave using the appropriate command.

### Installing MySQL for Remote DB Restoration {#installing-mysql-for-remote-db-restoration}

Activity: Example-SP2 DB Restoration

**Procedure:**

1.  Verify Existing MySQL Versions or RPMs: Before installing, confirm if any MySQL versions or RPMs are already installed:
    
    ```
    rpm -qa | grep MySQL | percona
    ```
    
2.  Install MySQL RPMs: Use the following command to install the MySQL RPMs:
    
    ```
    rpm -ivh percona-server-server-8.0.23-14.1.el7.x86_64.rpm
    ```
    
    The MySQL version being installed is from the file mysql\_8.0.23\_rpm\_rhel7x.tar.gz.
    

> **Note:** Ensure to validate the existing MySQL installations before proceeding with the installation. Adjust the command as needed based on the actual MySQL RPM file used.

### Percona Nodes Sync Issue Resolution {#percona-nodes-sync-issue-resolution}

Percona Node 2 is not in sync with Node 1, leading to errors while checking the slave status.

Server Analysis: The issue is attributed to incorrect configurations in the my.cnf files on both Percona servers.

```
[healuser@dc-apm-db1 PERCONA]$ cat my.cnf | grep -i event_scheduler = 0
[healuser@dc-apm-db1 PERCONA]$ ssh 192.0.2.55
Activate the web console with: systemctl enable --now cockpit.socket
Register this system with Red Hat Insights: insights-client --
register
Create an account or view all your systems at
https://red.ht/insights-dashboard
Last login: Mon Sep 25 17:52:35 2023 from 192.0.2.23
[healuser@dc-apm-db2 ~]$ cd /heal/Example/Appsone_Service/conf/PERCONA
[healuser@dc-apm-db2 PERCONA]$ cat my.cnf | grep -i event_scheduler = 1
```

This misconfiguration appears to have existed prior to the upgrade, as evident from the backup of my.cnf files created during the upgrade installation.

**Solution:**

1.  Execute Query on Node 2 MySQL: Execute the following query on Node 2's MySQL server.
    
    ```
    stop slave;
    ```
    
2.  Stop Percona Service: Stop the Percona service on both nodes.
3.  Update event\_scheduler in my.cnf Files:
    1.  Update event\_scheduler to 1 in the my.cnf file on Node 1 server (192.0.2.11) located in below directory.
        
        ```
        /heal/<user folder>/Appsone_Service/conf/PERCONA
        ```
        
    2.  Update event\_scheduler to 0 in the my.cnf file on Node 2 server (192.0.2.31) located in below directory.
        
        ```
        /heal/<user folder>/Appsone_Service/conf/PERCONA
        ```
        
4.  Start Percona Service: Start the Percona service using the Nomad command.
5.  Start Replication in Percona Node 2 MySQL: Execute the following queries to start replication in Percona Node 2's MySQL.
    
    ```
    RESET SLAVE;
    SET GLOBAL sql_slave_skip_counter = 1;
    START SLAVE;
    ```
    
    If errors persist, perform a Percona dump from the master and import it into the slave. Subsequently, start replication, and verify its functionality.
    

### Log Rotation Policy for Percona at Logrotate {#log-rotation-policy-for-percona-at-logrotate}

The log rotation policy is not functioning correctly for Percona (MySQL logs).

**Solution:**

**Follow the below steps to resolve the issue:**

1.  Verify the Percona Logrotate File:
    1.  Navigate to the below directory,
        
        ```
        /etc/logrotate.d/
        ```
        
        and check if the percona.logrotate file exists.
        
    2.  If the file is not present, create it using the following steps:
2.  Create the Logrotate Configuration File:
    
    ```
    cd /etc/logrotate.d/
    touch percona.logrotate
    vim percona.logrotate
    ```
    
3.  Add the Log Rotation Configuration:
    
    Open the percona.logrotate file in a text editor and add the following content:
    
    ```
    <percona_audit_logpath>/audit.log
    <percona_log_path>/*.log
    {
    daily
    missingok
    rotate 7
    compress
    delaycompress
    copytruncate
    notifempty
    create 600 root
    maxsize 200M
    dateformat -%Y%m%d
    dateext
    }
    ```
    
    1.  Replace &lt;percona\_audit\_logpath&gt; with the actual audit log path for Percona.
    
    -   Replace &lt;percona\_log\_path&gt; with the path to mysql.log and mysql\_error.log .
4.  Check Log Rotation: Execute the following command to verify the log rotation configuration:
    
    ```
    logrotate -f -v /etc/logrotate.d/percona.logrotate
    ```
