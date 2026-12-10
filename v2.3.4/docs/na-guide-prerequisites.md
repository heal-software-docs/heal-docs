---
title: "NetAgent Guide — Prerequisites"
description: "Choose the right NetAgent build and prepare the tarball before installation."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.868Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "0425ff42-a62e-460d-a33b-c1b35f7564e2"
---

## Prerequisites {#prerequisites}

Ensure the prerequisites below are met:

**1\. Use the builds below, respectively:**

**a. For Linux, use the following build:** NetAgent\_&lt;version&gt;\_Linux\_x86\_64.tar.gz

**For Example: NetAgent\_1.0.5.5\_Linux\_x86\_64.tar.gz**

**b. For HP-UX, use the following build:** NetAgent\_&lt;version&gt;\_HP-UX\_ia64.tar.gz

**For Example: NetAgent\_1.0.5.5\_HP-UX\_ia64.tar.gz**

**2\. Transfer the NetAgent build to the target server.**

**3\. Execute the following command to extract the tarball:**

```bash
tar -xvzf NetAgent_<version>_<OS>_<arch>.tar.gz
```

**For Example:**

-   **For Linux:**

```bash
tar -xvzf NetAgent_1.0.5.5_Linux_x86_64.tar.gz
```

-   **For HP-UX:**

```bash
tar -xvzf NetAgent_1.0.5.5_HP-UX_ia64.tar.gz
```

**4\. Ensure a folder is created as below,**

After extraction, a folder named NetAgent\_&lt;version&gt;\_&lt;OS&gt;\_&lt;arch&gt; will be created.

**For Example:**

-   **Linux:**

```text
NetAgent_1.0.5.5_Linux_x86_64
```

-   **HP-UX:**

```text
NetAgent_1.0.5.5_HP-UX_ia64
```

**5\. Verify Directory Contents:** The NetAgent directory contains the following subfolders and files:

-   **Directory:** NetAgent’s path

```text
version.txt
```

-   **Directory:** bin/, contains executable binaries as below:

```text
cmdsender
forensicreader
kpireader
netagent
```

-   **Directory:** config/, holds configuration files as below:

```text
basic.properties
conf.properties
logger.properties
```

-   **Directory:** scripts/, contains utility scripts:

```text
getalllistenports.sh
install.sh
prerequisite_validator.sh
```

-   **Directory:** selfheal/, includes files and scripts for self-healing operations.

```text
lib.sh
restart.sh,
restart.sh.sig
selfhealconfig
selfheal.sh
selfheal.sh.sig
start.sh,
start.sh.sig
status.sh,
status.sh.sig
stop.sh
stop.sh.sig
```

-   **Directory:** external\_command/,

```text
externalconfig
Post_Disk_Space_Check.sh
Post_Load_Average.sh
Post_Process_Count_Check.sh
Pre_Disk_Space_Check.sh
Pre_Load_Average_Check.sh
Pre_Process_Count_Check.sh
```

### Installation of NetAgent {#installation-of-netagent}

Follow the steps below to install the NetAgent:

**1\. Obtain root or sudo access to the server where NetAgent will be installed.**

**2\. Navigate to the scripts/ directory:**

```bash
cd NetAgent_<version>_<OS>_<arch>/scripts/
```

**3\. Execute the Prerequisite Validator Script to verify system compatibility:**

> **Note:** Execute the script with the root user.

```bash
./prerequisite_validator.sh
```

The prerequisite script checks the following:

-   User privileges for installation
-   Operating system compatibility
-   Available RAM
-   Available disk space
-   CPU core

**Expected Output:**

```text
[10-12-24 10:59:43]:[Info]:-[User has enough privileges to install netagent.]
[10-12-24 10:59:43]:[Info]:-[Operating System: Linux]
[10-12-24 10:59:43]:[Info]:-[RAM: 9836 MB]
[10-12-24 10:59:43]:[Info]:-[Available Disk Space in
/opt/heal/AgentInstaller/NetAgent_Validation/NetAgent_1.0.5.5_Linux_x86_64/: 7.3G]
[10-12-24 10:59:43]:[Info]:-[CPU Cores: 6]
```

**3\. Execute the install.sh script (with sudo/root user) by passing the HEAL username and group name as arguments:**

```bash
./install.sh <heal_user> <heal_group>
```

**For Example:**

```bash
./install.sh heal
```

Key operations performed by install.sh are as follows:

-   Sets the ownership of the NetAgent directory and its contents to the specified heal\_user and heal\_group.
-   Sets permissions to 755 for the binaries in the bin/ folder.
-   Changes ownership of the netagent binary to the root user and root group.
-   Sets the UID bit for the netagent binary.

**Expected Output:**

-   **With heal\_user/heal\_group arguments:**

```text
[10-12-24 10:50:08]:[Info]:-[Starting NetAgent installation]
[10-12-24 10:50:08]:[Info]:-[Platform recognized as Linux]
[10-12-24 10:50:08]:[Info]:-[Installing netagent...]
[10-12-24 10:50:08]:[Info]:-[NetAgent installation finished]
```

-   **Without heal\_user/heal\_group arguments:**

```text
[10-12-24 10:59:47]:[Info]:-[Starting NetAgent installation]
[10-12-24 10:59:47]:[Info]:-[Platform recognized as Linux]
[10-12-24 10:59:47]:[Info]:-[Installing netagent...]
[10-12-24 10:59:47]:[Warn]:-[Non-root user name not specified]
[10-12-24 10:59:47]:[Info]:-[Skipping the steps involved in changing user ownership of
netagent.]
[10-12-24 10:59:47]:[Info]:-[NetAgent installation finished]
```

**4\. Check the contents in the bin directory:**

**a. Execute the below command to know the current directory:**

```bash
pwd
```

**Expected Output:**

```text
/opt/HealAgents/Agent/NetAgent/NetAgent_1.0.5.5_Linux_x86_64/bin
```

**b. Execute the below command to know the contents in the bin directory:**

```bash
ll
```

**Expected Output:**

```text
total 37352
-rwxr-xr-x. 1 test_1  9245273 Dec  5 00:20 cmdsender
-rwxr-xr-x. 1 test_1  9246657 Dec  5 00:20 forensicreader
-rwxr-xr-x. 1 test_1  9239987 Dec  5 00:20 kpireader
-rwsr-xr-x. 1 root   10507828 Dec  5 00:20 netagent
```
