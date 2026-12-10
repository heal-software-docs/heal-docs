---
title: "Supporting Cloudant DB Component"
description: "Create host and component instances to monitor Cloudant DB in HEAL."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.885Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "aa1e9834-a606-4351-b07f-3a6d288a2c72"
---

**Classic Control Center · SDM**

Follow below steps to support Cloudant DB component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p431-01.png" alt="Configuration screenshot"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style=" text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p431-02.png" alt="Service Dependency Map Hosts tab listing Host_Instance-Rhel and NGINX-Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Cloudant DB component.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p432-01.png" alt="Add Host panel showing Instance Name, OS Type RHEL, OS Version 7.x, Application Cloudant, Services Cloudant_DB, Environment NA, HostAddress, SshPort, HostUsername fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p432-02.png" alt="Add Host panel showing Services, Environment, HostAddress, SshPort, HostUsername, HostPassword, Description, fis_path, Threshold_Percentage fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide host address, user name, password, and port for the server where you deployed Cloudant DB component.

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p433-01.png" alt="Service Dependency Map Component Instances tab listing Comp_Instance-Cloudant and NGINX-Comp" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Cloudant DB component. Select type of the component as CLOUDANT.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p433-02.png" alt="Add Component panel showing Instance Name, Component Type CLOUDANT, Component Version 1.1, Application Cloudant, Services Cloudant_DB, Environment NA, HostAddress, MonitorPort, Username, Protocol fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p434-01.png" alt="Add Component panel showing Application, Services, Environment, HostAddress, MonitorPort, Username, Protocol, Password, and cloudant_node_name fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide value for Cloudant node name attribute.

Provide the port number in MonitorPort box. It should be the same port which you mentioned while deploying Cloudant DB component in the server.

Provide the user name and password for accessing the Cloudant DB component.

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p434-02.png" alt="Agent list screen showing ComponentAgent_181, NoOpAgent, SNMP-CA, and A1_PSAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p435-01.png" alt="Add Agent panel showing Name, Type ComponentAgent, Host Address, Service, Description, Identifier, Mode MONITOR/IDLE, and Data Communication (GRPC) Host Address and Port fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Cloudant DB host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p435-02.png" alt="Configuration screenshot"></figure>

<figure style=" text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p436-01.png" alt="Setup Services screen listing Cloudant_DB (Database Server) and nginx (Web Server)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p436-02.png" alt="Manage Service - Cloudant_DB screen showing Instances with Comp_Instance-Cloudant mapped to Host_Instance-Rhel" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p437-01.png" alt="Manage Service - Cloudant_DB Actions menu showing Edit Component options Attributes, Metric Details, Group Values, Forensics, Map Agents and Edit Host options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p437-02.png" alt="Manage Service - Cloudant_DB Actions menu showing Edit Host options with Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p438-01.png" alt="Map Agents For Component Instances - Comp_Instance-Cloudant dialog with Agent Type ComponentAgent and Agent ComponentAgent_181" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p438-02.png" alt="Map Agents For Host Instances - Host_Instance-Rhel dialog with Agent Type ComponentAgent and Agent ComponentAgent_181" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
