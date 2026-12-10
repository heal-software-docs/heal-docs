---
title: "Install Agent"
description: "How to run the Install command to deploy a specific agent version on a target box."
reading_time: 5
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T02:44:55.501Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "92e68d39-9a6a-4bea-b3bf-efdda3590afb"
---

## Install Agent {#install-agent}

Install an agent with the required version on a target box using the install command below:

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:Install CommandType:MaintenanceCmds CommandTimeout:<time_out>
SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"OS=<os>;OSVER=<ver>;
BIT=<bit>;MD5SUM=<checksum>;version=<ver>;ARCH=<arch>;config_file1=
<filename>;config_file1_opt1=<<attribute>=<value>>;
config_file1_opt2=<<attribute>=<value>>" Args:"JAVA_HOME=<jdk/jre path>"
```

> **Note:** Stop the agent using Control Center UI before executing the command.  
> If the agent type is 'Supervisor ' for the 'Install' command, it is a self-upgrade of Supervisor with the version you mention.

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:c8a66bb6-704b-4331-8b4e-d6d8aba6bca9
AgentId:e570de02-c585-4917-bbb7-5c97b35e-54-physical-146 UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1
Command:Install AgentType:LogForwarder Metadata:"version=5.8.13-bin;MD5SUM=1d4effc92c7a544625c0315e6e825b1a"
Args:"JAVA_HOME=/usr"
```

**Expected Output:**

```
2020-09-11 14:08:18.241 [main] INFO c.a.a.common.util.ConfProperties:44 - successfully loaded conf.properties file
2020-09-11 14:08:18.249 [main] INFO c.a.a.common.util.ConfProperties:44 - successfully loaded conf.properties file
2020-09-11 14:08:18.324 [main] INFO com.appnomic.healutil.QueueHandler:113 - Command request queue haproxy.example:5672/tls:enabled, name: command-messages
2020-09-11 14:08:19.039 [main] WARN c.r.c.TrustEverythingTrustManager:33 - SECURITY ALERT: this trust manager trusts every certificate, effectively disabling peer verification. This
is convenient for local development but offers no protection against man-in-the-middle attacks. Please see https://www.rabbitmq.com/ssl.html to learn more about peer certificate verification.
2020-09-11 14:08:19.604 [main] INFO com.appnomic.healutil.QueueHandler:150 - Command response queue haproxy.example:5672/tls:enabled, name: agent-maintenance-response-messages
2020-09-11 14:08:19.656 [main] INFO com.appnomic.healutil.CommandHandler:12 - Sending Command: Install SupervisorId: c8a66bb6-704b-4331-8b4e-d6d8aba6bca9 AgentType: LogForwarder
AgentId: e570de02-c585-4917-bbb7-5c97b35e-54-physical-146 CommandJobId: 0c15cf14-d26b-4ded-bd0a-ff3ff40cf2ae to Queue: command-messages queue
2020-09-11 14:08:19.782 [main] INFO com.appnomic.healutil.CommandHandler:14 - Command is sent to queue, response wait time 300s
2020-09-11 14:08:51.843 [main] INFO com.appnomic.healutil.CommandHandler:60 - Response Command: Install SupervisorId: c8a66bb6-704b-4331-8b4e-d6d8aba6bca9 AgentType: LogForwarder
AgentId: e570de02-c585-4917-bbb7-5c97b35e-54-physical-146 CommandJobId: 0c15cf14-d26b-4ded-bd0a-ff3ff40cf2ae ExitCode: 0[Success] CommandStartTime: 1599813788557 CommandCompleteTime:
1599813788625 received for Command: Install SupervisorId: c8a66bb6-704b-4331-8b4e-d6d8aba6bca9 AgentType: LogForwarder AgentId: e570de02-c585-4917-bbb7-5c97b35e-54-physical-146 CommandJobId: 0c15cf14-d26b-4ded-bd0a-ff3ff40cf2ae
2020-09-11 14:08:51.854 [main] INFO com.appnomic.healutil.CommandHandler:129 - Command: Install of Agent: LogForwarder with AgentId: e570de02-c585-4917-bbb7-5c97b35e-54-physical-146 on target with SupervisorId: c8a66bb6-704b-4331-8b4e-d6d8aba6bca9 Status: Success Info: Installation of LogForwarder 5.8.13-bin 0c15cf14-d26b-4ded-bd0a-ff3ff40cf2ae Successful
```

