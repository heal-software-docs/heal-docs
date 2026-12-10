---
title: "Supporting F5 Load Balancer"
description: "Onboard the F5 load balancer by creating component and host instances and configuring the agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.651Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "00c39d13-08be-4e05-824a-3f8d694888b7"
---

**Classic Control Center · SDM**

Follow below steps to support F5 load balancer component in HEAL.

**1.** Navigate as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p513-01.png" alt="Topology Setup page with Manage tile showing Import CSV File and SDM, with Setup tab, account dropdown and SDM tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create Component Instances for F5 load balancer component.

a) Navigate to **Component Instances** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-02.png" alt="Service Dependency Map Component Instances tab with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Component"** section**.**

-   Instance Name
-   Component Type as F5 Load Balancer
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p520-01.png" alt="Add Component panel with Instance Name, Component Type F5 Load Balancer, Component Version ALL, Application, Services, Environment, Identifier and Attributes (Host Address, Monitor Port, Protocol, Password, Node Name, Virtual Name) fields, with Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**3.** Create the **Host Instances** for F5 load balancer Component.

a) Navigate to **SDM &gt; Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p419-01.png" alt="Service Dependency Map Hosts tab with Add button highlighted, showing host AIX_Host_Inst_1" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Host"** section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p516-01.png" alt="Add Host panel with Instance Name, OS Type, OS Version, Application, Services, Environment and Attributes (HostAddress, SshPort, HostUsername, HostPassword, Description, file_path, Threshold_Percentage) fields, with Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**4.** Create component agent.

a) Navigate to **Agent** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-01.png" alt="Agent list page with Add button highlighted showing existing agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-02.png" alt="Add Agent panel with Name, Type, Host Address, Service, Description, Identifier and Mode (MONITOR/IDLE) fields, with Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Map Component Agent to the **F5 load balancer** instances.

a) Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-03.png" alt="Setup Monitoring page with Manage tile showing Applications and Services options, with Setup tab, Monitoring tab and Services tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p518-01.png" alt="Setup Services list with service instance highlighted to map" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p422-02.png" alt="Manage Service Instances tab with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

d) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p518-03.png" alt="Map Agents For Component Instances panel with Add, Agent Type and Agent fields and note that empty value will be shown if multiple instances are selected and the agents are different" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
