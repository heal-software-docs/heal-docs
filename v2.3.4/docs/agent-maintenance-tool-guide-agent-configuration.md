---
title: "Agent Configuration"
description: "How to remotely fetch and update agent configuration files on the target box using the AMT."
reading_time: 5
updated: "Jul 31, 2026"
updated_iso: "2026-07-31T06:50:55.338Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "71737b29-0622-4948-bb23-c0fcee46615d"
---

## Agent Configuration {#agent-configuration}

Agent configuration using the AMT enables remotely modifying and updating settings on agents. This tool streamlines the process of configuring agents for optimal performance and compliance.

### Fetching Agent Configuration {#fetching-agent-configuration}

You can retrieve the configurations for an agent from the target box. The agent configuration file is retrieved and placed at the location provided in the conf.properties file. In one command execution, you can fetch more than one configuration file. File(s) are placed in the **agentname\_agentid\_configfilename** format.

Using the below command, you can fetch config files that an agent supports.

```
agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:GetConfig CommandType:MaintenanceCmds
CommandTimeout:<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"config_file1=<filename1>;config_file2=<filename2>"
```

After execution of the above command, restart the agent via the Control Center UI.

### Updating Agent Configuration {#updating-agent-configuration}

To update configurations for an agent on the target box, modify the required configuration parameter(s) in the config file. Specify the path to the updated config file in the command.

Multiple config files can be updated for an agent in one command execution. These updated files will replace the earlier ones in the agent's directory on the target server.

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:Config CommandType:MaintenanceCmds
CommandTimeout:<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"config_file1_path=<file1 path>; config_file1=<filename>;
config_file1_compression=gzip;config_file2_path=<file2 path>;config_file2=<filename> ;config_file2_compression=gzip"
```

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:562dcfdc-9a45-4c2f-94d3-86e444d7d9be
AgentType:ComponentAgent AgentId:e570de02-c585-4917-bbb7-5c97b35e-2_sp
UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 Command:Config
CommandType:MaintenanceCmds CommandTimeout:3000 SupervisorCtrlTTL:3000
Metadata:"config_file1_path=/opt/ComponentAgent_e570de02-c585-4917-bbb7-5c97b35e-2_sp_config/basic.properties;config_file1=config/basic.properties;config_file1_compression=gzip"
```

**Expected Output:**

```
[main] INFO com.appnomic.healutil.CommandHandler:14 - Command is sent to queue, response wait time 300s
2020-09-17 12:24:43.576 [main] INFO com.appnomic.healutil.CommandHandler:60 - Response
Command: Config SupervisorId: 562dcfdc-9a45-4c2f-94d3-86e444d7d9be AgentType:
ComponentAgent AgentId: e570de02-c585-4917-bbb7-5c97b35e-2_sp CommandJobId: d21632a7-a83a-4bac-9c38-a910777834f4 ExitCode: 0[Success] CommandStartTime: 1600325721066
CommandCompleteTime: 1600325721067 received for Command: Config SupervisorId: 562dcfdc-9a45-4c2f-94d3-86e444d7d9be AgentType: ComponentAgent AgentId: e570de02-c585-4917-bbb7-5c97b35e-2_sp CommandJobId: d21632a7-a83a-4bac-9c38-a910777834f4
2020-09-17 12:24:43.578 [main] INFO com.appnomic.healutil.CommandHandler:150 - Command: 
Config of Agent: ComponentAgent with AgentId: e570de02-c585-4917-bbb7-5c97b35e-2_sp on target with SupervisorId: 562dcfdc-9a45-4c2f-94d3-86e444d7d9be Status: Success Info: Received empty response data
```

After execution of the above command, restart the agent via the Control Center UI.

## Agent Version Details {#agent-version-details}

### Current Agent Version {#current-agent-version}

To know the version of the installed agent, execute the below command:

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:GetVersion CommandType:MaintenanceCmds
CommandTimeout:<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl>
```

> **Note:** To get the agent's version using this tool, ensure that the agent has been installed with this tool initially.

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:68fae2b8-e7cf-45cb-a141-0bb6ed0b5799
AgentType:ComponentAgent AgentId:e570de02-c585-4917-bbb7-5c97b35e-2-physical
UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 Command:GetVersion
CommandType:MaintenanceCmds CommandTimeout:3000 SupervisorCtrlTTL:3000
```