Start the agent using the Control Center UI post-command execution.

### Installation of LogScanAgent {#installation-of-logscanagent}

Install, uninstall, and upgrade LogScanAgent on the Windows platform by executing the below command:

```
agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentId:<Agent_ID> UserDetailsId:<user_ID>
Command:Install AgentType:LogScanAgent Metadata:"OS=<os>;version=<ver>;
MD5SUM=<checksum>" Args:"LogType=Both"
```

You can provide one of the following in Args:

-   "LogType=Both", "LogType=AppLog", "LogType=WinLog"
-   'Both' – This installs the A1Filebeat and A1WinLogbeat services.
-   'AppLog' - This installs only the A1Filebeat service.
-   'WinLog' – This installs only the A1WinLogbeat service.

A1Filebeat and A1WinLogbeat are the two services of LogScanAgent for Windows.

## Self-HEAL Configuration {#self-heal-configuration}

Self-HEAL Configuration offers a streamlined and efficient method for remotely updating and managing self-healing parameters across various agents. This helps to effortlessly apply configuration changes and adjust thresholds for the agents.

This approach minimizes the need for direct access to target servers.

### Prerequisites {#prerequisites}

1\. Ensure the supervisor version is the latest.

-   **v2.1.2.13** for Unix systems
-   **v3.0.1** for Windows systems.

2\. Agents must be installed with a correct directory structure with soft links.

-   **CA**

```
[root@host01 ComponentAgent]# ll
total 4
lrwxrwxrwx. 1 healadmin 89 Feb 16 18:13
203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical -> /opt/heal/AgentInstaller/Agent/ComponentAgent/ComponentAgent-1.3.0-1/ComponentAgent_1.3.0
drwxr-xr-x. 3 healadmin 34 Mar           7 15:33 ComponentAgent-1.3.0-1
-rw-r--r--. 1 healadmin 286 Mar          6 12:47 test.sh
[root@host01 ComponentAgent]#
[root@host01 ComponentAgent]# pwd
/opt/heal/AgentInstaller/Agent/ComponentAgent
```

-   **LFA**

```
[root@host01 LogForwarder]# pwd
/opt/heal/AgentInstaller/Agent/LogForwarder
[root@host01 LogForwarder]#
[root@host01 LogForwarder]# ll
total 0
lrwxrwxrwx. 1 healadmin 85 Feb 13 16:34
203.0.113.7_lfa_18300785ced6b3392b5ecea45f4fffaa_Physical -> /opt/heal/AgentInstaller/Agent/LogForwarder/LogForwarder-5.8.28-1/LogForwarder-5.8.28
drwxr-xr-x. 3 healadmin 33 Feb 13 16:34 LogForwarder-5.8.28-1
```

### Procedure {#procedure}

Use AMT (Agent Maintenance Tool) for updating the agents' self-heal configurations on target servers.

Execute the following commands via AMT:

1\. Update configurations:

```
sh agent-maintenance-tool.sh SupervisorId:<supervisor-identifier> AgentId:<physical-agent-identifier> UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 AgentType:Supervisor
CommandType:ForensicCmds Command:scripts/ConfigureSelfheal Args:"agent_path=<agents-base-path>;component_name=<agent-type>;HOST_MEM_THRESHOLD=<value>;HOST_CPU_THRESHOLD=<value>"
Metadata:OutputQueue=agent-maintenance-response-messages
```

> **Note:** The component\_name attribute must have values from following:
> 
> -   CA (Component Agent)
> -   LFA (LogForwarder Agent)
> -   LSA (LogScan Agent)

**For example:**

1\. When the supervisor running on a Unix server,

-   **CA**

```
sh agent-maintenance-tool.sh
SupervisorId:203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
AgentId:203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 AgentType:Supervisor CommandType:ForensicCmds
Command:scripts/ConfigureSelfheal
Args:"agent_path=/opt/heal/AgentInstaller/Agent;component_name=CA;HOST_MEM_THRESHOLD=70;HOST_CPU_THRESHOLD=80;PROC_MEM_THRESHOLD=70;PROC_CPU_THRESHOLD=80;Load_Average_Threshold=95;Disk_Space_Threshold=/opt,90;Process_Count_Threshold=300;Process_Pattern=all"
Metadata:OutputQueue=agent-maintenance-response-messages
```

