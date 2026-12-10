---
title: "Supporting Apache ActiveMQ"
description: "Onboard Apache ActiveMQ by creating a component instance with JMX and broker details."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.892Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "320f85a1-7e22-40d6-985c-a115398162aa"
---

**Classic Control Center · SDM**

Follow the below steps to support the Apache ActiveMQ component in HEAL.

**1.** Create a Component Instance for the **Apache ActiveMQ** component.

**a.** Navigate to **Setup &gt; Topology** and then click **SDM.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p525-01.png" alt="Setup Topology page with SDM option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Navigate to Component Instance and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p525-02.png" alt="Component Instances tab with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Fill in the below fields in the “**Add Component**” pop-up.

-   Instance Name
-   Component Type as “**Apache ActiveMQ**”
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p526-01.png" alt="Add Component pop-up with Apache ActiveMQ component type" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the Attributes section,

-   Host Address
-   JMX PORT
-   Broker Name

**Note:** It is mandatory to provide **“Broker Name”** &amp; **JMX PORT**.

A single component instance to monitor is identified by the combination **Host Address + JMX PORT + Broker Name**.

**2.** Click **Save**.

**3.** Edit the **Apache ActiveMQ** component instance as below.

**a.** In the Component Instances page, navigate to the required instance and click the **⋮** icon.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p527-01.png" alt="Component Instances list with action icon highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** The below Edit Component Attributes pop-up is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p528-01.png" alt="Edit Component Attributes pop-up for an ActiveMQ instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Note:** It is mandatory to provide **“Broker Name”** &amp; **JMX PORT**.

**4.** Create the Host Instances for the Apache ActiveMQ Component.

**a.** Navigate to **Hosts** and then click **Add**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p528-02.png" alt="Hosts tab in Service Dependency Map with Add button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Fill in the below fields in the "**Add Host**" section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p530-01.png" alt="Add Host pop-up with fields for Instance Name, OS Type, OS Version, Application, Services, Environment" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Create the component agent.

**a.** Navigate to **Setup &gt; Topology** and then click **Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p530-02.png" alt="Setup Topology page with Agents option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Click **Add** and the below **Add Agent** pop-up appears.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p531-01.png" alt="Add Agent pop-up on the Agent page" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Fill the details in the **Add Agent** pop-up and click **Save**.

**6.** Map the Component Agent to the **Apache ActiveMQ** instances.

**a.** Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p531-02.png" alt="Setup Monitoring Services page navigation highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p532-01.png" alt="Setup Services list showing services with Name, Application(s), Type, Outbound(s), Inbound(s), Instance(s), Created By, and Created On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Navigate to **Instances** and then click **Map Agents**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p532-02.png" alt="Manage Service Instances tab with the Actions menu open showing Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**d.** Fill the details in the **Map Agents for Component Instances** pop-up and click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p533-01.png" alt="Map Agents For Component Instances pop-up with Agent Type and Agent fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Add the queue names as attributes to the **“Apache Queue”** group KPI.

**a.** In the Manage Service section, click the **⋮** icon and select **Group Values**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p533-02.png" alt="Manage Service Instances tab with the Actions menu open showing Group Values option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Add the required **Queue names** as attributes in the **Edit Component Group Values** section and click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p534-01.png" alt="Edit Component Group Values page with Apache Queue metric group showing Attributes, Display Name and Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — Onboard another integration component with the same workflow: [Supporting GemFire Locator](supporting-gemfire-locator.md).
