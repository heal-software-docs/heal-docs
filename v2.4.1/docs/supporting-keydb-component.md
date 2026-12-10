---
title: "Supporting KeyDB Component"
description: "Onboard KeyDB by creating host and component instances and mapping an agent."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.434Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "580c32bf-7587-412c-abab-d8b6e6a39b78"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

Follow the steps below to support KeyDB component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p485-01.png" alt="HEAL Setup Topology Manage screen showing Import CSV File, SDM, Metrics, Categories, Forensics and Agents tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create an application and the services within that application for the KeyDB component.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p03ug_hil7zih3y.png" alt="SDM Applications and Services view for the KeyDB component" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p1oo0_0qhpf7ovu.png" alt="Create application and service dialog for the KeyDB component" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p5jy0_ipxjpmlch.png" alt="Service Dependency Map Hosts tab" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for the KeyDB component on the server where KeyDB is running.

Provide values for the mandatory attributes as shown in the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p3cmt_0yuz4ho6p.png" alt="Add Host dialog for the KeyDB server" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select **Component Instances**.

**7.** Click **Add**. Create component instances for the KeyDB component. Select the type of the component as **KeyDB**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p4t5z_u1n81sf4g.png" alt="Service Dependency Map Component Instances tab" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5p690e_7th67td5w.png" alt="Add Component dialog with component type KeyDB" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide values for the mandatory attributes as shown in the following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5paifi_me8443m17.png" alt="KeyDB component instance attributes: Monitor Port, SSL Mode and credentials" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

> Note: To monitor all required KeyDB ports, create a separate component instance for each port, similar to Redis monitoring.

While creating the KeyDB component instance, provide the required attributes based on the deployment mode.

If KeyDB is running in **NON\_SSL** mode, provide the following attributes:

-   **Monitor Port\*** — port on which the KeyDB instance is running.
-   **SSL Mode\*** — specify `NON_SSL` (case-insensitive).
-   **Username** — provide the username if authentication is enabled; otherwise, leave it blank.
-   **Password** — authentication password for the KeyDB instance.

If KeyDB is running in **SSL** mode, provide the following attributes:

-   **Monitor Port\*** — port on which the KeyDB instance is running.
-   **SSL Mode\*** — specify `SSL` (case-insensitive).
-   **CACerts** — path to the CA certificate used to verify the KeyDB server certificate.
-   **KeyDB Cert** — path to the client certificate used for SSL/TLS authentication.
-   **KeyDB Key** — path to the private key corresponding to the client certificate.
-   **Username** — provide the username if authentication is enabled; otherwise, leave it blank.
-   **Password** — authentication password for the KeyDB instance.

**8.** Create a Component Agent. Click the **Agent** tab and add a Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pbjln_k7lclrk50.png" alt="Agent tab in the Setup Topology Manage screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pbqb6_p9prdp0z6.png" alt="Add Agent dialog for the KeyDB Component Agent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Map the Component Agent to the KeyDB host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pciip_w7xk88645.png" alt="Setup Monitoring Manage screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pd761_dh77mh8ir.png" alt="Services list for the KeyDB application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pdeft_zkyv2ltut.png" alt="Manage Service instances for the KeyDB service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pdpkv_iouh36jsj.png" alt="Manage Service instances with the Map Agents action" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_ms5pdzn1_glqfbzmcw.png" alt="Map Agents For Component Instances dialog for the KeyDB component instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

---

**See also:** [KeyDB — Prerequisites &amp; Deployment](prereq-db-keydb.md) · [Viewing KeyDB KPIs](component-kpis-keydb.md) · [KeyDB (supported technology)](supported-technologies-keydb.md)