**Expected Output:**

```
2021-05-13 17:25:26.001 [main] INFO com.appnomic.healutil.CommandHandler:171 - Response
Command: GetAllVersions SupervisorId: 16a46977-dfe5-4b66-ad07-f340cec9981a AgentType:
ComponentAgent AgentId: e570de02-c585-4917-bbb7-5c97b35e-1-physical CommandJobId: 53692ba8-
e5b4-4f7e-90a0-d2ce71b22e67 ExitCode: 0[Success] CommandStartTime: 1620906858816
CommandCompleteTime: 1620906858816 received for Command: GetAllVersions SupervisorId:
16a46977-dfe5-4b66-ad07-f340cec9981a AgentType: ComponentAgent AgentId: e570de02-c585-4917-
bbb7-5c97b35e-1-physical CommandJobId: 53692ba8-e5b4-4f7e-90a0-d2ce71b22e67
2021-05-13 17:25:26.006 [main] INFO com.appnomic.healutil.CommandHandler:353 - Command:
GetAllVersions of Agent: ComponentAgent with AgentId: e570de02-c585-4917-bbb7-5c97b35e-1-
physical on target with SupervisorId: 16a46977-dfe5-4b66-ad07-f340cec9981a Status: Success
Info: ComponentAgent_5.8.20#@#@#APPSONE_NEWLINE#@#@#
```

### Retrieve Versions {#retrieve-versions}

Consider a situation where the agent is upgraded from version 4.5.1 to 5.5.1 to 6.5.1. To retrieve all the versions (folder names) for an agent, follow the below steps:

1\. Navigate to the below folder.

```
cd <agent_name>/<agent_id>
```

2\. Execute the below command to get all the versions.

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:GetAllVersions CommandType:MaintenanceCmds CommandTimeout:<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl>
```

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType:LogForwarder AgentId:f570de02-c585-5c97b35e-LFA-98 UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1
Command:GetAllVersions CommandType:MaintenanceCmds CommandTimeout:3000
SupervisorCtrlTTL:3000
```

**Expected Output:**

```
2020-08-26 06:32:23.687 [main] INFO com.appnomic.healutil.CommandHandler:12 - Sending
Command: GetAllVersions SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType:
LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId: 34169a5a-26eb-433b-9d94-fbb6cd5772b5 to Queue: command-messages queue
2020-08-26 06:32:23.865 [main] INFO com.appnomic.healutil.CommandHandler:14 - Command is sent to queue, response wait time 600s
2020-08-26 06:32:47.913 [main] INFO com.appnomic.healutil.CommandHandler:53 - Response
Command: GetAllVersions SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType:
LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId: 34169a5a-26eb-433b-9d94-fbb6cd5772b5 ExitCode: 0[Success] CommandStartTime: 1598403848668 CommandCompleteTime:
1598403848668 received for Command: GetAllVersions SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType: LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId:
34169a5a-26eb-433b-9d94-fbb6cd5772b5
2020-08-26 06:32:47.919 [main] INFO com.appnomic.healutil.CommandHandler:181 - Command:
GetAllVersions of Agent: LogForwarder with AgentId: f570de02-c585-5c97b35e-LFA-98 on target
with SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 Status: Success Info:
LogForwarder_Linux_7.4_x86_64_64_5.8.13#@#@#APPSONE_NEWLINE#@#@#
```

### Retrieving Versions for All the Installed Agents {#retrieving-versions-for-all-the-installed-agents}

To retrieve all versions of the installed agents at once, access the directory provided below.

```
<agent_name>/<agent_id>
```

> **Note:** This command is applicable only for Unix platform.

