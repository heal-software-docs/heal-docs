---
title: "Prerequisites"
reading_time: 10
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T11:56:26.577Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ec5b0fb1-5c33-4a2c-9ca1-79b138225d1e"
---

<div class="admonition info"><p class="admonition-title">Note: Upgrading to HEAL v2.4.2 requires HEAL v2.3.4 as the mandatory prerequisite version. If you are upgrading from an earlier version, upgrade to HEAL v2.3.4 first, then follow the steps below to upgrade to HEAL v2.4.2.</p></div>

This section provides the list of prerequisites that are required for the installation of HEAL 2.4.2 Upgrader.

Before you begin, ensure that these requirements are met.

***For information:*** *Rolling upgrades are not supported in this release. The upgrade must be performed during a scheduled downtime.*

## <span id="3-1-supported-operating-system"></span>Supported Operating System {#supported-operating-system}

The HEAL V2.4.2 upgrader supports installation on the following Operating Systems (OS):

-   Red Hat Enterprise Linux (RHEL) Server release 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.4, 8.5, 8.6, 8.7, 8.10, 9.2 and 9.5.
-   CentOS 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.4, 8.5, 8.6, and 8.7

**Note: HEAL supports multiple operating systems, but all nodes within the deployment must use the same operating system.**

**For Example**: If HEAL is installed on 8 servers, all 8 servers must run on the same operating system.

## <span id="3-2-additional-hardware-requirements"></span>Additional Hardware Requirements {#additional-hardware-requirements}

## Data Aggregator {#data-aggregator}

The following requirement is for 1 million spans/sec.

| Module | Assigned CPU (MHz) | Assigned Memory (GB) | Instances |
| --- | --- | --- | --- |
| OS JIM | 8000 | 16 | 3 |
| DAG | 6000 | 10 | 2 |
| OTel | 2000 | 8 | 2 |
| OTel LB | 3000 | 10 | 2 |
| DAG RMQ | 2000 | 2 | 2 |
| DAG COLLATOR | 3000 | 6 | 1 |

### Data Aggregator ports {#data-aggregator-ports}

Open these ports for the Data Aggregator and the components that run with it:

| Component | Port | Purpose |
| --- | --- | --- |
| RabbitMQ (Data Aggregator) | 15673 | HTTPS port (desktop opening port) \* |
| HAProxy | 9798 | Stats port |
| HAProxy | 4319 | Model port |
| Data Aggregator and Data Aggregator (Collated) | 11119 | JMX port \* |
| OTel Collector | 8888 | Health details |
| OTel Collector | 4320 | OTLP port |
| OTel Collector LB | 8889 | Health details |
| OTel Collector LB | 4321 | OTLP port |
| RabbitMQ Stream | 5553 | Stream port \* |

\* These ports apply when the component runs on its own server. If it shares a server with another instance, use the next available port instead.

## NginX {#nginx}

| Module | Assigned CPU (MHz) | Assigned Memory (GB) |
| --- | --- | --- |
| NginX | 1 core | 2 |

## <span id="3-3-software-requirements"></span>Software Requirements {#software-requirements}

Ensure the below software requirements are met:

Set up passwordless connectivity between servers.

To run the HEAL software, passwordless connectivity between servers is required. Follow the steps below to establish passwordless connectivity:

1\. Check if the **id\_rsa.pub** file exists on the server from where the user needs to make a passwordless connection. If the file exists, go to 'step 2'. If not, generate a public key by executing the following command:

```text
ssh-keygen -t rsa
```

**Press Enter for all questions during the execution of this command.**

2\. Copy the public key to the remote machine by executing the following command:

```text
ssh-copy-id -i ~/.ssh/id_rsa.pub $ip
```

Replace *$ip* with the IP address of the remote server for which the user is making a passwordless connection.

This command will prompt the password of the remote server. After the copy is complete, passwordless connectivity will be established.

Disable SELinux

To disable SELinux, follow the steps below:

1.  Navigate to the */etc/selinux* path on the server.
2.  Open the config file using a text editor.
3.  Find the line that sets the value of SELINUX and update it to "disabled". The line should look like the following:
    
    ```text
    SELINUX=disabled
    ```
    
4.  Save and close the file.

Copying the build to HEAL Primary Node with WinSCP

## <span id="3-4-supported-internet-browsers"></span>Supported Internet Browsers {#supported-internet-browsers}

HEAL is compatible with the following internet browsers, which have been certified by QA:

| Browser | Version |
| --- | --- |
| Google Chrome | 155.0.8059.40 |
| Microsoft Edge Chromium Browser | 155.0.4283.45 |

**Note: Internet Explorer is not supported for use with the HEAL software. To ensure the best possible user experience, we recommend using one of the supported internet browsers listed above.**

### <span id="3-4-1-cookie-settings-for-heal"></span>Cookie settings for HEAL {#cookie-settings-for-heal}

**IMPORTANT:** If third-party cookies are blocked in web browser, follow the steps below to enable cookie settings specifically for HEAL.

Before accessing HEAL UIs through internet browsers, ensure the following HEAL sites are always allowed to use cookies, using your preferred browser:

1.  HEAL UI URL
2.  CC UI URL

**Note**:

-   It is preferable to access the HEAL UI and Control Center via HAProxy. If utilizing HAProxy, input the HAProxy URL.
-   For direct access, provide the HEAL UI URL and CC URL individually.

Follow the steps below to add the HEAL sites that can always use cookies for the specified browsers.

**Google Chrome:**

1\. Open Google Chrome and navigate to the top right corner of the window. Click on the three vertical dots (Menu) and then select **Settings**.

2\. Scroll down and click **Privacy and Security,** then choose **Cookies and other site data**.

3\. **Under Customized behaviors**, click **Add** next to 'Sites that can always use cookies.'

4\. Enter the HEAL UI URL and CC UI URL in the **Site** field and click **Add** for each URL.

**Microsoft Edge Chromium Browser:**

1\. Open Microsoft Edge and click on the three horizontal dots (Menu) located in the top right corner of the window. Choose **Settings**.

2\. In the left pane, click **Cookies and site permissions**.

3\. Under **Cookies and data stored**, click **Manage and delete cookies and site data**.

4\. Under **Allow**, click **Add** next to 'Sites that can always use cookies.'

5\. Enter the HEAL UI URL and CC UI URL in the **Site** field and click **Add** for each URL.

After completing these steps for your preferred browser, you should be able to access the HEAL user interfaces without any cookie-related issues. If you encounter any problems or need further assistance, please contact our support team.

## <span id="3-5-heal-firewall-port-requirements"></span>HEAL Firewall Port Requirements {#heal-firewall-port-requirements}

To ensure proper communication between different components of the HEAL software, certain firewall ports need to be open.

For a detailed list of required ports and their respective purposes, refer to the "**HEAL Firewall Port Requirements.pdf**" document, which can be found in the HEAL documentation package or obtained from the HEAL support team.

## <span id="3-6-setup-prerequisites"></span>Setup Prerequisites {#setup-prerequisites}

Follow the below step on both standalone and HA environment:

1\. **Take OS Snapshot**: It is recommended to create an OS snapshot before proceeding with the upgrade.

Mandatory to take critical indices backup.

**Refer to: *OpenSearch*** document.

**2.Run the roll-up table change, then back up Percona.** This dump is your recovery point if the upgrade fails. The newer Percona in v2.4.2 cannot import a dump of the old schema, so a dump taken before the change would be useless when you need it. Log in to Percona with the mysql client and check for duplicate values first (a unique key cannot be created over duplicates):

USE appsone;

```
ALTER TABLE roll_up_details DROP INDEX fk_roll_up_details_aggregation_value_mins, ADD UNIQUE KEY uk_aggregation_value_mins (aggregation_value_mins);
```

Then back up the four databases (replace the placeholders with your values):

