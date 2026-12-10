---
title: "Uninstall Agent"
description: "Remove the currently installed agent from the target box with the Uninstall command."
reading_time: 2
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T12:43:51.354Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "e98d4d35-43d1-4369-aa22-3eb944005bf5"
---

## Uninstall Agent {#uninstall-agent}

Uninstall the currently installed version of the agent using the Uninstall command below:

> **Note:** Ensure to stop the agent using Control Center UI before executing the command.

```
./agent-maintenance-tool.sh SupervisorId:<Sup_ID> AgentType:<type> AgentId:<Agent_ID>
UserDetailsId:<user_ID> Command:Uninstall CommandType:MaintenanceCmds CommandTimeout:<time_out>
SupervisorCtrlTTL:<sup_ctrl_ttl> Metadata:"OS=<os>;OSVER=<ver>;BIT=<bit>;MD5SUM=<checksum>;version=<ver>;ARCH=<arch>"
```

**For example:**

```
./agent-maintenance-tool.sh SupervisorId:68fae2b8-e7cf-45cb-a141-0bb6ed0b5799
AgentType:LogForwarder AgentId:f570de02-c585-5c97b35e-LFA-98 UserDetailsId:7640123a-fbde-4fe5-9812-581cd1e3a9c1 Command:Uninstall CommandType:MaintenanceCmds CommandTimeout:3000
SupervisorCtrlTTL:3000
Metadata:"OS=Linux;OSVER=7.4;BIT=64;MD5SUM=3209e5528db9fbf128a7ec6358b400eb;version=5.8.13;ARCH=x86_64;"
```

**Expected Output:**

```
2020-08-26 06:43:54.326 [main] INFO com.appnomic.healutil.CommandHandler:12 - Sending
Command: Uninstall SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType:
LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId: 7cde481b-bc44-4349-8180-efe2a836de32 to Queue: command-messages queue
2020-08-26 06:43:54.485 [main] INFO com.appnomic.healutil.CommandHandler:14 - Command is sent to queue, response wait time 600s
2020-08-26 06:44:19.834 [main] INFO com.appnomic.healutil.CommandHandler:53 - Response
Command: Uninstall SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType:
LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId: 7cde481b-bc44-4349-8180-efe2a836de32 ExitCode: 0[Success] CommandStartTime: 1598404540534 CommandCompleteTime:
1598404540611 received for Command: Uninstall SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 AgentType: LogForwarder AgentId: f570de02-c585-5c97b35e-LFA-98 CommandJobId:
7cde481b-bc44-4349-8180-efe2a836de32
2020-08-26 06:44:19.840 [main] INFO com.appnomic.healutil.CommandHandler:167 - Command:
Uninstall of Agent: LogForwarder with AgentId: f570de02-c585-5c97b35e-LFA-98 on target with SupervisorId: 68fae2b8-e7cf-45cb-a141-0bb6ed0b5799 Status: Success Info: UnInstallation of LogForwarder 5.8.13 7cde481b-bc44-4349-8180-efe2a836de32 Successful
```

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

**Next** — Return to the [Agent Operations Guide](agent-operations-guide.md) for day-to-day agent workflows, confirm your changes with the [Verification Commands](operations-verification-commands.md), or remove an agent with the [Uninstallation Guide](uninstallation-guide/index.md).
