---
title: "Supporting Finacle Component"
description: "Create component instances and an agent to monitor the Finacle component."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.405Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "87bc1bcd-3345-430d-af06-f7659f99eea0"
---

**Classic Control Center · SDM**

Follow below steps to support Finacle component in HEAL.

**1.** Navigate as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p513-01.png" alt="Topology Manage screen with Setup tab and SDM tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create Component Instances for Finacle component.

a) Navigate to **SDM &gt; Component Instances** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-02.png" alt="Service Dependency Map Component Instances tab with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Component**" section.

-   Instance Name
-   Component Type as Finacle Service
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p514-01.png" alt="Add Component form with Instance Name, Component Type, Component Version, Application, Services, Environment and Attributes (HostAddress, Server_Error_Log, fcoremb_log_file, fsbhttp_log_file, INSTALLATION_PATH) fields and Save button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**3.** Create the **Host Instances** for Finacle Component.

a) Navigate to **SDM &gt; Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p419-01.png" alt="Service Dependency Map Hosts tab with Add button highlighted and host instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Host**" section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p516-01.png" alt="Add Host form with Instance Name, OS Type, OS Version, Application, Services, Environment and Attributes (HostAddress, SshPort, HostUsername, HostPassword, Description, file_path, Threshold_Percentage) fields and Save button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**4.** Create component agent.

a) Navigate to **Agent** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-01.png" alt="Agent list screen with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-02.png" alt="Add Agent form with Name, Type, Host Address, Service, Description, Identifier and Mode (MONITOR / IDLE) fields and Save button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Map Component Agent to the Finacle Component instances.

a) Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-03.png" alt="Monitoring Manage screen with Setup tab, Monitoring tab and Services tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p518-01.png" alt="Setup Services list with an instance name highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p422-02.png" alt="Manage Service screen Instances tab with Actions menu and Map Agents option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

d) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p518-03.png" alt="Map Agents For Component Instances dialog with Add button, note about empty values, Agent Type and Agent fields and Save button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