-   **LFA**

```
sh agent-maintenance-tool.sh
SupervisorId:203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
AgentId:203.0.113.7_lf_18300785ced6b3392b5ecea45f123456_Physical UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 AgentType:Supervisor CommandType:ForensicCmds
Command:scripts/ConfigureSelfheal
Args:"agent_path=/opt/heal/AgentInstaller/Agent;component_name=LFA;HOST_MEM_THRESHOLD=70;HOST_CPU_THRESHOLD=80;PROC_MEM_THRESHOLD=70;PROC_CPU_THRESHOLD=80;Load_Average_Threshold=95;Disk_Space_Threshold=/opt,90;Process_Count_Threshold=300;Process_Pattern=all"
Metadata:OutputQueue=agent-maintenance-response-messages
```

-   **LSA**

```
sh agent-maintenance-tool.sh
SupervisorId:203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
AgentId:203.0.113.7_lsa_18300785ced6b3392b5eceaabcdeffaa_Physical
UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 AgentType:Supervisor
CommandType:ForensicCmds Command:scripts/ConfigureSelfheal
Args:"agent_path=/opt/heal/AgentInstaller/Agent;component_name=LSA;HOST_MEM_THRESHOLD=70;HOST_CPU_THRESHOLD=80;PROC_MEM_THRESHOLD=70;PROC_CPU_THRESHOLD=80;Load_Average_Threshold=95;Disk_Space_Threshold=/opt,90;Process_Count_Threshold=300;Process_Pattern=all"
Metadata:OutputQueue=agent-maintenance-response-messages
```

**Expected Output:**

-   **CA**

