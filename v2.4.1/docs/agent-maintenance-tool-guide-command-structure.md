---
title: "Agent Maintenance Tool: Command Structure"
description: "Case-sensitive attributes such as SupervisorId and AgentType that make up AMT commands, and the response codes a command returns."
reading_time: 4
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.204Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "5f8d2cef-bce8-40c8-a634-c9b3d81c4af1"
---

## Command Structure {#command-structure}

The following attributes are part of the Agent Maintenance Tool command structure.

> **Note:** These attributes are case-sensitive.

<div class="heal-table-scroll"><table style="border-collapse:collapse;width:100%" border="1"><thead><tr><th style="padding:6px;text-align:left;width:187.681px">Attribute</th><th style="padding:6px;text-align:left;width:829.681px">Description</th></tr></thead><tbody><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>SupervisorId</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Unique ID or identifier of the supervisor on the target box.<br>Execute the following query to fetch the value of this attribute:<br><code>select supervisor_type_id from supervisor_details;</code><br>This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>AgentType</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Name of the agent. The tool supports the following agents:<br>ForensicAgent, PSAgent, ComponentAgent, LogForwarder, JIMAgent, VersionUtil, Supervisor, LogScanAgent. Using this tool, only the download of the Java agent is supported.<br>Execute the following query to fetch the value of this attribute:<br><code>select name from view_types where typeid =1 and subtypeid not in (4,5,218);</code><br>This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>AgentId</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Unique ID or Identifier of the agent.<br>Execute the following query to fetch the value of this attribute:<br><code>select physical_agent_id from agent;</code><br>This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>UserDetailsId</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Unique ID or Identifier of the user triggering the command.<br>Execute following query to fetch value of this attribute:<br><code>select user_details_id from agent;</code> This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>Command</code></td><td style="padding:6px;vertical-align:top;width:508.681px">It can be one of the following –<br>Install, Upgrade, Uninstall, GetVersion, GetAllVersions, Config, GetConfig, fetchVersion, PushFile, FetchFile, RenameFile.<br>This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>CommandType</code></td><td style="padding:6px;vertical-align:top;width:508.681px">The default value of this attribute is MaintenanceCmds. You can also specify <b>ForensicCmds </b>if you need to execute any script (.sh / .bat file).<br>This script should be available in the directory of the installed agent.<br>This is a mandatory attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>CommandTimeout</code></td><td style="padding:6px;vertical-align:top;width:508.681px">This is the maximum time in which the supervisor should finish the command execution. It is in milliseconds.<br>It can be a minimum of 5 seconds and a maximum of 1 hour.<br>This is an optional attribute.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>SupervisorCtrlTTL</code></td><td style="padding:6px;vertical-align:top;width:508.681px">This time interval is in milliseconds. Whenever Supervisor Controller receives a command from RMQ, the controller waits for the duration mentioned in this attribute for Supervisor to be up.<br>If the supervisor doesn't communicate with the controller in this duration, the command fails.<br>This is an optional attribute.</td></tr><tr><td style="text-align:center;padding:6px;vertical-align:top;width:508.681px" colspan="2"><code>Metadata</code></td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>OS</code></td><td style="padding:6px;vertical-align:top;width:508.681px">OS of the target server. It can be Linux, Windows, Solaris, AIX, or HP-UX.<br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>OSVER</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Version of the OS on the target box.<br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>BIT</code></td><td style="padding:6px;vertical-align:top;width:508.681px">It can be 32-bit or 64-bit.<br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>MD5SUM</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Checksum of the agent package. Get the checksum using the md5sum command.<br>&nbsp;<code>md5sum &lt;agent package&gt;</code><br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>Version</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Version of the agent. The agent package contains the version number.<br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>ARCH</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Architecture of the target box.<br>This attribute is mandatory for install and upgrade commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>config_file1… config_filen</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Agent configuration file name. It can be one or more depending on the agent.<br>This attribute is mandatory for config, GetConfig, PushFile, and FetchFile commands.<br>You need to pass at least one config file as an argument for these commands.<br>Maximum recommended files are 10 for these commands.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>config_file1_opt1… config_file1_optn</code></td><td style="padding:6px;vertical-align:top;width:508.681px">Configuration parameters in the agent configuration file.<br>This is an optional parameter.<br>The install and upgrade commands use this parameter.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>rename_file1… rename_filen</code></td><td style="padding:6px;vertical-align:top;width:508.681px">This parameter is mandatory for the RenameFile command.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>OutputQueue</code></td><td style="padding:6px;vertical-align:top;width:508.681px">This is applicable only for CommandType ForensicCmds. This is mandatory for CommandType ForensicCmds. The value of this attribute should be agent-maintenance-response-messages.</td></tr><tr><td style="padding:6px;vertical-align:top;width:508.681px"><code>Args</code></td><td style="padding:6px;vertical-align:top;width:508.681px">This is an optional parameter. This attribute is applicable for log agents and component agents for install and upgrade commands.<br>The BASEDIR, AGENTID_CA, and AGENTID_LF arguments are mandatory for the ForensicCmds CommandType and fetchVersion command.<br>JAVA_HOME is mandatory for install and upgrade commands.</td></tr></tbody></table></div>