**Prerequisite:** Install **VersionUtil** agent.

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:VersionUtil AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:Install CommandType:MaintenanceCmds CommandTimeout:
<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"OS=<os>;OSVER=<ver>;
BIT=<bit>;MD5SUM=<checksum>;version=<ver>;ARCH=<arch>;config_file1=<filename>;config_file1_opt1=<<attribute>=<value>>;config_file1_opt2=<<attribute>=<value>>"
```

**For Example:**

```
./agent-maintenance-tool.sh SupervisorId:914693ae-4474-4ee9-ae3c-4c6c8c532154
AgentId:e570de02-c585-4917-bbb7-5c97b35e-54-version UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 Command:Install AgentType:VersionUtil
Metadata:"version=1.2.0.1;MD5SUM=5d3fdab84b0078fd961c61cf95c633f2"
```

The format to get versions of all agents' commands is as follows:

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:VersionUtil AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:fetchVersion CommandType:ForensicCmds CommandTimeout:
<time_out> SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"OutputQueue=agent-maintenance-response-messages" Args:"BASEDIR=<base_dir of agent>;AGENTID_CA=<Id of Component agent>;AGENTID_LF=<Id of Log agent>"
```

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:914693ae-4474-4ee9-ae3c-4c6c8c532154
AgentId:e570de02-c585-4917-bbb7-5c97b35e-54-version UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 CommandType:ForensicCmds Command:fetchVersion AgentType:VersionUtil
Metadata:"OutputQueue=agent-maintenance-response-messages"
Args:"BASEDIR=/home/appnomic/Agents;AGENTID_CA=e570de02-c585-4917-bbb7-5c97b35e-5-physical;AGENTID_LF=e570de02-c585-4917-bbb7-5c97b35e-54"
```

**Expected Output:**

```
@@@@@SEPERATOR@@@@@
ComponentAgent
Version : ComponentAgent-5.8.14
Build Date : 2020-11-01 17:42
@@@@@SEPERATOR@@@@@
LogForwarder
Version : LogForwarder_5.8.15
Build Date : 2020-11-01 18:23
@@@@@SEPERATOR@@@@@
Supervisor version: 1.1.0.6
Build Time: Oct 23 2020 13:40:14
@@@@@SEPERATOR@@@@@
PSAgent
Version: 7.4.3.0
Build Date: 2018-11-28 19:53:28
```

### Executing Multiple Commands {#executing-multiple-commands}

You can execute a single command or multiple commands using this tool.

If you need to execute multiple commands, create a .sh file in the following format.

HostIP, supervisorID, agentId, userDetailId, agentType, command, commandType, metadata, Args, commandTimeout

All the above parameters except '**metadata**' and '**Args**' are mandatory.

The default value of the 'commandTimeout' parameter is 3000 seconds.

**For example:**

```
#HostIP,supervisorID,agentId,userDetailId,agentType,command,commandType,metadata,Args,commandTimeout
192.0.2.119,2cce6952-c5ad-4460-989e-0bec0a66f581,e570de02-c585-4917-bbb7-5c97b35e-5-physical,7640123a-fbde-4fe5-9812-581cd1e3a9c1,ComponentAgent,Install,MaintenanceCmds,version=5.8.15;MD5SUM=efcb0c1d59936701b620b6bd1e116cb3;config_file1=config/basic.properties;config_file1_opt1=@@@CA_UNIQUE_ID@@@=e570de02-c585-4917-bbb7-5c97b35e-5;config_file1_opt2=@@@CA_CONFIG_URL@@@=https://haproxy.example:9998/appsone-controlcenter/v2.0/api/config-data,JAVA_HOME=C:/Program Files/Java/zulu
192.0.2.124,d1c284c3-73ae-4476-98e6-d385272ac621,e570de02-c585-4917-bbb7-5c97b35e-54,7640123a-fbde-4fe5-9812-581cd1e3a9c1,LogForwarder,Uninstall,MaintenanceCmds,version=5.8.16;MD5SUM=a4a26770292c4d32879580fd2e58ea8f
```

If you don’t provide a value for any parameter before the 'commandTimeout' parameter, provide a separator (‘,’) between the values.

Don't leave any empty space between commas.

**For example:**

```
<HostIP>,<supervisorID>,<agentId>,<userDetailId>,<agentType>,<command>,<commandType>,,,
<commandTimeout>
```

The tool reads the input file and executes commands from the same.

Execute the following command to execute multiple commands using the tool.

```
agent-maintenance-tool.sh -file <filename> - <path of input file name>/<input file name>
```

'-file' is to differentiate between single command and multiple command execution. This indicates the tool needs to read the commands from the input file.

Default available template file: multicommandtemplate.sh

To generate this file automatically from the agent topology in the database, rather than writing the rows by hand, see [Generating the Multi-Command File](agent-maintenance-tool-guide-generating-the-multi-command-file.md).

The commands will be sent to the command-messages queue, from which the supervisor controller consumes the data. Then, the respective supervisor retrieves the commands through a GET request from the target server to the supervisor controller.