```
JAVA_HOME is not set. Trying to use java from PATH
Set JAVA_HOME to use any specific JRE/JDK.
2024-03-07 15:46:25.471 [main] INFO c.a.a.common.util.ConfProperties:44 - successfully loaded conf.properties file
2024-03-07 15:46:25.475 [main] INFO c.a.a.common.util.ConfProperties:44 - successfully loaded conf.properties file
2024-03-07 15:46:25.482 [main] INFO com.appnomic.healutil.CommandRequest:299 - arg ====> SupervisorId:203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
2024-03-07 15:46:25.489 [main] INFO com.appnomic.healutil.CommandRequest:299 - arg ====> AgentId:203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical
2024-03-07 15:46:25.490 [main] INFO          com.appnomic.healutil.CommandRequest:299 - arg ====> UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1
2024-03-07 15:46:25.490 [main] INFO com.appnomic.healutil.CommandRequest:299          - arg ====> AgentType:Supervisor
2024-03-07 15:46:25.491 [main] INFO com.appnomic.healutil.CommandRequest:299          - arg ====> CommandType:ForensicCmds
2024-03-07 15:46:25.491 [main] INFO          com.appnomic.healutil.CommandRequest:299 - arg ====> Command:scripts/ConfigureSelfheal
2024-03-07 15:46:25.491 [main] INFO com.appnomic.healutil.CommandRequest:299 - arg ====> Args:agent_path=/opt/heal/AgentInstaller/Agent;component_name=CA;HOST_MEM_THRESHOLD=70;HOST
_CPU_THRESHOLD=80;PROC_MEM_THRESHOLD=70;PROC_CPU_THRESHOLD=80;Load_Average_Threshold=95;Disk_Space_Threshold=/opt,90;Process_Count_Threshold=300;Process_Pattern=all
2024-03-07 15:46:25.492 [main] INFO com.appnomic.healutil.CommandRequest:299 - arg ====> Metadata:OutputQueue=agent-maintenance-response-messages
2024-03-07 15:46:25.522 [main] INFO com.appnomic.healutil.QueueHandler:109 - Command request queue 192.0.2.75:5671/tls:enabled, name: command-messages
2024-03-07 15:46:25.679 [main] WARN c.r.c.TrustEverythingTrustManager:33 - SECURITY ALERT:this trust manager trusts every certificate, effectively disabling peer verification. This
is convenient for local development but offers no protection against man-in-the-middle attacks. Please see https://www.rabbitmq.com/ssl.html to learn more about peer certificate verification.
2024-03-07 15:46:26.341 [main] INFO com.appnomic.healutil.QueueHandler:146 - Command response queue 192.0.2.75:5671/tls:enabled, name: agent-maintenance-response-messages
2024-03-07 15:46:26.440 [main] INFO com.appnomic.healutil.CommandHandler:121 - Sending
Command: scripts/ConfigureSelfheal SupervisorId:
203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa AgentType: Supervisor AgentId:
203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical CommandJobId: 2c1c4d34-851e-4278-98b8-5a83598a3f7e to Queue: command-messages queue
2024-03-07 15:46:26.677 [main] INFO com.appnomic.healutil.CommandHandler:123 - Command is sent to queue, response wait time 300s
2024-03-07 15:46:28.089 [main] INFO com.appnomic.healutil.CommandHandler:171 - Response Command: scripts/ConfigureSelfheal SupervisorId:
203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa AgentType: Supervisor AgentId: 203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical CommandJobId: 2c1c4d34-851e-
4278-98b8-5a83598a3f7e ExitCode: 0[Success] CommandStartTime: 1709806587429
CommandCompleteTime: 1709806588204 received for Command: scripts/ConfigureSelfheal
SupervisorId: 203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa AgentType: Supervisor
AgentId: 203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical CommandJobId:2c1c4d34-851e-4278-98b8-5a83598a3f7e
2024-03-07 15:46:28.094 [main] INFO com.appnomic.healutil.CommandHandler:252 - Command:
scripts/ConfigureSelfheal SupervisorId: 203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
AgentType: Supervisor AgentId: 203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical
CommandJobId: 2c1c4d34-851e-4278-98b8-5a83598a3f7e succeeded with [2024-03-07 15:46:28]
[INFO ] Updated values in /opt/heal/AgentInstaller/Agent/ComponentAgent/ComponentAgent-
1.3.0-1/ComponentAgent_1.3.0/selfheal/selfhealconfig from /opt/heal/AgentInstaller/Agent/Supervisor/supervisor/.selfhealconfigure
[2024-03-07 15:46:28] [INFO ] Updated values in /opt/heal/AgentInstaller/Agent/ComponentAgent/ComponentAgent-1.3.0-
1/ComponentAgent_1.3.0/selfheal/external_command/externalconfig from /opt/heal/AgentInstaller/Agent/Supervisor/supervisor/.selfhealconfigure
```

2\. When the supervisor is running on a Windows server.

**For example:**

-   **CA**

```
sh agent-maintenance-tool.sh
SupervisorId:203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa
AgentId:203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 AgentType:Supervisor CommandType:ForensicCmds
Command:scripts/ConfigureSelfheal
Args:"agent_path=/opt/heal/AgentInstaller/Agent;component_name=CA;hostMemLimit=70;hostCpuLimit=80;procMemLimit=70;procCpuLimit=80" Metadata:OutputQueue=agent-maintenance-response-messages
```

**Expected Output: Supervisor Logs**

-   **ShellCommandRunner.log:**

```
 ../Supervisor/supervisor/logs/ShellCommandRunner.log <==
[15:46:27:429470] [info] [002056] Primary Signature check Success for file
/opt/heal/AgentInstaller/Agent/Supervisor/supervisor//scripts/ConfigureSelfheal.sh
[15:46:27:429569] [info] [002056] Starting <CommandJobId: 2c1c4d34-851e-4278-98b8-5a83598a3f7e>
[15:46:28:204335] [info] [002056] Exited <CommandJobId: 2c1c4d34-851e-4278-98b8-5a83598a3f7e> <Exit status: 0>
```

-   **ResultSender.log:**

