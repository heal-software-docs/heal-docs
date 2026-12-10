---
title: "Supporting FFDC Log Monitoring"
description: "Monitor WebSphere FFDC logs by setting the FFDC file path in the Source_File attribute over SSH."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.554Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "5f15a722-e987-4e92-9555-0be615cd1173"
---

**Classic Control Center · SDM**

Follow below steps to support FFDC Log Monitoring in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p439-01.png" alt="HEAL menu with SDM tile under Manage section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p439-02.png" alt="Service Dependency Map Hosts tab listing hosts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Websphere component.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p440-01.png" alt="Add Host dialog with mandatory attributes over the Hosts list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p440-02.png" alt="Service Dependency Map Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Websphere component. Select type of the component as Websphere.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p441-01.png" alt="Add Component dialog with mandatory attributes for Websphere component instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p441-02.png" alt="Add Component dialog showing Source_File and SSH port attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide log file path of FFDC in **Source\_File** attribute.

Example: Source\_File=/&lt;home\_path&gt;/appserver\_\*.@{D}\*.txt

SSH port is mandatory.

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p442-01.png" alt="Agent list page listing component agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p442-02.png" alt="Add Agent dialog for creating a component agent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the WebSphere host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p443-01.png" alt="Manage Service FFDC_SRV Instances with Actions menu showing Map Agents for Edit Component" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p443-02.png" alt="Manage Service FFDC_SRV Instances with Actions menu showing Map Agents for Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p444-01.png" alt="Map Agents For Component Instances FFDC_COMP1 dialog with ComponentAgent and FFDC_CA selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
