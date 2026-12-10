---
title: "Supporting IIB Component"
description: "Onboard IIB by creating a component instance with host address, username, and the IIB node name."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.259Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "bc95cbbb-df86-47f6-bd30-ece190e937cc"
---

**Classic Control Center · SDM**

Follow below steps to support IIB component in HEAL.

**1.** Navigation as follows.

<div class="admonition info"><p class="admonition-title">Note</p><p>Monitoring an <strong>IIB Connector</strong> instead? See <a href="../supporting-iib-connector/">Supporting IIB Connector</a> for its own onboarding steps.</p></div>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p352-01.png" alt="HEAL Setup Monitoring navigation showing Manage tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create component instances for IIB component. Select type of the component as IIB.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p352-02.png" alt="Service Dependency Map - Component Instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p353-01.png" alt="Add Component dialog with component fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p353-02.png" alt="Add Component dialog with type set to IIB" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In **Attributes** section, provide following details.

Host Address - Provide IP address of the server where IIB component is running.

User Name – Provide user name of the host where IIB component is running.

IIB node name - IIB can have multiple nodes. Provide name of the IIB node which you need to monitor.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p354-01.png" alt="Component Instances list showing IIB_Comp2 and IIB_comp1 added to system" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Create component agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p354-02.png" alt="Agent list showing IIB_Comp, NoOpAgent, A1_CompAgent and A1_PSAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p355-01.png" alt="Add Agent dialog with Name, Type, Host Address, Service and Data Communication (GRPC) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Map component agent to the IIB component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p355-02.png" alt="HEAL Setup Monitoring Manage tiles with 1 Application and 1 Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p356-01.png" alt="Setup Services list showing IIB service of type Message Broker" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p356-02.png" alt="Manage Service - IIB showing Instances IIB_comp1 and IIB_Comp2" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p357-01.png" alt="Manage Service - IIB with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p357-02.png" alt="Map Agents For Component Instances - IIB_comp1 dialog with Agent Type ComponentAgent and Agent IIB_Comp" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
