---
title: "Supporting IIB Connector"
description: "Create the application, service, hosts, and agent for the IIB Connector."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.797Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2d752838-9f95-432f-8843-3fe9519b2066"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow below steps to support IIB connector in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p406-01.png" alt="HEAL Setup Topology Manage screen with Import CSV File, SDM, Metrics, Categories, Forensics and Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Applications**.

Create the application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p406-02.png" alt="Service Dependency Map Applications tab showing Example application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create the service and map to the application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p407-01.png" alt="Add Service dialog with Name, Identifier, Application(s), Layer, Timezone and Mark as Entry Point fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p407-02.png" alt="Service Dependency Map Hosts tab showing App_Host entry" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create host instances for IIB component.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p408-01.png" alt="Add Host dialog with Instance Name, OS Type, OS Version, Application, Services, Environment and Attributes fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p408-02.png" alt="Service Dependency Map Component Instances tab listing IIB component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Create component instances for IIB component. Select type of the component as IIB.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p409-01.png" alt="Add Component dialog with Instance Name, Component Type, Component Version, Application, Services, Environment and Attributes fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p409-02.png" alt="Agent screen listing IIB IBM Example, NoOpAgent, SNMP-CA and A1_PSAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p410-01.png" alt="Add Agent dialog with Name, Type, Host Address, Service, Description, Identifier, Mode and Data Communication (GRPC) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
