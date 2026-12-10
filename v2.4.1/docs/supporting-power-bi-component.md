---
title: "Supporting Power BI Component"
description: "Create the host and component instances needed to monitor Power BI."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.339Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fd8be74a-1ef3-4bf8-989a-acd6811d8196"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow below steps to support Power BI component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p504-01.png" alt="HEAL Setup Topology Manage screen showing Import CSV File, SDM, 1515 Metrics, 209 Categories, 12 Forensics, 4 Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create application and services in that application for Power BI component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p504-02.png" alt="Service Dependency Map Applications tab showing Power_Bi application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p505-01.png" alt="Service Dependency Map Services tab showing DB-Service for Power_Bi application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p505-02.png" alt="Service Dependency Map Hosts tab listing host instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for Power BI component on the server where Power BI is running.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p506-01.png" alt="Add Host dialog with empty Instance Name, OS Type, OS Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p506-02.png" alt="Add Host dialog filled with OS Type CentOS, OS Version 7.x, Application Power_Bi, Attributes HostAddress, SubPort 22, HostUsername, HostPassword" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p507-01.png" alt="Service Dependency Map Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Click **Add**. Create component instances for Power BI component. Select type of the component as Power BI.

Provide values for the mandatory attributes as per following screen.

Provide values for Component Type, Component Version, HostAddress, MonitorPort, Username, and Password attributes.

HostAddress – Provide the IP address of the host where Power BI is installed.

MonitorPort – Provide the port on which Power BI is running.

Username, Password - Values for these attributes should be same as you provided while configuring Power BI component in target server.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p508-01.png" alt="Add Component dialog with empty Instance Name, Component Type, Component Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p508-02.png" alt="Add Component dialog with Component Type Power BI, Component Version ALL, Attributes HostAddress, MonitorPort, Username, Password" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to Power BI host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p509-01.png" alt="Setup Monitoring Manage screen showing 1 Application and 1 Service tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p509-02.png" alt="Setup Services screen listing DB-Service for Power_Bi application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p510-01.png" alt="Manage Service - DB-Service Instances list showing PB-Comp-Instance and Power_Bi-Comp-Instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p510-02.png" alt="Manage Service - DB-Service Instances with Actions menu showing Edit Component (Attributes, Metric Details, Group Values, Forensics, Map Agents) and Edit Host (Attributes, Metric Details, Group Values, Forensics, Map Agents) options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p511-01.png" alt="Manage Service - DB-Service Instances list (PB-Comp-Instance, Power_Bi-Comp-Instance) with Actions menu showing Edit Component and Edit Host options including Map Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p511-02.png" alt="Map Agents For Component Instances - PB-Comp-Instance dialog with Add button, Agent Type and Agent fields, and the message: If multiple instances are selected &amp; the agents are different, then empty value will be shown" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p512-01.png" alt="Map Agents For Host Instances - PB-Host dialog with Add button, Agent Type and Agent fields, and the message: If multiple instances are selected &amp; the agents are different, then empty value will be shown" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
