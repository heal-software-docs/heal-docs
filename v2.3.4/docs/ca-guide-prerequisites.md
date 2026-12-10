---
title: "Component Agent Guide — Prerequisites"
description: "Java, disk, RAM, and CPU requirements before installing the Component Agent."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.315Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "50b6a549-258b-47d6-bab6-0ee275af7e5d"
---

This section provides the list of prerequisites for Component-Agent installation.

-   Metadata must be created successfully.
-   Install Java 1.8 (64-bit) or above.
-   A minimum of **1 GB** disk should be available for writing agent logs.
-   A minimum of **512 MB** RAM should be available.
-   The minimum CPU cores should be 2.
-   The user should have to execute permission for the **/tmp** folder to copy **ALPN** libraries.
-   Install the **md5sum** package on the target server.
-   Ping status KPI of Host:

\- Enable the **ICMP** protocol on the box where the component agent is running for ping to work.

\- The client should not restrict the ping command; it needs to be available.

-   Install JDK11 or above on the target server where RabbitMQ is running. Install CA on the same target server for CA to collect RabbitMQ KPIs.
-   HAProxy mode is as follows:

\- If HAProxy is in standalone mode in the HEAL server, HAProxy IP should be accessible from the target server.

\- If HAProxy is in HA mode, the HAProxy virtual IP should be accessible from the target server.

-   If you are using DNS for HAProxy, it is important to ensure that the DNS name is resolved to the IP address of the HAProxy server by executing the below command from the Windows target server.

```
C:\Users\Netadmin>tracert healmonitoring.<xyz>.com
```

> **For Information:**  
> Refer **Prerequisites-5.X.X\_Target Components.pdf** for target server prerequisites.

### Windows Requirements {#windows-requirements}

-   **Supported Windows version:** Windows 2008 and 2012 R2 64-bit.
-   Java 1.8 or above is installed on the target server. HEAL is installed on the HEAL server to use auto-discovery mode as ONLINE/DUAL. (Not mandatory in case the auto-discovery mode is OFFLINE).
-   You need administrator rights for the servers where HEAL Agent will be installed as well as for changing firewall settings (necessary only if your internal routing policy may prevent HEAL software from reaching the Internet).
-   You need permissions and credentials for restarting all your application services.
-   The host on which HEAL Agent is installed must have at least 1 GB of RAM and 1 GB of disk space.

> **Note:**  
> Enable Telnet on target server.

### Installing Zulu JRE {#installing-zulu-jre}

Follow the below steps to install Zulu JRE:

**1.** Copy the **ZuluJre.exe** file to the local machine from the source.

**2.** Create a folder to install Zulu JRE.

**3.** Double click the exe.

**4.** **Zulu JRE - InstallShield Wizard** dialogue box appears.

![Zulu JRE - Preparing to Install](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p13_zulu_preparing.png)

**5.** Select **Next**.

![Zulu JRE - Welcome](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p13_zulu_welcome.png)

**6.** Select **Change…** to change the default installation path to a user-defined path.

**7.** Select **Next**.

![Zulu JRE - Destination Folder](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p13_zulu_destination.png)

**8.** Provide the installation path where Supervisor must be installed with **"\\"** at the end of the path and select **OK**.

![Zulu JRE - Change Destination](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p13_zulu_change.png)

**9.** You can see the provided installation path as in the following snapshot.

**10.** Select **Next**.

![Zulu JRE - Destination Path](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p14_zulu_destpath.png)

**11.** **Ready to Install the Program:** a dialogue box appears.

**12.** Select **Install**.

![Zulu JRE - Ready to Install](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p14_zulu_ready.png)

**13.** **Installing Zulu JRE** dialogue box appears.

You can see the progress of the installation.

![Zulu JRE - Installing](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p14_zulu_installing.png)

**14.** **InstallShield Wizard Completed** dialogue box appears.

**15.** Select **Finish** to exit the wizard.

**16.** You can see the folder structure as follows:

![Zulu JRE - Folder Structure](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p14_zulu_folder.png)

**17.** Metadata must be created successfully.

**18.** Ping status KPI of Host:

**19.** Enable the ICMP protocol on the box where the component agent is running for ping to work.

**20\.** The client should not restrict the ping command; it needs to be available.

### OpenSSL for TLS Monitoring {#openssl-for-tls-monitoring}

Install a supported OpenSSL package on each target host where Component Agent TLS monitoring is required. Obtain packages only through the operating system's approved package source or your organization's approved software channel.

On Linux, verify the executable and version without changing the host:

```bash
command -v openssl
openssl version
```

On Windows, install the release-approved OpenSSL build, ensure it is available to the agent service identity, and verify it from an approved command prompt with `where openssl` and `openssl version`.

### Windows Agent Folder {#windows-agent-folder}

Create the required agent folder structure:

```
<path to agents>/ComponentAgent/physicalAgentIdentifier
```

Refer to **Error! Reference source not found.** to know on **physicalAgentIdentifier**.