> **For Information:** Send these command attributes as arguments to agent-maintenance-tool.sh (RHEL) and agent-maintenance-tool.bat to (Windows).

The output of each command executed gets printed on the console and in the log file at the below directory:

```plaintext
<install_path>/log
```

> **Note:** Values for **OS, OSVER, BIT, Version,** and **ARCH** attributes in agent package file name and in tool commands need to be the same.

### Sending Commands using Tool {#sending-commands-using-tool}

To send a single command, run the tool with the attributes above, as shown in [Install Agent](agent-maintenance-tool-guide-install-agent.md), [Agent Configuration](agent-maintenance-tool-guide-agent-configuration.md), [Upgrade Agent](agent-maintenance-tool-guide-upgrade-agent.md), [Agent Maintenance Tool: Agent File](agent-maintenance-tool-guide-agent-file.md) and [Uninstall Agent](agent-maintenance-tool-guide-uninstall-agent.md). To send several commands in one run, list them in an input file and run the tool with `-file`, as described in [Executing Multiple Commands](agent-maintenance-tool-guide-agent-configuration.md#executing-multiple-commands).

> **Note:** This tool doesn't support Forensic Agent on Windows OS.

## Command Response Codes {#command-response-codes}

Supervisor-related codes are as follows:

0: Success  
1: Script not found  
2: Script execution timed out  
3: Script sign verification failed  
4: Exception information while executing the script  
5: Invalid input to supervisor controller – either command or result  
6: Duplicate Installation  
7: md5sum mismatch  
8: Symbolic link failure  
9: Directories create/delete failure  
10: Agent doesn't exist  
11: Invalid Command Type  
12: Failed to configure  
13: Failed to self-upgrade  
14: prerequisite check failed during agent installation  
15-30 : Reserved for future  
30: Downloading of package failed  
31: Unknown error  
32: Unsupported platform  
33: The "FORENSIC\_LIB\_FOLDER" variable not set for forensic lib file path  
34: Forensic lib file not found  
35: Failed to stop agent  
36: Failed to Start agent  

If there is an issue with the command format or any argument, the tool returns one of the following codes:

E5001: Invalid number of arguments passed to the script.  
E5002: Invalid data received at an argument.  
E5003: Command not found.  
E5004: Error at library dependency during ldd check.  
E5005: Not enough permission for execution.  
E5006: Unable to create file in the directory.  
E5007: Failed to delete a file.

[Forensic Agent Error Codes](forensic-agent-error-codes.md) also lists E5001 to E5007, worded for the Forensic Agent scripts, together with the other codes those scripts return.
