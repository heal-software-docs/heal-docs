---
title: "Supporting HAProxy Component"
description: "Add HAProxy by creating host and component instances and mapping a component agent."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.673Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "ce79c342-9f44-487a-9e5b-7928f1e71454"
---

**Classic Control Center · SDM**

Follow the below steps to support the HAProxy component in HEAL.

**1.** Navigate to **Setup &gt; Topology**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p459-01.png" alt="Setup Topology page showing Manage tile with Import CSV File, SDM, Metrics, Categories, Forensics and Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p459-02.png" alt="Service Dependency Map Hosts tab listing host instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for the HAProxy component on the server where HAProxy is running.

Provide values for the mandatory attributes as per the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p466-02.png" alt="Add Host dialog with Instance Name, OS Type, OS Version, Application, Service, Environment, Attributes, HostAddress, SshPort, HostUsername and HostPassword fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p460-02.png" alt="Service Dependency Map Component Instances tab listing instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for the HAProxy component. Select the type of the component as **HAProxy**.

Provide values for the mandatory attributes as per the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p467-02.png" alt="Add Component dialog for creating a HAProxy component instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Create the component agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p462-01.png" alt="Agent page listing existing component agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p462-02.png" alt="Add Agent dialog with Name, Type, Host Address, Service, Description, Identifier, Mode (MONITOR/IDLE) and Data Communication (GRPC) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map the component agent to the HAProxy host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p469-01.png" alt="Manage Service Instances page for the HAProxy service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p469-02.png" alt="Manage Service Actions menu showing Edit Component options with Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p470-01.png" alt="Manage Service Actions menu showing Edit Host options with Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — With the component onboarded, define and map its agent: [Configuring Agents](configuring-agents.md).