```
mysqldump -h  -u  -p'' -P 3307 --ssl-mode=disabled --routines --events --triggers appsone > appsone.sql

mysqldump -h  -u  -p'' -P 3307 --ssl-mode=disabled --routines --events --triggers appsonekeycloak > appsonekeycloak.sql

mysqldump -h  -u  -p'' -P 3307 --ssl-mode=disabled --routines --events --triggers appsone_mle > appsone_mle.sql

mysqldump -h  -u  -p'' -P 3307 --ssl-mode=disabled --routines --events --triggers grafana > grafana.sql
```

Check that each dump file is complete and readable.

3 . **Backup the Signature Tables:** Execute the following commands to back up the \`**ssh\_producer**\` and \`**shell\_producer**\` tables:

ssh\_producer

```text
mysqldump --no-create-info -h <perconaIP> -P <port> -u <username> -p'<passwd>' --lock-tables=false appsone ssh_producer > ssh_producer_old.sql
```

shell\_producer

```text
mysqldump --no-create-info -h <perconaIP> -P <port> -u <username> -p'<passwd>' --lock-tables=false appsone shell_producer > shell_producer_old.sql
```

Replace \`&lt;**perconaIP**&gt;\`, \`&lt;**port**&gt;\`, \`&lt;**username**&gt;\`, and \`&lt;**passwd**&gt;\` with the appropriate values.

**4\. OpenSearch File Back-up**: The upgrade process creates a backup from the **OpenSearch-artifact**. Any configuration files missing from the artifact but present in the OS DB may not be backed up post the upgrade.

Hence, follow the below steps:

A. Verify that all configuration files stored in the OS DB are also available in the **OpenSearch-artifact** folder.

B. Add any missing files into the artifact package before initiating the upgrade.

C. Validate the **OpenSearch-artifact** folder to ensure all required configuration files are included.

5\. **Note that the OTel configuration files are regenerated.** v2.4.2 ships updated OTel configuration, so the upgrade replaces the existing files after backing them up. No action now; if you customized them, re-apply your values afterwards

6\. **Allocate resources and open ports for the Data Aggregator.** Only if it is deployed with this upgrade. The Data Aggregator is a new module and needs its own CPU, memory and open ports, listed in the Data Aggregator Guide. Raise firewall and change requests before the window.

**7\. Add the OpenSearch snapshot mount point.** Only if path.repo is set in opensearch.yml. Add the following line to the volumes section of every OpenSearch Nomad file. Replace &lt;directory path&gt; with the host folder that contains opensearchsnapshot; the part after the colon is the path inside the OpenSearch container and must not be changed. Without this entry the snapshot folder is not reachable after the upgrade.

```
"/opensearchsnapshot:/usr/share/opensearch/opensearchsnapshot"
```

8\. **Check haproxy.cfg.** HAProxy forwards incoming data to each Data Receiver and module by the port listed in this file; a wrong or missing port means that module receives no data. The upgrade may rewrite the file, so make sure every entry is correct beforehand and keep a copy to compare afterwards.

9\. **Check generalConf.py.** The upgrade reads DOCKER\_SERVICES to know which service runs on which node, so it must list every service as it is currently allocated, including any added after installation (for example extra Data Receivers). Back up the file first.

<div class="admonition info"><p class="admonition-title">Note</p><p style="margin-bottom:0px;margin-top:0px"><span style="font-size:inherit"><b>NOTE:</b></span><br><span style="font-size:inherit"><strong>Data Aggregator Deployment and Upgrade Procedure</strong></span></p><p style="margin-bottom:0px;margin-top:0px"><span style="font-size:inherit"><strong>1. Automatic Data Aggregator Deployment</strong></span></p><p>The Data Aggregator (DAG) instances are deployed based on the number of OpenTelemetry (OTel) collectors configured to run in the environment. Each OTel collector is associated with a corresponding Data Aggregator instance.</p><ul><li><strong>Two Otel instance environment:</strong> If the environment has two servers running OTel collectors, the corresponding Data Aggregator instances are deployed on those servers.</li><li><strong>Three Otel instance environment:</strong> If the environment has three servers running OTel collectors, the corresponding Data Aggregator instances are deployed on those servers.</li></ul><p>The number of Data Aggregator instances depends on the OTel collector configuration in the environment. For example, if six OTel collectors are configured across the servers, six corresponding Data Aggregator instances are deployed.</p><p style="margin-bottom:0px;margin-top:0px"><span style="font-size:inherit"><b>2. Handling Existing Data Aggregator Deployments During Upgrade</b></span><br><span style="font-size:inherit">If the Data Aggregator is already running, ensure that both OTel and the Data Aggregator services are running properly before proceeding with the upgrade.</span></p><p style="margin-bottom:0px;margin-top:0px"><span style="font-size:inherit">If both services are running, no changes will be made to the existing Data Aggregator deployment. The upgrade process will skip the Data Aggregator deployment step.</span></p><p style="margin-bottom:0px;margin-top:0px"><span style="font-size:inherit"><b>3. Prerequisites for Deploying Multiple Data Aggregator Instances</b></span><br></p><p data-pm-slice="1 1 []">If the client requires multiple Data Aggregator (DAG) instances on the same server or more than two DAG instances across the environment, complete the following prerequisites before initiating the upgrade.</p><ul class="pl-6 list-disc"><li><strong style="font-size:1.0625rem;letter-spacing:-0.01em"><span>Stop the OTel Service:</span></strong><span style="font-size:1.0625rem;letter-spacing:-0.01em"> Stop the OpenTelemetry (OTel) service before starting the upgrade.</span></li><li><strong style="font-size:1.0625rem;letter-spacing:-0.01em"><span>Identify the Target Servers:</span></strong><span style="font-size:1.0625rem;letter-spacing:-0.01em"> Obtain the IP addresses of all servers on which the Data Aggregator instances need to be deployed.</span></li><li><strong style="font-size:1.0625rem;letter-spacing:-0.01em"><span>Confirm the Deployment Requirements:</span></strong><span style="font-size:1.0625rem;letter-spacing:-0.01em"> Determine the total number of Data Aggregator instances required and identify the servers on which each instance must run. If multiple instances are required on the same server, specify the number of instances for that server.</span></li></ul></div>

**10. List your custom Nomad jobs.** Only if you run Nomad jobs that the installer did not generate. Create the file ${SER\_INSTALL\_PATH}/nomadFile/custom-services.txt and enter one Nomad job name per line, so that the upgrade knows about these jobs. Blank lines and lines that start with # are ignored.

**11.Pre upgrade Signal Cleanup** Do this immediately before you start the upgrade. The upgrade does not close open signals, and anything left open is carried into the new version as an open signal. Close them with the pre-upgrade signal cleanup. Navigate to the ***&lt;a1home&gt;/HEAL\_Upgrade\_2.4.2*** directory, open `upgrade.sh`, and uncomment line 1601 (remove the `#` in front of it). The line is:

```
deleteSignalRedisKeys
```

Then run this command to close all signals before the upgrade:

```
./upgrade.sh closesignals
```

**12\.** **Check that all signals are closed**, and close any that are still open by hand. Do this immediately before you start the upgrade: anything left open is carried into the new version as an open signal.

**13\.** **Check Percona replication (HA only).** Do this before you start the upgrade. Log in to MySQL on each Percona node and run `show replica status \G;`. Start the upgrade only when `Replica_IO_Running` and `Replica_SQL_Running` are `Yes`, `Seconds_Behind_Source` is `0`, and there are no replication errors (`Last_IO_Errno` and `Last_SQL_Errno` are `0`).

## <span id="3-7-custom-ssh-ports"></span>Custom SSH ports {#custom-ssh-ports}

Update the SSH Port details in **genconf.py** file:

1\. Navigate to the **a1home &gt; conf folder**.

2\. Open the **genconf.py** file.

3\. Ensure the required SSH port details are present as below:

***SSH\_PORT='22'***

a. If the port field is already present, then ensure to update as required.

b. If the port field is absent, then add the parameter with required SSH port.
