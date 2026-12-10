---
title: "Supporting IBM Storage Component"
description: "Create component and host instances to bring IBM Storage under monitoring."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.750Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2c51226b-916a-4152-8a97-92c6964f2d49"
---

**Classic Control Center · SDM**

Follow below steps to support IBM Storage Component in HEAL.

**1.** Navigate as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p369-01.png" alt="Setup Topology page showing Manage section with Import CSV File and IBM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create Component Instances for IBM storage component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p369-02.png" alt="Service Dependency Map Component Instances list with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select Component type as IBM Storage.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p370-01.png" alt="Add Component dialog with Component Type set to IBM Storage over the Component Instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p370-02.png" alt="Add Component form showing Component Type IBM Storage selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide storage IP address of the server.
-   **Username**: Provide username of the storage server.
-   **Monitor Port**: Provide the Port you want to monitor.
-   **Password**: Enter the password.

**5.** Create the **Host Instances** for IBM storage component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p371-01.png" alt="Service Dependency Map Hosts tab listing host instances with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p371-02.png" alt="Add Host dialog opened over the Hosts list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p372-01.png" alt="Add Host form with Instance Name, OS Type CentOS, OS Version 7.x, Application, Services, Environment, Attributes including HostAddress, SshPort 22, HostUsername, HostPassword, Description, file_path, Threshold_Percentage and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** In **Attributes** section, provide the following details and then click **Save.**

-   **Host Address**: Provide IP address where the Component Agent is running.

**7.** Create component agent. Navigate to **Agent** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p373-01.png" alt="Agent list page showing NoOpAgent, SAN_NAS, SNMP-CA and A1_PSAgent with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p373-02.png" alt="Add Agent dialog with Name, Type, Host Address, Service, Description, Identifier and Mode fields and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map Component Agent to the IBM component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p374-01.png" alt="Setup Monitoring page Manage section with 2 Applications and 2 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p374-02.png" alt="Setup Services list showing SAN and SAN_NAS services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p375-01.png" alt="Manage Service SAN_NAS Instances list with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**10.** Fill the details below and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p375-02.png" alt="Map Agents For Component Instances dialog with Agent Type ComponentAgent and Agent SAN_NAS and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
