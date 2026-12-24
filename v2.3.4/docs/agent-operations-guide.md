---
title: "Start, Stop & Restart Agents"
description: "Start, stop, and restart HEAL agents using AgentOperationCmds."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.986Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "7bb2a19f-26b4-4e00-aeb0-91efda981821"
---

## Start, Stop &amp; Restart Agents {#start-stop-restart-agents}

This guide is a comprehensive document for managing an agent's start, stop and restart operations, referred to as **"AgentOperationCmds."** The document details essential instructions and insights on how to effectively manage agent operations, ensuring seamless performance and data collection.

## Prerequisites {#prerequisites}

Any agent operations should only be performed in the Control Center (CC) UI.

> **Note:** Strictly avoid performing any action on agents through the backend/server.

## Process of Agent Operations {#process-of-agent-operations}

Follow the below process to perform **AgentOperationCmds**:

1.  The **supervisor** controls the following agents:
    
    -   **Component Agent**
    -   **Log Forwarder Agent**
    -   **PS Agent**
    -   **LogScan Agent**
    
    Hence, for any action performed on specific agents through CC UI, the supervisor will validate and reflect the same.
    
    > **Note:** The JIM agent relies on the application server. For detailed information on the JIM agent, refer to the [JIM Agent Installation &amp; Configuration Guide](jim-agent-installation-and-configuration-guide/index.md).
    
2.  **AgentOperationCmds** should be executed within the CC UI. These actions allow the supervisor to monitor and control the desired status of respective agents by maintaining a local cache (**agentTracker.json**). Below are samples:
    
    -   If a **start** command is triggered from CC, then the Supervisor will update its desired state as **"Running"** in its local cache (agentTracker.json)
    -   If a **stop** command is triggered from CC, then the Supervisor will update its desired state as **"Stopped"** in its local cache (agentTracker.json)
    -   If a **restart** command is triggered from CC, then the Supervisor will update its desired state as **"Running"** in its local cache (agentTracker.json)
    
    Based on these states, the supervisor invokes the self-heal script for self-healing actions (only if the agent's desired state is "Running") upon the configured interval in the supervisor's config file.
    
3.  In CC UI, follow as below:
    
    1.  Select the **required account** and navigate as follows. Click on the **Health** tab and select **Monitoring** &gt; **Agents**.
        
        ![Health to Monitoring to Agents navigation](https://docs.healsoftware.ai/v2.3.4/assets/media/id_aops_p4_img0.jpeg)
    
    2.  Select the required **Service** and click on the specific **agent** block as below:
        
        ![Agent Details window with Start, Stop, Restart actions](https://docs.healsoftware.ai/v2.3.4/assets/media/id_aops_p4_img2.jpeg)
    
    3.  Perform the required action on the agent as below:
        
        -   **7:** Start the agent
        -   **8:** Stop the agent
        -   **9:** Restart the agent
        
        ![Manage Agents - Agent Status by Service with agent blocks](https://docs.healsoftware.ai/v2.3.4/assets/media/id_aops_p4_img1.jpeg)
4.  Ensure that the **init.d** entry is added for the supervisor as shown below:
    
    > Add the entry in **init.d** only if it is not added already. The supervisor requires it to automatically initiate in response to any server mishap, such as a server reboot.
    
    Substitute the paths and users according to your specific systems or configurations.
    
    -   **User**: appnomic
    -   **Path**: is considered as below.
    
    ```bash
    /<base_agent_dir>/Supervisor/supervisor.sh
    ```
    
    **a. For RHEL**
    
    Kindly follow the steps below for the same.
    
    1.  Switch to **root user** on the supervisor box.
    2.  Navigate to the below directory:
        
        ```bash
        /etc/init.d
        ```
        
    3.  Create one file with the name **supervisor** using the command below.
        
        ```bash
        touch supervisor
        ```
        
    4.  Add the below contents in the file.
        
        ```bash
        #!/bin/sh
        #chkconfig: - 99 10
        . /etc/rc.d/init.d/functions
        chmod +x /<base_agent_dir>/Supervisor/supervisor.sh
        su appnomic -c "/usr/bin/sh /<base_agent_dir>/Supervisor/supervisor.sh start"
        ```
        
        > Choose the shell you are currently using: /bin/sh, /bin/bash, or /bin/ksh.
        
    5.  Execute the below commands.
        
        ```bash
        chkconfig --add supervisor
        chkconfig --level 2345 supervisor on
        ```
        
    
    **b. For AIX**
    
    1.  Switch to **root user** on the supervisor box.
    2.  Navigate to the directory below.
        
        ```bash
        /etc/inittab
        ```
        
    3.  Add the below line.
        
        ```bash
        supervisor:2:once:su - appnomic "-c /<base_agent_dir>/Supervisor/supervisor.sh start" > /dev/null 2>&1
        ```
        
    
    **c. For Solaris**
    
    1.  Switch to **root user** on the supervisor box.
    2.  Navigate to the below directory.
        
        ```bash
        cd /etc/init.d
        ```
        
    3.  Create a file named **supervisor** using the **vi text editor** and add the below contents.
        
        ```bash
        #!/bin/sh
        chmod +x /<base_agent_dir>/Supervisor/supervisor.sh
        su appnomic -c "sh /<base_agent_dir>/Supervisor/supervisor.sh $1"
        ```
        
        > Choose the shell you are currently using: /bin/sh, /bin/bash, or /bin/ksh.
        
    4.  Set the permissions for the "supervisor" file to "0744":
        
        ```bash
        chmod 0744 /etc/init.d/supervisor
        ```
        
    5.  Change the ownership of the **"supervisor"** file to **"root:sys"**:
        
        ```bash
        chown root:sys /etc/init.d/supervisor
        ```
        
    6.  Check the system's current runlevel using the command below.
        
        ```bash
        who -r
        ```
        
        Assuming the **runlevel** is **"3,"** proceed to create hardlinks in the **"rc3.d"** directory as follows (create these in the respective **"rc"** directory corresponding to the runlevel obtained in this step).
        
    7.  Create a start link:
        
        ```bash
        ln /etc/init.d/supervisor /etc/rc3.d/S99supervisor
        ```
        
    8.  Create a kill (stop) link:
        
        ```bash
        ln /etc/init.d/supervisor /etc/rc3.d/K99supervisor
        ```
        
    
    Make sure to replace **"&lt;base\_agent\_dir&gt;"** with the actual base agent directory path and customize the **"su"** command to suit your specific requirements.
    

**Next** — Start the agent and confirm data flows in [Start Agents &amp; View Data](operations-start-agents-view-data.md), verify each agent with [Verification Commands](operations-verification-commands.md), and keep agents healthy using the [Agent Maintenance Tool Guide](agent-maintenance-tool-guide/index.md).
