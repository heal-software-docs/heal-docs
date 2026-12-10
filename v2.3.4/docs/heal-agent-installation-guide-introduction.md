---
title: "Introduction"
description: "Introduction in HEAL Agent Installation Guide."
reading_time: 3
updated: "Jul 14, 2026"
updated_iso: "2026-07-14T14:12:14.775Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "41a18b0a-a1ce-4139-890e-c45c58e0cdd9"
---

## Introduction {#introduction}

HEAL Agent is responsible for collecting all monitoring data within your monitored environment. A single HEAL Agent per host is required to collect all relevant monitoring data.

A single instance of HEAL Agent can monitor all entities, including web servers, application servers, database servers, and more. HEAL Agent gives all the operational and business performance metrics, from the front-end to the back-end and everything in between—cloud instances, hosts, network health, processes, and services.

The new HEAL Agent Installer makes it easier to install and configure multiple HEAL modules simultaneously, reducing the redundancy of manual installations. It also provides an efficient and streamlined way to deploy the HEAL modules below on target servers.

-   Discovery Module
-   Supervisor Module
-   Forensic Module
-   Component Module
-   Log Forwarder Module
-   JIM Module
-   Monitor-JVM (Linux)

Using the installer packages, you can save time and effort during the HEAL implementation on target side modules.

### Available Installer Packages {#available-installer-packages}

-   **HealAgent-&lt;OS&gt;.tar.gz** – AIX, Linux, and Solaris environment
-   **HealAgent\_v1.0.13** - Windows environment

### Supported Operating System {#supported-operating-system}

HEAL Agent is compatible with the following platforms:

-   AIX (V7.1 &amp; V7.2)
-   Linux/RHEL/CentOS (V7, V8 &amp; V9)
-   Solaris (V10 &amp; V11)
-   Windows (2003, 2008, 2012, 2016, 2019, and all OOB versions)

## Prerequisites {#prerequisites}

This section provides the list of prerequisites that are required for the installation of HEAL Agents.

Before you begin, ensure that these requirements are met:

### AIX, Linux, and Solaris Requirements {#aix-linux-and-solaris-requirements}

**1\. Java Requirements:**

Java v1.8 or higher is required on the target server.

If the existing Java version is below v1.8, the JRE bundled with the HealAgent package will be utilized.

To check the Java version, execute the below command:

```bash
java -version
```

**Expected Output:**

```bash
openjdk version "1.8.0_332"
OpenJDK Runtime Environment (Zulu 8.62.0.19-CA-linux64) (build 1.8.0_332-b09)
OpenJDK 64-Bit Server VM (Zulu 8.62.0.19-CA-linux64) (build 25.332-b09, mixed mode)
```

**2\. HEAL Installation Mode:**

a. HEAL should be installed with the discovery agent mode set to ONLINE/DUAL (this is not required when the Discovery mode is set to OFFLINE).

b. While executing the ./CreateAgentPackage.sh script, input parameter values are requested and then enter as ONLINE/DUAL.

**3\. Network Configuration:**

Necessary network ports must be open, and the HEAL server must be accessible from the target server for data collection.

This requirement does not apply if the Auto-discovery mode is set to OFFLINE, although it is still needed for data collection.

   a. **Installation Privileges:** Installation must be performed with root/sudo privileges.

   b. **System Directories:** By default the /etc/init.d directory will be available.

   c. **System Requirements:** The host for the HEAL Agent installation must have at least 1 GB of RAM and 2 GB of available disk space.

> **For Information:**
> 
> Below are some key commands that need to be available on the target server for deploying the HEAL Agent in AIX, Linux, and Solaris environment:  
> groupadd, useradd, usermod, hostname, netstat, ifconfig, ping, openssl, keytool, md5sum, uniq, sort, wget, nslookup, cut, dirname, basename, date, ps, cp, which, whereis, exit, id, uname, df, free, command, grep, tar, mkdir, mv, Java, cd, rm, find, chown, sed, awk, chmod, tr, chkconfig.

### Windows Requirements {#windows-requirements}

**1\. Java Installation:**

Java 1.8 or higher version must be installed on the target server.

Execute the below command in cmd prompt:

```bash
java -version
```

**Expected Output:**

```bash
java version "1.7.0_80"
Java(TM) SE Runtime Environment (build 1.7.0_80-b15)
Java HotSpot(TM) 64-Bit Server VM (build 24.80-b11, mixed mode)
```

To check from GUI or Windows Start Menu, follow the below steps:

   a. Launch the **Windows Start** menu.

   b. Click on **Programs**.

   c. Find the **Java** program listing.

   d. Click **About Java** to see the **Java version**.

![About Java dialog showing Java Standard Edition version](https://docs.healsoftware.ai/v2.3.4/assets/media/id_agnt_p7_img1.jpeg)

**2\. HEAL Installation and Discovery Mode:** HEAL should be installed on the HEAL server with the Auto discovery mode set to ONLINE/DUAL. This is not required when the Auto-discovery mode is OFFLINE.

**3\. Administrative Privileges:** Administrator rights are necessary for the servers for the installation of the HEAL Agent and modifying firewall settings.

**4\. Service Restart Permissions:** Permissions and credentials are required to restart all application services where the HEAL Agent is operational.

**5\. System Requirements:** The host for the HEAL Agent installation must have at least 1 GB of RAM and 2 GB of available disk space.
