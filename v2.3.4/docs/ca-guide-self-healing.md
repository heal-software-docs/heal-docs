---
title: "Self-Healing"
description: "Component Agent lifecycle scripts and CPU/memory self-healing thresholds."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.605Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "94d769a0-9f4b-4c3a-ae2c-c3e2774d89f7"
---

The agents' folder post-installation contains the following scripts:

-   **start.sh:** It starts a process if it is not running.
-   **stop.sh:** It stops a process if it is running.
-   **restart.sh:** It starts a process if it is not running. If a process is running, it first stops the process and then starts it.
-   **status.sh:** It checks the status of the process, whether it is running or stopped.
-   **selfheal.sh:** It acts as a self-healing operation on applications. It automatically detects, diagnoses, and repairs issues.

The **selfhealconfig** file resides inside the agent's folder. In this file, you can configure CPU or memory thresholds for both host and process. Process threshold values can be assigned with global or local values (individual sets of values).

**&lt;Path&gt;/&lt;Agent&gt;/&lt;selfheal&gt;/&lt;external\_command&gt;** folder contains the following additional self-heal check scripts:

-   Pre\_Load\_Average\_Check.sh
-   Pre\_Disk\_Space\_Check.sh
-   Pre\_Process\_Count\_Check.sh
-   Post\_Load\_Average.sh
-   Post\_Disk\_Space\_Check.sh
-   Post\_Process\_Count\_Check.sh

Scripts starting with the prefix Pre\_ get executed before starting the agent.

Scripts starting with the prefix Post\_ get executed when the agent is running.

**Load\_Average\_Check:** It finds the number of cores on the machine and finds the current load average. It calculates the percentage and checks against the configured threshold.

**For example:**

Number of cores = 8

Current load average = 6

Load\_Average percentage = 6/8 \* 100 = 75%

> **Note:**  
> If you configure the load average percentage, then you need not configure the exact load average value on each machine.

-   **Disk\_Space\_Check**: It gets the disk usage percentage for the configured partition (preferably on which the agent runs) and checks against the configured threshold.
-   **Process\_Count\_Check**: It gets the process count for the configured pattern. If the pattern is configured to All, then it gets the total process count on the Host and checks against the configured threshold.

**selfheal.sh** starts and does the primary validations for CPU and memory for both Host and Process. After this, selfheal.sh invokes the above scripts and checks on the return value of these scripts. 

If the return value of the execution is 0, selfheal.sh proceeds to execute the next script. If the return value of the execution is non-zero, selfheal.sh performs the self-heal action.

i) If an agent is already running, then the **selfheal.sh** script checks CPU or Memory thresholds for both the Host and Process every time it is invoked. It also checks for the load average, disc space, and process count thresholds.

**selfheal.sh** script stops the agent in case any of the thresholds are breached.

ii) If an agent is stopped or not running, then the **selfheal.sh** script checks CPU or Memory thresholds only for the Host in the next invocation of the script. It also checks for the load average, disc space, and process count thresholds.

The **selfheal.sh** script starts the agent in case any of the thresholds are below the configured thresholds.

![Self-Healing Flowchart](https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg)

The supervisor receives commands from the supervisor controller and executes the scripts based on the command.

Scripts display output in the following format:

STATUS="Running/Stopped"#@#HEAL\_NEWLINE#@#

MESSAGE="A short description of script activity and the reason behind status"

**For example:** If the start script is executed, the output is

STATUS="Running"#@#HEAL\_NEWLINE#@#

MESSAGE="Process started successfully"

![Supervisor Script Flow](https://docs.healsoftware.ai/v2.3.4/assets/missing-image.svg)
