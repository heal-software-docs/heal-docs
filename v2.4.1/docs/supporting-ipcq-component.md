---
title: "Supporting IPCQ Component"
description: "Onboard IPCQ by creating its component instance, host instances, and a mapped component agent."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.086Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "e8e872e2-7648-4d35-862f-f02c4a973198"
---

**Classic Control Center · SDM**

Follow the below steps to support the IPCQ component in HEAL.

**1.** Create a Component Instance for the **IPCQ** component.

**a.** Navigate to **Setup &gt; Topology** and then click **SDM**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p545-01.png" alt="Setup Topology screen with SDM option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Navigate to Component Instance and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p545-02.png" alt="Component Instance list with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Fill in the below fields in the "**Add Component**" pop-up.

-   Instance Name
-   Component Type as "**IPCQ**"
-   Component Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p546-01.png" alt="Add Component pop-up with fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Create the Host Instances for the IPCQ Component.

**a.** Navigate to **Hosts** and then click **Add.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p546-02.png" alt="Hosts list with Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Fill in the below fields in the "**Add Host**" section.

-   Instance Name
-   OS Type
-   OS Version
-   Application
-   Services
-   Environment

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p547-01.png" alt="Add Host pop-up with fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Create the component agent.

**a.** Navigate to **Setup &gt; Topology** and then click **Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p547-02.png" alt="Setup Topology screen with Agents option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Click **Add** and the below **Add Agent** pop-up appears.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p548-01.png" alt="Add Agent pop-up with fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Fill the details in the **Add Agent** pop-up and click **Save**.

**4.** Map the Component Agent to the **IPCQ** instances.

**a.** Navigate to **Setup &gt; Monitoring &gt; Services.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p548-02.png" alt="Setup Monitoring Services navigation" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Choose the instance to map.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p549-01.png" alt="Manage Service screen with instance selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** In the Manage Service screen, navigate to **Instances** and then click **Map Agents.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p549-02.png" alt="Instances screen with Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**d.** Fill in the details in the **Map Agents for Component Instances** pop-up and click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p549-03.png" alt="Map Agents for Component Instances pop-up" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Configure the KPI group attributes.

The IPCQ KPIs are mapped at both the Host and the component level. By default, configure the required KPI group attributes at the component instance level.

**Note:** To monitor at the Host level instead, configure the required KPI group attributes at the HOST level using the same steps under **Host level** below.

### i. Component level {#i-component-level}

**a.** In the **Manage Service** screen, navigate to **Instance &gt; Actions &gt; Group Values** (under **Edit Component**).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p550-01.png" alt="Manage Service Instance Actions Group Values under Edit Component" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** The Edit Component Group Values screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p550-02.png" alt="Edit Component Group Values screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Click the required Metric Group and enter the below details:

-   **Attributes** — enter the attributes to be collected for the metric group.
-   **Display Name** — enter the name to be shown for each attribute.
-   **Data Collection** — click the toggle button to **On** to start collecting the data.

**d.** Click **Save**.

### ii. Host level {#ii-host-level}

**a.** In the **Manage Service** screen, navigate to **Instance &gt; Actions &gt; Group Values** (under **Edit Host**).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p551-01.png" alt="Manage Service Instance Actions Group Values under Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** The Edit Host Group Values screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p551-02.png" alt="Edit Host Group Values screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**c.** Click the required Metric Group and enter the below details:

-   **Attributes** — enter the attributes to be collected for the metric group.
-   **Display Name** — enter the name to be shown for each attribute.
-   **Data Collection** — click the toggle button to **On** to start collecting the data.

**d.** Click **Save**.

**Next** — With the component onboarded, configure and deploy its collection agents: [Configuring Agents](configuring-agents.md).
