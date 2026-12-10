---
title: "Supporting .NET Component"
description: "Onboard .NET on Windows by creating instances with ProcessName w3wp and mapping a component agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.222Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fa1884be-b1c0-443b-97ca-8944ba5a3d26"
---

**Classic Control Center · SDM**

Follow below steps to support DOTNET component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p399-01.png" alt="Setup Topology Manage screen with Import CSV File, SDM, Metrics, Categories, Forensics and Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p399-02.png" alt="Service Dependency Map Hosts tab listing a Windows host with Discovered Entities DOTNET, Status Added To System, Process Manual" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for DOTNET component. Select OS type as Windows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p400-01.png" alt="Add Host dialog with Instance Name, OS Type, OS Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p400-02.png" alt="Add Host dialog with OS Type set to WINDOWS, OS Version 2016, and Attributes section showing Domain, HostAddress, Username and Password" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p401-01.png" alt="Add Host dialog with HostAddress entered in the Attributes section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p401-02.png" alt="Service Dependency Map Component Instances tab listing a .Net instance with Component DOTNET" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for DOTNET component. Select type of the component as DOTNET.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p402-01.png" alt="Add Component dialog with Instance Name, Component Type, Component Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p402-02.png" alt="Add Component dialog with Component Type DOTNET, Component Version 4.6.2, and Attributes showing HostAddress and ProcessName" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the **Attributes** section, provide following details.

**Host Address** — Provide the IP address of the server where the DOTNET component is running.  
Enter **w3wp** in the **ProcessName** box.

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p403-01.png" alt="Agent list showing Component Agent, NoOpAgent, SNMP-CA and PSAgent with Type, Mode, Host Address, Host OS columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p403-02.png" alt="Add Agent dialog with Name, Type ComponentAgent, Host Address, Service, Description, Identifier, Mode (MONITOR/IDLE) and Data Communication (GRPC) Host Address and Port fields, plus Advanced Settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to DOTNET component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p404-01.png" alt="Setup Monitoring Manage screen with 1 Application and 1 Service tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p404-02.png" alt="Setup Services screen listing the DOTNET service with Type Application Server and 2 Instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p405-01.png" alt="Manage Service Instances screen with Actions menu showing Edit Component options (Attributes, Metric Details, Group Values, Forensics, Map Agents) and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p405-02.png" alt="Map Agents For Component Instances dialog with Agent Type ComponentAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — See the KPIs HEAL collects for this technology in [Supported Technologies: .NET Applications](supported-technologies-net-applications.md).
