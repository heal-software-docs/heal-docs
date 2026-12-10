---
title: "Supporting MongoDB Component"
description: "Add MongoDB by creating RHEL host and component instances and mapping a component agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.808Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2dddb08d-3590-4f30-b3f5-d2220b0981fd"
---

**Classic Control Center · SDM**

Follow the steps below to support Mongo DB component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p383-01.png" alt="Setup Topology Manage screen showing Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p383-02.png" alt="Service Dependency Map Hosts tab listing hosts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Mongo DB component. Select OS type as RHEL.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p384-01.png" alt="Add Host dialog with empty OS Type, OS Version, Application, Service and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p384-02.png" alt="Add Host dialog with OS Type RHEL, OS Version 7.x and Attributes including HostAddress 192.0.2.115, SubPort 22" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p385-01.png" alt="Service Dependency Map Component Instances tab listing instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Mongo DB component. Select the type of component as Mongo DB.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p385-02.png" alt="Add Component dialog on Component Instances tab" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p386-01.png" alt="Add Component dialog with Component Type Mongo DB, Component Version 6.0.9 and Attributes Host Address 192.0.2.188" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the **Attributes** section, provide the following details.

Host Address - Provide IP address of the server where Mongo DB component is running.

**7.** Create Component Agent

Click on Agent tab

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p386-02.png" alt="Setup Topology Manage screen showing Import CSV File, SDM, 2468 Metrics, 381 Categories, 14 Forensics, 5 Agents and 9 Connectors tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p387-01.png" alt="Agent list screen showing Foresnsic_224 (ForensicAgent), CA_PSQL_105, CA_MongoDB, Agent_Dummy and MSSQL_CA (ComponentAgent) with Type, Mode MONITOR, Host Address and Host OS columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p387-02.png" alt="Add Agent dialog with Name, Type ComponentAgent, Host Address, Service, Description, Identifier, Mode (MONITOR/IDLE) and Data Communication (GRPC) Host Address and Port fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Mongo DB component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p388-01.png" alt="Setup Monitoring Manage screen showing 2 Applications and 2 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p388-02.png" alt="Setup Services screen listing Mongo_7 and Mongo_service Database Server services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p389-01.png" alt="Manage Service mongodb_service Instances showing Mongodb_Comp_Inst, dummy1 and Comp_Inst_MongoDB" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p389-02.png" alt="Manage Service mongodb_service Instances with Actions menu open showing Map Agents option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p390-01.png" alt="Map Agents For Component Instances - Mongo_CompInstance dialog with Add button, Agent Type and Agent fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
