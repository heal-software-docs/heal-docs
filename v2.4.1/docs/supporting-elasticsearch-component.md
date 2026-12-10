---
title: "Supporting Elasticsearch Component"
description: "Create host and component instances to monitor Elasticsearch (OpenSearch) in HEAL."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.343Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "1cd4411c-42cf-434b-bf36-f3e63558d820"
---

**Classic Control Center · SDM**

Follow below steps to support Elasticsearch component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p459-01.png" alt="HEAL Topology Setup page showing Manage tile with Import CSV File, SDM, 1164 Metrics, ITS Categories, 12 Forensics and 5 Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p459-02.png" alt="Service Dependency Map Hosts tab listing hosts with Host Name, Host Address, Environment, Discovered Entities, Status, Process, Applications, Services, Last Updated Time, Discovery Logs and Actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Elasticsearch component on the server where Elasticsearch (Opensearch) is running.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p460-01.png" alt="Add Host dialog over the Service Dependency Map Hosts list with fields for host attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p460-02.png" alt="Service Dependency Map Component Instances tab listing component instances with Host Name, Instance Name, Instance Identifier, Component, Service, Port, Status, Process and Last Updated Time" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Elasticsearch component. Select type of the component as Elasticsearch.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p461-01.png" alt="Add Component dialog with Instance Name, Component Type ElasticSearch, Component Version 7.x, Application TEST_ES, Service ElasticSearch_SRV, Environment NA and Attributes HostAddress, MonitorPort, Username, Password fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p461-02.png" alt="Add Component dialog scrolled showing Component Version, Application, Service, Environment, Attributes HostAddress, MonitorPort, Username, Password and Protocol fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p462-01.png" alt="Agent listing page showing agents with Name, Type, Mode, Host Address, Host OS, Last Modified By and Last Modified On" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p462-02.png" alt="Add Agent dialog with Name, Type ComponentAgent, Service, Host Address, Description, Identifier, Mode MONITOR/IDLE, Data Communication (GRPC) Host Address and Port, and Advanced Settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Elasticsearch host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p463-01.png" alt="Manage Service - ElasticSearch_SRV Instances page with Actions menu open showing Edit Component options (Attributes, Metric Details, Group Values, Forensics, Map Agents) and Edit Host options (Attributes, Metric Details, Group Values, Forensics, Map Agents) with Edit Component Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p463-02.png" alt="Map Agents For Component Instances - Elastic_Instance dialog with note 'If multiple instances are selected &amp; the agents are different, then empty value will be shown', Agent Type ComponentAgent and Agent CA_Elastic" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p464-01.png" alt="Manage Service - ElasticSearch_SRV Instances page with Actions menu open showing Edit Host Map Agents highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
