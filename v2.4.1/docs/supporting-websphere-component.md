---
title: "Supporting WebSphere Component"
description: "Onboard WebSphere by creating component and host instances with the component agent's host address."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.727Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "6275711f-f60e-4f12-b7a6-f17db2a7c9c0"
---

**Classic Control Center · SDM**

Follow below steps to support WebSphere component in HEAL.

**1.** Navigate as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-01.png" alt="HEAL Setup Topology Manage screen with Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create Component Instances for WebSphere component.

a) Navigate to **SDM &gt; Component Instances** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-02.png" alt="Service Dependency Map Component Instances tab with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Component"** section**.**

-   Instance Name
-   Component Type as WebSphere
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p425-01.png" alt="Add Component form with Instance Name, Component Type WebSphere, Component Version 9.0, Application, Services, Environment and Attributes (HostAddress, Server_Error_Log, fcoremb_log_file, fsbhttp_log_file, INSTALLATION_PATH)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**3.** Create the **Host Instances** for WebSphere Component.

a) Navigate to **SDM &gt; Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p419-01.png" alt="Service Dependency Map Hosts tab with Add button showing AIX_Host_Inst_1 at 192.0.2.191" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Host"** section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p420-01.png" alt="Add Host form with Instance Name, OS Type AIX, OS Version 7.2, Application, Services, Environment and Attributes (HostAddress, SshPort 22, HostUsername, HostPassword, Description, file_path, Threshold_Percentage)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**4.** Create component agent.

a) Navigate to **Agent** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-01.png" alt="Agent list screen with Add button showing ComponentAgent_122, NoOpAgent, SNMP-CA and A1_PSAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-02.png" alt="Add Agent form with Name, Type, Host Address, Service, Description, Identifier and Mode (MONITOR / IDLE) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Map Component Agent to the WebSphere Component instances.

a) Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-03.png" alt="HEAL Setup Monitoring Manage screen with Applications and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p429-01.png" alt="Setup Services list with IHS-Web-Service-01 and WAS-App-Service-01 (WAS_IHS)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p422-02.png" alt="Manage Service - IHS-Web-Service-01 Instances screen with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

d) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p430-01.png" alt="Map Agents For Component Instances - WAS_App_inst_122 dialog with Agent Type ComponentAgent and Agent ComponentAgent_122" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
