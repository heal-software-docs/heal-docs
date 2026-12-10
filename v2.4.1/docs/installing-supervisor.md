---
title: "Installing Supervisor"
description: "Installing Supervisor in Supervisor Installation and Configuration Guide."
reading_time: 4
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:02.795Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "650a1c94-b1d8-4539-acf6-e3b0a19612d5"
---

## Installing Supervisor {#installing-supervisor}

Follow the steps below to install the Supervisor.

**1.** Navigate to the directory below:

```bash
/<Agent home directory>/Supervisor/
```

**2.** Follow the process below for installing the Supervisor.

The installation can be done in two modes.

-   Users with root access 
-   Users with non-root access

**a.** In **root user installation** mode,

Execute the below command to install Supervisor**.**

```bash
./install.sh <non_root_username> <non_root_groupname>
```

**For example:**

```bash
./install.sh appsone staff
```

**b.** In non-root user mode, only the installation will be done, and the Supervisor will not be started upon system reboot. Execute the below command.

```bash
./install.sh
```

**3.** Navigate to the directory below:

```bash
/<Agent home directory>/Supervisor/supervisor/
```

**4.** Start the Supervisor using the following command.

```bash
./supervisor.sh start
```

**5.** To stop the Supervisor, execute the following command.

```bash
./supervisor.sh stop
```

**6.** To check whether the Supervisor is running or not, execute the following command:

```bash
./supervisor.sh status
```

## Remote Collection of Forensics {#remote-collection-of-forensics}

The access permission to install the Supervisor in the DB servers can be restricted. It may also happen The access permission to install the Supervisor in the customer environment is restricted to some application servers.

If the Supervisor cannot be present on the target server, the Supervisor Controller present on the HEAL server triggers the forensic and heal actions and collects the output for the same. Forensic and healing actions are triggered for any event raised in HEAL.

Supervisor Controller fires only shell scripts. This is recommended only when clients restrict the Supervisor from being available on the target server.

This feature is supported on the following OS:

Solaris 10 &amp; 11, AIX 7.1 &amp; 7.2, RHEL 6.x, 7.x, 8.x and 9.x and HP-UX 11.ui.

The supervisor controller present on the HEAL server connects to the target server using SSH, executes the required forensics script, and updates the information in HEAL.

### Prerequisites {#prerequisites}

Ensure the following prerequisites are met:

**1.** Provide the username and password while creating the host instances. Provide or update the username and password for the instances via Control Center. The Supervisor Controller requires these details to collect the forensic data remotely from the target server.

**2.** The supervisor controller drops the action if SSH connectivity is not available or the username &amp; password are incorrect or empty.

**3.** Do not create a Supervisor ID for the target server.

**4.** For an existing setup, if you require remote forensics collection using the Supervisor Controller, delete the respective Supervisor entry from the **supervisor\_details** table. Make the host address an invalid IP address.

Internally, there is a master entry for Supervisor with a mode of REMOTE for remote forensic collection.

## Supervisor Auto Restart Post Server Reboot {#supervisor-auto-restart-post-server-reboot}

Follow the steps below post-installation to auto-restart the Supervisor post-server reboot.

### For RHEL {#for-rhel}

**1.** Switch to the root user on the target box where the Supervisor is installed.

**2.** Navigate to the folder below.

```bash
/etc/init.d
```

**3.** Execute the below commands to create a file named Supervisor.

```bash
touch <file name>
```

or

```bash
vi <file name>
```

or

```bash
vim <file name>
```

**For example:**

```bash
touch supervisor
```

or

```bash
vi supervisor
```

or

```bash
vim supervisor
```

**4.** Add the following content to the file.

```bash
#!/bin/sh
#chkconfig: - 99 10
. /etc/rc.d/init.d/functions
chmod +x /home/heal/Agents/Supervisor/supervisor.sh
su <HEAL user> -c "sh /home/user/Agents/Supervisor/supervisor.sh start"
```

**5.** Execute the following commands.

```bash
chkconfig --add supervisor
chkconfig --level 2345 supervisor on (Configure these levels as per your requirement)
```

### For AIX {#for-aix}

**1.** Navigate to the folder below:

```bash
/etc/inittab
```

**2.** Add the below line in:

```bash
supervisor:2:once:su - <HEAL user> "-c /<agent home directory>/Supervisor/supervisor.sh start" > /dev/null 2>&1
```

### For Solaris {#for-solaris}

**1.** Navigate to the folder below.

```bash
/etc/init.d
```

**2.** Execute the commands below to create a file named Supervisor.

```bash
touch <module name>
```

or

```bash
vi <module name>
```

**For example:**

```bash
touch supervisor
```

or

```bash
vi supervisor
```

**3.** Add the following content to the file.

```bash
#!/bin/sh
chmod +x /<agent home directory>/Supervisor/supervisor.sh
su <HEAL user> -c "sh /<agent home directory>/Supervisor/supervisor.sh $1"
```

**4.** Change the file permissions:

```bash
chmod 0744 /etc/init.d/supervisor
chown root:sys /etc/init.d/supervisor
```

**5.** Check system run level with “who -r.”

**6.** Assuming the runlevel is 3, create hard links in rc3.d as shown below. Create in respective RC directory as per the runlevel obtained in step 5)

```bash
ln supervisor /etc/rc3.d/S99supervisor
ln supervisor /etc/rc3.d/K99supervisor
```

### For HP-UX {#for-hp-ux}

**1.** Navigate to the directory below (change the directory in the script as per env):

```bash
/sbin/init.d/
```

**2.** Execute the commands below to create a file named Supervisor.

```bash
touch supervisor
```

**3.** Create the below script in the supervisor:

```bash
#!/usr/bin/sh
export PATH=$PATH:/usr/local/bin:/usr/local/sbin:/usr/bin:/usr/sbin:/usr/ccs/bin
args=$1
if [[ "$args" == "start" ]]
then
cd /<agent home directory>/Supervisor/Supervisor_HPUX_ia64_64-bit_2.1.0.12 ;
/usr/local/bin/su <HEAL user> -c "/usr/bin/sh supervisor.sh start"
else
cd /<agent home directory>/Supervisor/Supervisor_HPUX_ia64_64-bit_2.1.0.12 ;
/usr/local/bin/su <HEAL user> c "/usr/bin/sh supervisor.sh stop"
fi
```

**4.** Change the permission of the **supervisor.sh** file:

```bash
chmod +x supervisor.sh
```

**5.** Navigate to the folder below:

```bash
/sbin/init.d/
```

**6.** Give **555** permission for the supervisor file*.*

```bash
#chmod 555 /sbin/init.d/supervisor
```

**7.** Create the symlink as below.

```bash
ln -s /sbin/init.d/supervisor /sbin/rc3.d/S999supervisor
ln -s /sbin/init.d/swpervisor /sbin/rc3.d/K999supervisor
```
