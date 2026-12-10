---
title: "Installation of Component Agent"
description: "Install the Component Agent on AIX and Windows servers from the agent build."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.924Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "53e9afd1-ceab-4477-8c4c-ac62c91b5349"
---

This section provides information on how to install Component-Agent on the AIX server and Windows.

## Steps for Installation of AIX Server {#steps-for-installation-of-aix-server}

**1.** Copy the given **ComponentAgent\_1.2.2.tar.gz** build on the server, where the component agent needs to be installed.

**2.** Untar the build using the following commands:

i) For AIX/Solaris

a. Decompress the ComponentAgent\_1.2.2.tar.gz file by the below command:

```
gunzip ComponentAgent_1.2.2.tar.gz
tar -xvf ComponentAgent_1.2.2.tar
```

**Expected Output:**

```
ComponentAgent_1.2.2.tar
```

b. Extract the contents of the ComponentAgent\_1.2.2.tar file by the below command:

```
tar -xvf ComponentAgent_1.2.2.tar
```

ii) For RHEL/CentOS: 

```
tar -xvzf ComponentAgent_1.2.2.tar.gz
```

Copy

**3.** To generate an SSL Key, execute the below command.

```
echo -n | openssl s_client -connect '<SERVICEIP>:<SERVICEPORT>' | sed -ne '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' > /tmp/<servicename>.crt
keytool -import -trustcacerts -keystore <JAVA_HOME>/jre/lib/security/cacerts -storepass changeit -noprompt -alias <servicename> -file /tmp/<servicename>.crt
cp<JAVA_HOME>/jre/lib/security/cacerts <INSTALLERPATH>/ComponentAgent/config/keyfiles/
```

**4.** Navigate to the Component Agent folder.

a. Execute **install.sh** for installing Component Agent.

**For example:**

```
./install.sh
```

and click **enter**; the script will ask for the **JAVA\_HOME** path, and then click enter.

or

```
./install.sh <JAVA_HOME path>
```

and click **Enter**.

b. The **install.sh** script internally invokes the **prerequisite-install.sh** script, which validates the prerequisites.

c. The **pre-requisite-install.sh** script logs the validation results in a log file.

d. Log file is available in the below directory:

```
<agents>/<physical-agent-id>/selfheal/<log-file>
```

## Steps for Installation on Windows {#steps-for-installation-on-windows}

**1.** Copy **ComponentAgent\_5.8.12.zip** file to the local machine from the source. Unzip the file.

**2.** Navigate to **ComponentAgent\_5.8.12** folder.

**3.** Create a folder to install the component agent.

**4.** Double-click **ComponentAgent.exe**.

**5.** Component Agent – The InstallShield Wizard dialogue box appears.

![Component Agent - Preparing to Install](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p19_ca_preparing.png)

**6.** Select **Next**.

![Component Agent - Welcome](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p19_ca_welcome.png)

**7.** Select **Change....** to change the default installation path to a user-defined path.

**8.** Select **Next**.

![Component Agent - Destination Folder](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p20_ca_destination.png)

**9.** Ready to Install the Program dialogue box appears.

**10.** Select **Install**.

![Component Agent - Ready to Install](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p20_ca_ready.png)

**11\.** The Installing Component Agent dialogue box appears.

You can see the progress of the installation.

![Component Agent - Installing](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p21_ca_installing.png)

**12.** **InstallShield Wizard Completed** dialogue box appears.

**13.** Select **Finish** to exit the wizard.

![Component Agent - Wizard Completed](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p21_ca_completed.png)

**14.** You can see the folder structure as follows:

![Component Agent - Folder Structure](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ca_p21_ca_folder.png)
