---
title: "Supporting IBM HTTP Server Component"
description: "Onboard IBM HTTP Server by creating its component and host instances."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.342Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "512a0ec5-47da-4a93-9de3-6334f46f9ff0"
---

**Classic Control Center · SDM**

Follow below steps to support IBM HTTP Server Component in HEAL.

**1.** Navigate as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-01.png" alt="Setup Topology page with Manage section and SDM tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create Component Instances for IBM HTTP Server Component.

a) Navigate to **SDM &gt; Component Instances** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p417-02.png" alt="Service Dependency Map Component Instances tab with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Component"** section**.**

-   Instance Name
-   Component Type as IHS-IBM HTTP Server
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p418-01.png" alt="Add Component form for IBM HTTP Server with Instance Name, Component Type IHS - IBM Http Server, Component Version 9.0, Application, Services, Environment, Attributes (HostAddress, Password, Protocol, Description, INSTALLATION_PATH) and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**3.** Create the **Host Instances** for IBM HTTP Server Component.

a) Navigate to **SDM &gt; Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p419-01.png" alt="Service Dependency Map Hosts tab with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill in the below fields in the "**Add Host"** section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p420-01.png" alt="Add Host form with Instance Name, OS Type AIX, OS Version 7.2, Application, Services, Environment, Attributes (HostAddress, SshPort 22, HostUsername, HostPassword, Description, file_path, Threshold_Percentage) and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**4.** Create component agent.

a) Navigate to **Agent** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-01.png" alt="Agent list page with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-02.png" alt="Add Agent form with Name, Type, Host Address, Service, Description, Identifier and Mode (MONITOR/IDLE) fields and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Map Component Agent to the IBM HTTP Server Component instances.

a) Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p421-03.png" alt="Setup Monitoring page with Services tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

b) Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p422-01.png" alt="Setup Services list with IHS-Web-Service-01 highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

c) Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p422-02.png" alt="Manage Service - IHS-Web-Service-01 Instances tab with Actions menu and Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

d) Fill the details below and click **Save.**
