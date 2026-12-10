---
title: "Configuring Agents"
description: "Create, edit, and delete monitoring agents from the Control Center."
reading_time: 7
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.328Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2c8ad69d-4924-4bce-8b54-c6efa16aac39"
---

**Classic Control Center**

### Introduction {#introduction}

The Control Center allows you to manage agents for monitoring and data collection. Using the Control Center, you can:

-   Create new agents with the desired configurations.
-   Edit the parameters of existing agents to update their settings.
-   Delete agents that are no longer needed.

This enables you to maintain an organized and efficient system for monitoring and data collection.

**Tip:** For the canonical task steps to define and map an agent to a host and service, see [Agent Configuration](#example-configuring-the-three-standard-agents).

### Navigation {#navigation}

**1.** Click on the **Setup** tab and select **Topology &gt; Agents**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p340-01.png" alt="Setup tab with Topology selected and Agents option highlighted under Manage" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Application displays **Agent** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p341-01.png" alt="Agent screen listing agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Creating an Agent {#creating-an-agent}

Follow these steps to create an agent:

#### Navigate to Add Agent Screen {#navigate-to-add-agent-screen}

**1.** Navigate to the **Agent** Screen. Refer *Navigation*.

**2.** Click **Add**. The application displays the **Add Agent** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p341-02.png" alt="Add Agent screen with input fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Fill in Agent Details {#fill-in-agent-details}

Enter the required information in the fields as follows:

**Name**: Enter the name of the agent.

**Type**: Choose the agent type from the drop-down menu.

**Host Address**: Select the host address to which the agent should be mapped from the drop-down menu.

**Service**: Choose the service to which the agent should be mapped from the drop-down menu.

**Description**: Provide a brief description for the new agent.

**Identifier**: Enter a unique identifier for the agent (optional). If not provided, the application will generate one internally.

**Mode**: Set the agent to either MONITOR (active and collects data) or IDLE (inactive and doesn't collect data) mode.

**Data Sources**: Specify the text that will appear in the HEAL interface as the agent's data collection source.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p342-01.png" alt="Add Agent form with Name, Type, Host Address, Service, Description, Identifier, Mode, and Data Sources fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Configure Data Communication (Component Agent only) {#configure-data-communication-component-agent-only}

If you select "**Component Agent**" as the agent type, the **Data Communication** field will be visible.

1\. Choose either **GRPC** or **HTTPS** as the data communication protocol for the Component Agent.

**Note:** Post installation of HEAL V2.3.2, always opt for HTTPS for an effective data communication protocol.

**For GRPC Protocol:**

a. Enter the IP Address or Hostname of the server where the GRPC Server is deployed in the **Host Address** box.

b. Input the port number of the GRPC Server in the **Port** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p343-01.png" alt="Add Agent screen with GRPC Data Communication option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**For HTTPS Protocol:**

a. Enter the IP Address or Hostname of the server where the HTTPS Server is deployed in the **Host Address** box.

b. Input the port number of the Host Server in the **Port** box.

c. Locate the now-enabled **Endpoint** field and enter your preferred endpoint for the Agent instance (e.g., "/raw-kpi-data").

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p343-02.png" alt="Add Agent screen with HTTPS Data Communication selected showing Host Address, Port, Endpoint and Timeout Multiplier fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

2\. Enter the **Timeout Multiplier** value for the producer. This value (in minutes) represents the interval between script executions. If a producer script fails to gather data, the Component Agent will wait for the specified interval before attempting to run the same producer script again.

#### Save Agent Configuration {#save-agent-configuration}

Click **Save**. The application will display a confirmation screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p344-01.png" alt="Agent screen showing Agent added successfully confirmation message with list of agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Editing an Agent {#editing-an-agent}

Follow these steps to edit an agent.

**1.** Navigate to the **Agent** Screen. Refer *Navigation*.

**2.** The Agent screen displays a list of Agents created. Locate the agent you want to edit in the list.

**3.** Click on the kebab menu (three vertical dots) in the **Actions** column next to the desired agent.

**4.** In the pop-up window, select **Edit**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p345-01.png" alt="Agent list with kebab menu Actions showing Edit option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** In the **Edit Agent** window, update any of the following agent details as needed: Name, Service, Description, Mode, and Data Sources.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p345-02.png" alt="Edit Agent window with editable agent details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** After making the changes, click **Save**. The message "**Agent updated successfully**" displays to confirm the successful update.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p346-01.png" alt="Agent screen showing Agent updated successfully confirmation message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Deleting an Agent {#deleting-an-agent}

An agent can be deleted only if it has not collected any data. To delete an agent, follow these steps:

**1.** Navigate to the **Agent** Screen. Refer *Navigation*.

**2.** The Agent screen displays a list of Agents created. Locate the agent you want to delete in the list.

**3.** Click on the kebab menu (three vertical dots) in the **Actions** column next to the desired agent.

**4.** In the pop-up window, select **Delete**.

**5.** The confirmation message "**Are you sure you want to delete?**" will appear to verify the deletion of the agent. Click **Yes** to confirm the deletion, or **No** if you change your mind and do not want to delete the agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p347-01.png" alt="Agent list screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p347-02.png" alt="Confirm dialog asking Are you sure you want to delete? with Yes and No buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** If you select **Yes**. The message "**Agent deleted successfully**" displays to confirm the successful deletion of the agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p348-01.png" alt="Agent list showing Agent deleted successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Bulk Delete of Agents {#bulk-delete-of-agents}

Follow these steps to delete agents in bulk.

**1.** In the list of agents, select the ones you want to delete by ticking the checkboxes to the left of their names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p349-01.png" alt="Agent list with checkboxes selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click on the **Bulk Actions** drop-down menu located above the list of agents. And then select **Delete** from the menu.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p349-02.png" alt="Bulk Actions drop-down menu with Delete option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

All the selected agents will be deleted simultaneously.

### Filters {#filters}

You can apply filters to view specific agents based on their type or mode. Follow these steps to apply filters:

**1.** Click on the filter icon located in the top right corner of the Agent screen.

**2.** In the Filters pop-up, fill in the details as follows:

-   **Type:** Choose the type of agent for which you want to apply the filter.
-   **Mode:** Select the agent mode to filter either MONITOR (active and collects data) or IDLE (inactive and doesn't collect data) mode.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p350-01.png" alt="Filters pop-up showing Type and Mode options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select **Apply**, to view the list of agents based on your applied filters.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p350-02.png" alt="Filters pop-up with Type and Mode filled in and Apply button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** The filtered list of agents will be displayed, as shown in the example below.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p351-01.png" alt="Filtered list of agents showing a single A1_PSAgent in MONITOR mode" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — For the canonical, step-by-step task of defining an agent and mapping it to a host and service, see [Agent Configuration](#example-configuring-the-three-standard-agents). To review how agents fit into the wider setup flow, see [Auto Discovery of Target Components](auto-discovery-of-target-components-introduction.md) and [Host and Instance Mapping](mapping-instances-to-system.md).

---

## Example: Configuring the Three Standard Agents {#example-configuring-the-three-standard-agents}

A standard HEAL Agent deployment registers three agents in the Control Center for each target server (more can appear depending on the modules installed — see the full [HEAL agent catalog](agents/index.md)). Each agent must be configured in the Control Center to associate it with your service and set its communication mode.

---

## Step-by-Step: Configure Agents {#step-by-step-configure-agents}

1.  Open the **classic Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
2.  Ensure your **account** is selected in the top-right dropdown
3.  Click **Setup** in the top menu bar
4.  Click the **Topology** tab
5.  Click the **Agent** card (at the bottom of the page)
6.  You will see 3 agents listed. Configure **each one** as described below.

---

### ComponentAgent {#componentagent}

The ComponentAgent collects host and component metrics (CPU, memory, disk, JVM, ConfigWatch, FileWatch, etc.) and sends them to the Data Receiver.

1.  Click the **three dots (...)** next to the ComponentAgent → **Edit**
    
2.  Fill in:
    
    | Field | Value |
    | --- | --- |
    | **Service** | Select your service (e.g., `PetclinicService`) |
    | **Mode** | `MONITOR` |
    | **Data Communication** | `HTTPS` |
    | **Host Address** | Your HEAL primary IP (e.g., `192.0.2.69`) |
    | **Port** | `9998` |
    | **Endpoint** | `/raw-kpi-data` |
    
3.  Click **Save**
    

---

### JIMAgent {#jimagent}

The JIM (Java Instrumentation &amp; Monitoring) Agent collects distributed traces and sends them to the OTEL Collector.

1.  Click the **three dots (...)** next to the JIMAgent → **Edit**
    
2.  Fill in:
    
    | Field | Value |
    | --- | --- |
    | **Service** | Select your service (e.g., `PetclinicService`) |
    | **Mode** | `MONITOR` |
    
3.  Click **Save**
    

<div class="admonition info"><p class="admonition-title"><strong>No Data Communication Section</strong></p><p>The JIMAgent does <strong>not</strong> have a Data Communication section. This is normal — it sends traces directly to the OTEL Collector, configured in <code>agent-cache.properties</code>.</p></div>

---

### ForensicAgent {#forensicagent}

The ForensicAgent captures thread dumps and heap snapshots for root cause analysis.

1.  Click the **three dots (...)** next to the ForensicAgent → **Edit**
    
2.  Fill in:
    
    | Field | Value |
    | --- | --- |
    | **Service** | Select your service (e.g., `PetclinicService`) |
    | **Mode** | `MONITOR` |
    
3.  Click **Save**
    

<div class="admonition info"><p class="admonition-title"><strong>No Data Communication Section</strong></p><p>The ForensicAgent does <strong>not</strong> have a Data Communication section. It communicates through the Supervisor.</p></div>

---

## Why Different Data Communication Settings? {#why-different-data-communication-settings}

| Agent | Protocol | Reason |
| --- | --- | --- |
| **ComponentAgent** | HTTPS to HAProxy (`<IP>:9998/raw-kpi-data`) | Sends KPI metric data to the Data Receiver via HAProxy |
| **JIMAgent** | Direct to OTEL Collector | Sends traces in OTLP format; configured in agent properties |
| **ForensicAgent** | Via Supervisor | Communicates forensic data through the Supervisor process |

---

<div class="admonition tip"><p class="admonition-title"><strong>Verify Data is Flowing</strong></p><pre><code class="language-bash"># On the target server, check agent logs
tail -20 /home/heal/Agent/ComponentAgent/ComponentAgent-2.1.2-1/logs/component-agent.log | grep "Data send success"
</code></pre><p>If you see <code>Data send success</code>, the ComponentAgent is working correctly. After 5–10 minutes, you can verify metrics in the HEAL UI. See the <a href="../viewing-service-details-what-you-can-do-here/">User Guide — Service Details Overview</a> for navigating instance metrics.</p></div>

---

## What's Next? {#what-s-next}

Basic monitoring is now active. You can optionally configure additional monitoring features:

| Feature | Guide |
| --- | --- |
| Track configuration drift | [ConfigWatch Configuration](administration-configwatch-configuration.md) |
| Monitor file changes | [FileWatch Configuration](administration-filewatch-configuration.md) |
| Monitor folder activity | [Folder Monitoring](administration-folder-monitoring.md) |
| Check network connectivity | [Ping Status](administration-ping-status.md) |
| Set alert thresholds | [Set KPI thresholds for a service](mltg-set-service-thresholds.md) |

**Next** — Basic monitoring is active. Extend it with [ConfigWatch Configuration](administration-configwatch-configuration.md) and [FileWatch Configuration](administration-filewatch-configuration.md), or set warning and critical thresholds in [Set KPI thresholds for a service](mltg-set-service-thresholds.md).
