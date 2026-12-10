---
title: "Supporting Node.js Component"
description: "Onboard Node.js by creating host and component instances with connection details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.868Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "68684602-2b36-4846-b98e-ea8f296eafb7"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow below steps to support Node JS component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p485-01.png" alt="HEAL Setup Topology Manage screen with Import CSV File, SDM, 1466 Metrics, 206 Categories, 12 Forensics, and 4 Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create application and services in that application for Node JS component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p485-02.png" alt="Service Dependency Map Applications tab listing NodeJS_App and NodeJs applications" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p486-01.png" alt="Service Dependency Map Services tab listing NodeJS_Serv and NodeJS_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p486-02.png" alt="Service Dependency Map Hosts tab listing CentOS7 and NodeJS_Host-Instance hosts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for Node JS component on the server where Node JS is running.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p487-01.png" alt="Add Host dialog on the Service Dependency Map Hosts screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p487-02.png" alt="Service Dependency Map Component Instances tab" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Click **Add**. Create component instances for Node JS component. Select type of the component as Node JS.

Provide values for the mandatory attributes as per following screen.

Provide values for HostAddress, MonitorPort, Protocol, Username, and Password attributes.

HostAddress – This is the IP address of the server where you deployed Node JS component.

MonitorPort – This is the port where you deployed Node JS end point.

Username , Password - Values for these attributes should be same as you provided while configuring Node JS component in target server.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p488-01.png" alt="Add Component dialog with Component Type selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p488-02.png" alt="Add Component dialog with NODEJS selected as Component Type" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p489-01.png" alt="Add Component dialog showing Component Version 12.x and Attributes section with HostAddress, MonitorPort, Protocol, Username" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0">&nbsp;</figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p489-02.png" alt="Add Component dialog Attributes section with HostAddress, MonitorPort, Protocol, Username, Password, HomeBreadthcastEndpoint heal-nodejp-metrics" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p490-01.png" alt="Agent list screen showing A1_CompAgent, A1_PSAgent, ComponentAgent_N, and NoOpAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p490-02.png" alt="Add Agent dialog with Name, Type ComponentAgent, Host Address, Service, Description, Identifier, Mode MONITOR/IDLE, and Data Communication (GRPC) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map component agent to the Node JS host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p491-01.png" alt="HEAL Setup Monitoring Manage screen with 2 Applications and 2 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p491-02.png" alt="Setup Services screen listing NodeJS_Serv and NodeJS_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p492-01.png" alt="Manage Service - NodeJS_Serv screen showing the Instances list under Configuration with the NodeJS_Comp-Instance row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p492-02.png" alt="Manage Service - NodeJS_Serv screen with the Actions menu open; under Edit Component the options Attributes, Metric Details, Group Values, Forensics and Map Agents are shown, with Map Agents highlighted, and under Edit Host the options Attributes, Metric Details, Group Values, Forensics and Map Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p493-01.png" alt="Manage Service - NodeJS_Serv screen with the Actions menu open; under Edit Component the options Attributes, Metric Details, Group Values, Forensics and Map Agents are shown, and under Edit Host the options Attributes, Metric Details, Group Values, Forensics and Map Agents are shown, with Map Agents under Edit Host highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
