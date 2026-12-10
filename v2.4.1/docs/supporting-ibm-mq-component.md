---
title: "Supporting IBM MQ Component"
description: "Onboard IBM MQ by creating host and component instances with queue manager details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.361Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "56d71e5a-e27e-405a-bc86-db9aa964a1c0"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow below steps to support IBM MQ component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p494-01.png" alt="Setup Topology Manage screen showing Import CSV File, SDM, Metrics, Categories, Forensics and Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create application and services in that application for IBM MQ component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p494-02.png" alt="Service Dependency Map Applications tab listing CoreBanking and IBM_MQ applications" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p495-01.png" alt="Service Dependency Map Services tab listing Core-App-Service, Core-DB-Service, Core-User, Core-Web-Service and ibm_mq-service-1 services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p495-02.png" alt="Service Dependency Map Hosts tab listing host instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for IBM MQ component on the server where IBM MQ is running.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p496-01.png" alt="Add Host dialog with Instance Name, OS Type, OS Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select AIX in **OS Type** box. Select 7.2 in **OS Version** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p496-02.png" alt="Add Host dialog with OS Type set to AIX, OS Version set to 7.2 and Attributes including HostAddress, SshPort 22, HostUsername and HostPassword" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p497-01.png" alt="Service Dependency Map Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Click **Add**. Create component instances for IBM MQ component. Select type of the component as IBM MQ.

Provide values for the mandatory attributes as per following screen.

Provide values for Component Type, Component Version, QueueManager, HostAddress, and INSTALLATION\_PATH attributes.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p497-02.png" alt="Add Component dialog over the Component Instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

QueueManager – Provide IBM MQ queue name.

HostAddress – Provide the IP address of the host where IBM MQ is installed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p498-01.png" alt="Add Component dialog with Instance Name, Component Type IBM MQ, Component Version 9.1, Application, Services, Environment and Attributes QueueManager, HostAddress and INSTALLATION_PATH" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Create Log Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p494-01.png" alt="Setup Topology Manage screen showing Import CSV File, SDM, Metrics, Categories, Forensics and Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p499-01.png" alt="Agent list screen showing component agents, PSI agents, forensic agents and log forwarder agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p499-02.png" alt="Add Agent dialog with Name, Type LogForwarder, Host Address, Service, Description, Identifier and Mode (MONITOR / IDLE) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map log agent to the IBM MQ host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p500-01.png" alt="Setup Monitoring Manage screen showing 2 Applications and 5 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p500-02.png" alt="Setup Services list showing Core-App-Service, Core-DB-Service, Core-User, Core-Web-Service and ibm_mq-service-1 (IBM_MQ, Message Queue) services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p501-01.png" alt="Manage Service - ibm_mq-service-1, Instances configuration screen listing IBM-MQ_Comp_Inst_220 on host AIX_Host_Inst_220" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p501-02.png" alt="Instances screen with the Actions menu open showing Edit Component (Attributes, Metric Details, Group Values, Forensics, Map Agents) and Edit Host (Attributes, Metric Details, Group Values, Forensics, Map Agents) options, with Map Agents under Edit Host highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p502-01.png" alt="Map Agents For Host Instances - AIX_Host_Inst_220 dialog with note 'If multiple instances are selected &amp; the agents are different, then empty value will be shown', Agent Type LogForwarder mapped to LogForwarderAgent_220 and Agent Type ComponentAgent mapped to ComponentAgent_AIX_220_1, with Add, Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p502-02.png" alt="Instances screen with the Actions menu open showing Edit Component and Edit Host options, with Map Agents under Edit Component highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p503-01.png" alt="Map Agents For Component Instances - IBM-MQ_Comp_Inst_220 dialog with note 'If multiple instances are selected &amp; the agents are different, then empty value will be shown', Agent Type ComponentAgent mapped to ComponentAgent_AIX_220_1 and Agent Type LogForwarder mapped to LogForwarderAgent_221, with Add, Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
