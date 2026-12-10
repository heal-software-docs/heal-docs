---
title: "Supporting MariaDB Component"
description: "Onboard MariaDB by creating host and component instances in SDM."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.187Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "f3ea32f6-0ee5-41ab-88b3-15c66f106ac9"
---

**Classic Control Center · SDM**

Follow below steps to support Maria DB component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p376-01.png" alt="Setup Topology Manage screen with Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p376-02.png" alt="Service Dependency Map Hosts list with Centos and RHEL hosts" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for Maria DB component. Select OS type as RHEL.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p377-01.png" alt="Add Host dialog with Instance Name, OS Type, OS Version and Attributes fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p377-02.png" alt="Service Dependency Map Component Instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for Maria DB component. Select type of the component as Maria DB.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p378-01.png" alt="Add Component dialog top portion" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p378-02.png" alt="Add Component dialog showing Attributes section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Add Component dialog with Attributes section.</figcaption></figure>

In **Attributes** section, provide following details.

Host Address – Provide IP address of the server where Maria DB component is running.  
User Name – Provide user name of the host where Maria DB component is running.  
Password – Provide password of the host where Maria DB component is running.  
Provide the monitor port.

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p379-01.png" alt="Agent list screen showing ComponentAgent entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p379-02.png" alt="Add Agent dialog with Name, Type and Data Communication fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Maria DB component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p380-01.png" alt="Setup Monitoring Manage screen with Applications and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p380-02.png" alt="Setup Services list with MariaDB-Svc-RHELv7.1 and v8.2" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p381-01.png" alt="Manage Service MariaDB-Svc-RHELv7.1 Instances configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p381-02.png" alt="Manage Service Instances with Actions context menu showing Map Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p382-01.png" alt="Map Agents For Component Instances dialog with Agent Type and Agent fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
