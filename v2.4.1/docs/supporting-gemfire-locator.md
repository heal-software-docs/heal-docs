---
title: "Supporting GemFire Locator"
description: "Onboard the GemFire Locator role as its own component instance using host address and JMX settings."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.379Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "57b0e640-dbe3-44df-a36b-1a9ffad7f841"
---

**Classic Control Center · SDM**

Follow the below steps to support the GemFire Locator component in HEAL.

**GemFire Locator vs. Server:** A **Locator** directs clients to the GemFire Servers that hold the data and tracks cluster membership, whereas a **Server** is the cache member that stores and serves the data. Onboard each role as its own component instance.

**1.** Create a Component Instance for the **GemFire Locator** component.

**a.** Navigate to **Setup &gt; Topology** and then click **SDM**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p535-01.png" alt="Setup Topology page showing Manage tile with Import CSV File and SDM options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Navigate to Component Instance and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p535-02.png" alt="Service Dependency Map showing Component Instances tab with list of GemFire instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Fill in the below fields in the “**Add Component**” pop-up.

-   Instance Name
-   Component Type as “**GemFire Locator**”
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p536-01.png" alt="Add Component pop-up showing Instance Name, Component Type, Version, Application, Services, Environment and Attributes fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the Attributes section,

-   Host Address
-   JMX PORT

**2.** Create the Host Instances for the GemFire Locator Component.

**a.** Navigate to **Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p536-02.png" alt="Service Dependency Map Hosts tab showing host instances list with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Fill in the below fields in the **"Add Host"** section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

**3.** Create the component agent.

**a.** Navigate to **Setup &gt; Topology** and then click **Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p537-01.png" alt="Setup Topology page showing Manage tile with Agents option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Click **Add** and the below **Add Agent** pop-up appears.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p537-02.png" alt="Add Agent pop-up showing Name, Type, Host Address, Service, Description, Identifier, Mode, Data Sources and Data Communication fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Fill the details in the **Add Agent** pop-up and click **Save**.

**4.** Map the Component Agent to the **GemFire Locator** instances.

**a.** Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p538-01.png" alt="Setup Monitoring page showing Manage tile with Application and Services options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p538-02.png" alt="Setup Services list showing GemFire_Locator and GemFire_Server entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p538-03.png" alt="Manage Service GemFire_Locator Instances view showing actions menu with Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**d.** Fill in the details in the **Map Agents for Component Instances** pop-up and click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p539-01.png" alt="Map Agents For Component Instances pop-up showing Agent Type and Agent fields with Add, Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — Onboard the matching data-tier role: [Supporting GemFire Server](supporting-gemfire-server.md).
