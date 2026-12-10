---
title: "Supporting Logstash Component"
description: "Add Logstash to HEAL by creating its application, services, host, and component instances."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.737Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2c301526-8d1b-4cb8-b911-5bbd03dff9d3"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow the below steps to support the Logstash component in HEAL.

**1.** Navigate to **Setup &gt; Topology**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p477-01.png" alt="Setup Topology Manage page showing Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create the application and the services in that application for the Logstash component.

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p477-02.png" alt="Service Dependency Map Hosts tab listing the ELK host instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for the Logstash component on the server where Logstash is running.

Provide values for the mandatory attributes as per the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p478-01.png" alt="Add Host dialog showing Instance Name, OS Type, OS Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p478-02.png" alt="Add Host dialog with OS Type dropdown expanded showing AIX, CentOS, HP-UX, RHEL, SOLARIS, Suse Linux, Ubuntu, WINDOWS" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p479-01.png" alt="Add Host dialog with RHEL OS Type and OS Version 7.x selected, showing Attributes HostAddress, SshPort 22, HostUsername and HostPassword" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p479-02.png" alt="Service Dependency Map Component Instances tab listing the Logstash component instance mapped to the ELK host, Port 9600" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Click **Add**. Create component instances for the Logstash component. Select the type of the component as **Logstash**.

Provide values for the **HostAddress**, **MonitorPort**, **Username**, and **Password** attributes.

HostAddress – This is the IP address of the server where you deployed the Logstash component.

MonitorPort – 9600 is the default port of Logstash.

Username, Password – Values for these attributes should be the same as you provided while configuring the Logstash component on the target server.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p480-01.png" alt="Add Component dialog showing Instance Name, Component Type, Component Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p480-02.png" alt="Add Component dialog with Logstash Component Type selected, Component Version 7.2.0, showing Attributes HostAddress, MonitorPort, Username and Password" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Create the component agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p481-01.png" alt="Agent list screen showing component agents with Type, Mode, Host Address and Host OS columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p481-02.png" alt="Add Agent dialog showing Name, Type, Host Address, Service, Description, Identifier, Mode (MONITOR/IDLE) and Data Communication (GRPC) Host Address and Port fields, with Advanced Settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map the component agent to the Logstash host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p482-01.png" alt="Setup Monitoring Manage page showing Applications and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p482-02.png" alt="Setup Services screen listing the ELK service, Type Application Server, 2 instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p483-01.png" alt="Manage Service Instances showing the Logstash component instance version 7.2.0 mapped to the ELK host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p483-02.png" alt="Manage Service Instances with Actions menu open showing Edit Component and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p484-01.png" alt="Manage Service Actions menu expanded with Map Agents highlighted under Edit Component and Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — With the component onboarded, define and map its agent: [Configuring Agents](configuring-agents.md).
