---
title: "Post-Upgrade Steps — High Availability (to v2.3.4)"
description: "Post-upgrade steps for an HA deployment."
reading_time: 5
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:48:53.577Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5a6e8a05-597a-41c1-a711-958f34a279c1"
---

> **Note:** These steps follow an upgrade to HEAL v2.3.4; after an upgrade from HEAL v2.3.4 to v2.4.1, follow [Upgrading to HEAL v2.4.1](upgrading-to-heal-v2-4-1-guide/index.md) instead.

## High Availability (HA) {#high-availability-ha}

### Upgrade from HEAL v2.3.2 to HEAL v2.3.4 {#upgrade-from-heal-v2-3-2-to-heal-v2-3-4}

**Ensure the below consul key value is Yes.**

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**Enable Master-Master replication by executing below command:**

```bash
./startServices.sh PERCONA
```

**Ensure the replication is functioning by below steps:**

a. Login to mysql, by executing the command below:

```bash
mysql -h <Percona IP> -u <username> -p'<Percona password>' -P <Percona Port> --ssl-
mode=disabled
```

For example:

```bash
mysql -h 192.0.2.10 -u dbadmin -p'<password>' -P 3303 --ssl-mode=disabled
```

b. Execute below to display replica status: show replica status\\G;

Slave\_IO\_Running: Yes, indicates that the I/O thread for the slave is running. This thread is responsible for reading events from the master's binary log and storing them in the slave's relay log. Slave\_SQL\_Running: Yes, means that the SQL thread for the slave is running. This thread is responsible for reading events from the slave's relay log and executing them. Seconds\_Behind\_Master: 0 shows that the slave is fully synced with the master. If this value is greater than 0, it means the slave is lagging the master by that many seconds. If the Slave\_IO\_Running or Slave\_SQL\_Running values are No, it means that replication is not currently functioning as it should.

If a percona replication error is displayed, then refer to the HEAL Installation Issues document.

For example: Last\_IO\_Error: Got fatal error 1236 from source when reading data from binary log: 'binlog truncated in the middle of event; consider out of disk space; the first event '' at 4, the last event read from '/var/lib/mysql/mysql-bin.000085' at 126, the last byte read from '/var/lib/mysql/mysql-bin.000085' at 126.'s

**Once percona is functioning, restart the services:**

Option 1: Restart all services.

a. Ensure a maintenance window (downtime).

b. Navigate to a1home and stop all HEAL services using the below script:

```bash
./stopServices.sh -f ALL
```

c. Navigate to the RabbitMQ data directory on each RabbitMQ server

```bash
cd /a1home/Appsone_Service/data/rabbitmq
```

d. Delete the mnesia directory to clear cluster state, refer to Deploy the safe\_delete.sh Script.

e. Start all services using the below script:

```bash
./startServices.sh ALL
```

Option 2: Restart only few modules (RabbitMQ, OpenSearch, and Redis).

a. Ensure a maintenance window (downtime).

b. Stop the RabbitMQ, OpenSearch, and Redis modules using the below script:

```bash
nomad stop <HEAL Module>
```

For example:

```bash
nomad stop rabbitMQ
```

c. Navigate to the RabbitMQ data directory on each RabbitMQ server

```bash
cd /a1home/Appsone_Service/data/rabbitmq
```

d. Delete the mnesia directory to clear cluster state, refer to Deploy the safe\_delete.sh Script.

e. Start all the 4 modules (RabbitMQ, OpenSearch, and Redis) using the below script:

```bash
./startServices.sh default
```

5.  Refresh microservices: Restart individual HEAL microservices as needed to update the latest images/configuration:

a. Stop the microservice:

```bash
nomad stop <HEAL Module>
```

b. Start microservice:

```bash
nomad start <HEAL Module>
```

6.  Cron expressions will be added through upgrade installer and by default it will be commented on all the nodes.

a. To enable HA switchover script, uncomment the cron by following below steps:

i. Access the cron file by following command: crontab -e

ii. Default execution command:

```bash
#*/5 * * * * cd /opt/Installer/Heal/Appsone_Service/utilities; bash performSwitchOver.sh >
/dev/null 2>&1
```

iii. Uncomment execution command: \*/5 \* \* \* \* cd /opt/Installer/Heal/Appsone\_Service/utilities; bash performSwitchOver.sh &gt; /dev/null 2&gt;&amp;1

**Note:** Default cron will be set for every 5min. If any custom time is required, update the specific cron expression respectively. b. If Data receiver module is not added as a part of HA switchover.sh file due to its custom data receivers running at end user environment. To enable it, follow the below steps: i. Run below command to cron expression: crontab -e

Expected output:

```bash
*/5 * * * * cd /opt/Installer/Heal/Appsone_Service/utilities; bash performSwitchOver.sh >
/dev/null 2>&1
```

ii. Navigate to the above path obtained in cron expression:

```bash
cd /opt/Installer/Heal/Appsone_Service/utilities
```

iii. Open the below file, by executing the following command:

```bash
vi switchover.sh
```

iv. Add the respective PRIMARY &amp; SECONDARY data receiver nomad files names under their section.

For example:

PRIMARY:

primaryNomadFileList=( trinodb-primary.nomad ui2x-primary.nomad 203.0.113.14\_UISERVICE\_PRIMARY\_1.nomad 192.0.2.15\_DATA\_RECEIVER\_PRIMARY\_1.nomad 192.0.2.15\_DATA\_RECEIVER\_PRIMARY\_2.nomad) SECONDARY:

secondaryNomadFileList=( trinodb-secondary.nomad ui2x-secondary.nomad 203.0.113.14\_UISERVICE\_SECONDARY\_1.nomad 192.0.2.15\_DATA\_RECEIVER\_SECONDARY\_1.nomad 192.0.2.15\_DATA\_RECEIVER\_SECONDARY\_2.nomad)

**Note:** Ensure the PRIMARY and SECONDARY names are present in respective sections in same order.

v. Ensure the updated switchover.sh file is updated on all the servers.

**Note:** For any modules not used in the HA setup, remove the corresponding Nomad entries from both the primary and secondary job lists in switchover.sh on the primary server. After updating the file, copy it to all other servers to ensure synchronization.

### Upgrade from HEAL v2.3.3 to v2.3.4 {#upgrade-from-heal-v2-3-3-to-v2-3-4}

Use the following steps to upgrade HEAL from v2.3.3 to v2.3.4:

**Ensure the below consul key value is Yes.**

```bash
service/opensearch/zoning/enabled
```

For example:

```bash
service/opensearch/zoning/enabled yes
```

**Restart the services.**

Option 1: Restart all services.

a. Ensure a maintenance window (downtime).

b. Navigate to a1home and follow below steps:

i. Navigate to a1home and stop all HEAL services using the below script:

```bash
./stopServices.sh -f ALL
```

ii. Start all services using the below script:

```bash
./startServices.sh ALL
```

Option 2: Restart only few modules (RabbitMQ, Percona, OpenSearch, and Redis).

a. Ensure a maintenance window (downtime).

b. Stop the RabbitMQ, Percona, OpenSearch, and Redis modules using the below script:

```bash
nomad stop <HEAL Module>
```

For example:

```bash
nomad stop Percona
```

c. Start all the 4 modules (RabbitMQ, Percona, OpenSearch, and Redis) using the below script:

```bash
./startServices.sh default
```

3.  Refresh microservices: Restart individual HEAL microservices as needed to update the latest images/configuration:

a. Stop the microservice:

```bash
nomad stop <HEAL Module>
```

b. Start microservice:

```bash
nomad start <HEAL Module>
```
