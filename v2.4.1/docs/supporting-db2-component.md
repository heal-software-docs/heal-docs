---
title: "Supporting DB2 Component"
description: "Onboard DB2 by creating host and component instances with credentials and monitor port."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.598Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "cb6cbc0b-4084-4c72-a1da-9bd3d3dbe05d"
---

**Classic Control Center · SDM**

Follow the below steps to support the DB2 component in HEAL.

**1.** Navigate to **Setup &gt; Topology**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p452-01.png" alt="Setup Topology Manage page showing Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p452-02.png" alt="Service Dependency Map Hosts tab listing host entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for the DB2 component.

Provide values for the mandatory attributes as per the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p453-01.png" alt="Add Host dialog over Service Dependency Map with mandatory attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p453-02.png" alt="Service Dependency Map Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for the DB2 component. Select the type of the component as **DB2**.

Provide values for the mandatory attributes as per the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p454-01.png" alt="Add Component dialog over Service Dependency Map with mandatory attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Provide the user name, password, DB name, and monitor port while creating the component instances. These are mandatory attributes.

**Note:** While you deploy the component on the target server using Docker, provide the same user name, password, DB name, and monitor port as above so that data collection can happen.

```bash
docker run -itd --name <user-name> --privileged=true -p <monitor port>:<monitor port> -e LICENSE=accept -e DB2INST1_PASSWORD=<password> -e DBNAME=<DB name> -v <DB storage directory>:/database ibmcom/db2
```

**8.** Create the component agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p455-01.png" alt="Agent list screen showing existing component and platform agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p455-02.png" alt="Add Agent dialog with Name, Type, Host Address, Service, Description, Identifier, Mode and Data Communication (GRPC) settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map the component agent to the DB2 host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p456-01.png" alt="Setup Monitoring Manage page showing Applications and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p456-02.png" alt="Setup Services list showing the DB2 service entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p457-01.png" alt="Manage Service Instances configuration screen for the DB2 service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p457-02.png" alt="Manage Service Actions menu showing Edit Component options with Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p458-01.png" alt="Manage Service Actions menu showing Edit Host options with Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — Onboard the next integration component with the same workflow: [Supporting IIB Component](supporting-iib-component.md).