```
../Supervisor/supervisor/logs/ResultSender.log <==
[15:46:28:228304] [trace] [002064] outputJson:
{"supervisorIdentifier":"203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa","agentIdentifier":"203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical","agentType":"Supervisor",
"triggerSource":"AgentMaintenanceTool","commandJobID":"2c1c4d34-851e-4278-98b8-5a83598a3f7e","commandType":"ForensicCmds","command":"scripts/ConfigureSelfheal","cmdOut":"
H4sIAAAAAAAA/82PywrCMBRE937F/YE06cMH3YkgdKOguCqlhPa2BvIiSYufryhUFMGV4O7MWcwwZcKSjLCUsCXE8zxb5MmqgrLYbfdQwcm2PGALI5cDehAaqLGBHvgo6LpHHQrtA5cS3SPSjVHW6Bt9iiSO0oiR+E3Xd009yu6MXE7QGN2JHjpn1LfZ42DRjcIbR/0To9emweGs/L+7eAnoNJd1Y5Tiup3EL/5fAYzAJinvAQAA","stdErr":"","exitCode":0,"commandStartTime":1709806587429,"commandEndTime":1709806588204,"metaData":
{"Disk_Space_Threshold":"/opt,90","HOST_CPU_THRESHOLD":"80","HOST_MEM_THRESHOLD":"70","Load_Average_Threshold":"95","OutputQueue":"agent-maintenance-response-messages","PROC_CPU_THRESHOLD":"80","PROC_MEM_THRESHOLD":"70","Process_Count_Threshold":"300","Process_Pattern":"all","agent_path":"/opt/heal/AgentInstaller/Agent","component_name":"CA"}}
[15:46:28:242246] [info] [002064] Result sent for command 2c1c4d34-851e-4278-98b8-5a83598a3f7e
[15:46:28:242259] [trace] [002064] Response: {"MESSAGE":"Command response successfully processed.","STATUS_CODE":200}
```

-   **Supervisor.log:**

```
../Supervisor/supervisor/logs/Supervisor.log <==
[15:46:27:424513] [info] [002065] Command received for Supervisor, commandJobId: 2c1c4d34-851e-4278-98b8-5a83598a3f7e
[15:46:28:227698] [info] [002064] Sending result for command 2c1c4d34-851e-4278-98b8-5a83598a3f7eHttpsClient.log
```

-   **Logs from the HttpsClient:**

```
[15:46:27:424177] [info] [002065] CommandChannel: Request sent. GET https://haproxy-node1.example:9998/command
[15:46:28:228268] [info] [002064] DataChannel00: Request sent. POST https://haproxy-node1.example:9998/result
```

-   **TaskReceiver.log:**

```
../Supervisor/supervisor/logs/TaskReceiver.log <==
[15:46:27:424233] [trace] [002065]
{"supervisorIdentifier":"203.0.113.7_sup_18300785ced6b3392b5ecea45f4fffaa","agentIdentifier":"203.0.113.7_ca_18300785ced6b3392b5ecea45f4fffaa_Physical","commandJobID":"2c1c4d34
-851e-4278-98b8-5a83598a3f7e","commandType":"ForensicCmds","commandOutputType":"Blob","commandExecType":"Execute","triggerSource":"AgentMaintenanceTool","userDetailsId":"7640123a-fbde-4fe5-9812-581cd1e3a9c1","retryNumber":3,"triggerTime":1709806586661,"supervisorCtrlTTL":300000,"commandTimeout":300000,"violationTime":1709806586661,"metaData":
{"Process_Count_Threshold":"300","OutputQueue":"agent-maintenance-response-messages","HOST_MEM_THRESHOLD":"70","PROC_MEM_THRESHOLD":"70","component_name":"CA","Load_A
verage_Threshold":"95","Disk_Space_Threshold":"/opt,90","PROC_CPU_THRESHOLD":"80","agent_path":"/opt/heal/AgentInstaller/Agent","HOST_CPU_THRESHOLD":"80","Process_Pattern":"all"},"command":"scripts/ConfigureSelfheal","agentType":"Supervisor","arguments":{"Process_Count_Threshold":"300","HOST_MEM_THRESHOLD":"70","PROC_MEM_THRESHOLD":"70","component_name":"CA","Load_Average_Threshold":"95","Disk_Space_Threshold":"/opt,90","PROC_CPU_THRESHOLD":"80","agent_path":"/opt/heal/AgentInstaller/Agent","HOST_CPU_THRESHOLD":"80","Process_Pattern":"all"},"envArgs":{}}
```
