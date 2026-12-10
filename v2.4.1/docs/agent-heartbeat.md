---
title: "Agent Heartbeat"
description: "Use agent heartbeats to detect when data collection has stopped."
reading_time: 3
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:06:58.015Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "9d5aa63b-08f7-433f-a6f2-304089d9b588"
---

**Classic Control Center**

### Introduction {#introduction}

There are occasions where data collection for few host or component instances stops. It may also happen that data collection for transactions stops. Forensics may stop. You get to know on this only when you look for data during few issues you observe.

It may happen that,

Component Agent (CA), Supervisor, Log Agent (LA), Protocol Stack Agent (PSA) on the target server stop due to some reason. You can manually kill the agent process on target server. Agent process(es) may get killed due to any errors.

CA, Supervisor, LA, PSA are up on target server but not responsive.

CA, Supervisor, LA, PSA are running on target server but there is no communication between target and HEAL server.

Target server is down and not responsive.

Solution to above problems is as follows.

HEAL monitors the availability of CA, Supervisor, LA, PSA. You can view the agent status on CC UI.

HEAL monitors the heart beat of agent. HEAL monitors whether

-   Agent goes down or not available.
-   Agent is running but goes unresponsive or if there is no communication between target and HEAL server.
-   Target server goes down or becomes unresponsive.

### Navigating to Agent Heartbeat {#navigating-to-agent-heartbeat}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p196-01.png" alt="HEAL Health screen showing Agents pod" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1)** Log in to HEAL Control Center UI.

**2)** Click **Health** tab.

Monitoring screen displays.

**3)** Click **Agents** pod.

**Agent Status** screen is displayed.

**4)** Click **Agent Heartbeat**.

### Viewing Heartbeat Details {#viewing-heartbeat-details}

Install agents on target servers. Heartbeat screen displays list of Names of the hosts, IP addresses of the hosts, operating systems of the hosts, names of the agents which you install on these hosts, types of these agents, services associated with these agents, applications that these services are part of, versions of these agents, timestamp when the agent was last active, communication status of these agents.

**Application automatically refreshes details on this screen every minute.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p210-01-r1.png" alt="Manage Agents heartbeat list of hosts and their agents with agent type, version, last active time and communication status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p211-01-r1.png" alt="Manage Agents Agent Heartbeat tab with component agents and Active communication status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **i** icon to view the explanation on the communication status.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p212-01-r1.png" alt="Heartbeat list with communication status explanation tooltip" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Last Active On is the timestamp which shows the last time the agent was in the active state.

If you install multiple agent(s) on a host, then the application displays these agents in the following order of the status of these agents –

**1)** Inactive

**2)** Unknown

**3)** Active

You can expand or collapse an item. You can expand to view all the names of the agents you install on a specific host. Click icon to expand and click icon to collapse.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p212-02-r1.png" alt="Heartbeat list showing an expanded host with multiple agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If there are multiple services associated with an agent, hover on the value in **Services** column to view all the service names. Same is applicable for application names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p213-01-r1.png" alt="Heartbeat list with the Services column hover tooltip open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click icon to download the heartbeat details in CSV file.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p213-02-r1.png" alt="Heartbeat list with download icon highlighted for CSV export" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Filtering Heartbeat Details {#filtering-heartbeat-details}

Click icon to filter the data.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p214-01-r1.png" alt="Heartbeat list with Filters panel open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select the IP address(es) of the host(s).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p214-02-r1.png" alt="Filters panel showing IP address selection list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p215-01-r1.png" alt="Filters panel with selected IP addresses applied" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select the host operating system(s).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p215-02-r1.png" alt="Filters panel showing host operating system selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Apply**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p216-01-r1.png" alt="Manage Agents screen showing filter panel open with agent list results" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Application displays the result as per the filter criteria.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p216-02-r1.png" alt="Manage Agents screen showing filtered agent list results" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Searching Heartbeat Details {#searching-heartbeat-details}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p217-01-r1.png" alt="Manage Agents screen with agent heartbeat details list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can search agent heartbeat details by Host Name, Host IP, or Host OS. Enter partial or full name of the host, IP address of the host, or OS of the host. Application displays the search result accordingly as per search string.
