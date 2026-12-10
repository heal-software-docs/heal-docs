---
title: "Supporting PostgreSQL Component"
description: "Add PostgreSQL by creating RHEL host and component instances and mapping a component agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.681Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2ab86599-6762-4652-8af1-7c321459f5c6"
---

**Classic Control Center · SDM**

Follow the steps below to support Postgre SQL component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p383-01.png" alt="Setup Topology Manage view with Import CSV File, SDM, Categories, Metrics, Forensics and Connectors tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p383-02.png" alt="Service Dependency Map Hosts tab listing host instances with Host Name, Host Address, Environment, Discovered, Services, Last Updated Time, Discovery Logs and Actions columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Postgre SQL component. Select OS type as RHEL.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p384-01.png" alt="Add Host panel with Instance Name, OS Type, OS Version, Application, Service and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p384-02.png" alt="Add Host panel with OS Type RHEL, OS Version 7.x and Attributes including HostAddress 192.0.2.115, SubPort 22, HostUsername and HostPassword" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p385-01.png" alt="Service Dependency Map Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Postgre SQL component. Select the type of component as Postgre SQL.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p385-02.png" alt="Add Component panel with Instance Name, Component Type and related fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p394-01.png" alt="Add Component panel with Component Type PostgreSQL, Component Version 15.x, Application app_Postgresql, Services PSQL_105_Svc, Environment UAT, Identifier, and Attributes Database Name and Host Address" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the **Attributes** section, provide the following details.

Host Address - Provide IP address of the server where Postgre SQL component is running.

**7.** Create Component Agent

Click on Agent tab

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p386-02.png" alt="Setup Topology Manage view showing tiles Import CSV File, SDM, 2468 Metrics, 581 Categories, 14 Forensics, 0 Agents and 0 Connectors" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p387-01.png" alt="Agent list view showing agents with Name, Type, Mode, Host Address, Host OS, Last Modified By, Last Modified On and Actions columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p387-02.png" alt="Add Agent panel with Name, Type ComponentAgent, Host Address, Service, Description, Identifier, Mode, Data Communication (GRPC) Host Address and Port, and Advanced Settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Postgre SQL component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p388-01.png" alt="Setup Monitoring Manage view with 2 Applications and 2 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p396-02.png" alt="Setup Services list showing services with Name, Application(s), Type, Outbound(s), Inbound(s), Instance(s), Created By, Created On and Actions columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p397-01.png" alt="Manage Service - Postgresql_Service Instances view listing component instances with Component Instance Name, Version, Host Instance Name, Host Address, Host Type, OS Version and Actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p397-02.png" alt="Manage Service - Postgresql_Service Instances view with Actions menu showing Edit Component options Attributes, Metric Details, Group Values, Forensics, Map Agents (highlighted) and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p398-01.png" alt="Map Agents For Component Instances dialog for PgSql_Comp_Inst_14.137 with Agent Type and Agent dropdowns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
