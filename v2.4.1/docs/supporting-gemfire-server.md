---
title: "Supporting GemFire Server"
description: "Onboard the GemFire Server cache role as its own component instance, separate from the Locator."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.861Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d4eae3c1-4e43-472c-a1fb-ea28497a6ce3"
---

**Classic Control Center · SDM**

Follow the below steps to support the GemFire Server component in HEAL.

**GemFire Server vs. Locator:** A **Server** is the cache member that stores and serves the data, whereas a **Locator** directs clients to the available Servers and tracks cluster membership. Onboard each role as its own component instance. To onboard the Locator, see [Supporting GemFire Locator](supporting-gemfire-locator.md).

**1.** Create a Component Instance for the **GemFire Server** component.

**a.** Navigate to **Setup &gt; Topology** and then click **SDM**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p535-01.png" alt="Setup Topology page with Manage tile showing Import CSV File and SDM options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Navigate to Component Instance and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p535-02.png" alt="Service Dependency Map Component Instances tab with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Fill in the below fields in the “**Add Component**” pop-up.

-   Instance Name
-   Component Type as “**GemFire Server**”
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p536-01.png" alt="Add Component pop-up with fields for Instance Name, Component Type, Version, Application, Service, Environment and Attributes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the Attributes section,

-   Host Address
-   JMX PORT

**2.** Create the Host Instances for the GemFire Server Component.

**a.** Navigate to **Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p536-02.png" alt="Service Dependency Map Hosts tab with Add button and host instances list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Fill in the below fields in the "**Add Host**" section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

**3.** Create the component agent.

**a.** Navigate to **Setup &gt; Topology** and then click **Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p537-01.png" alt="Setup Topology page with Agents tile highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Click **Add** and the below **Add Agent** pop-up appears.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p537-02.png" alt="Add Agent pop-up with Name, Type, Host Address, Service, Description, Identifier, Mode, Data Sources and Data Communication fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Fill the details in the **Add Agent** pop-up and click **Save**.

**4.** Map the Component Agent to the **GemFire Server** instances.

**a.** Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p538-01.png" alt="Setup Monitoring page with Manage tile showing 1 Application and 2 Services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p543-02.png" alt="Setup Services page with GemFire_Locator and GemFire_Server services listed; GemFire_Server highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p543-03.png" alt="Manage Service - GemFire_Server Instances view with Actions menu showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**d.** Fill in the details in the **Map Agents for Component Instances** pop-up and click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p544-01.png" alt="Map Agents For Component Instances pop-up for a GemFire Server instance with Agent Type and Agent fields and Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — Onboard the next integration component: [Supporting IPCQ Component](supporting-ipcq-component.md).
