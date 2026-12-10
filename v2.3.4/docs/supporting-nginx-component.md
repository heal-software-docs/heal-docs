---
title: "Supporting NGINX Component"
description: "Onboard the NGINX web server or reverse proxy, setting the host SSH port and monitored Nginx port."
reading_time: 1
updated: "Jul 29, 2026"
updated_iso: "2026-07-29T06:43:29.547Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "0a1f512e-a676-4e95-895f-613b29a0d4f9"
---

Nginx is a web server / reverse proxy. HEAL monitors Nginx KPIs.

Follow below steps to support the Nginx component in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p411-01.png" alt="Setup Topology Manage screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p412-01.png" alt="Service Dependency Map - Hosts tab listing host instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Create host instances for the Nginx component. Select OS type as RHEL.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p412-02.png" alt="Add Host dialog with Nginx host instance attribute values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The **SshPort** attribute is the host's SSH port — set it to **22**. Do not put the Nginx web port here; the monitored Nginx port is configured in the **MonitorPort** attribute on the component instance (see step 6).

**5.** Select **Component Instances**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p413-01.png" alt="Service Dependency Map - Component Instances tab listing component instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create component instances for the Nginx component. Select type of the component as NGINX.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p413-02.png" alt="Add Component dialog with Nginx component instance attribute values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide value for the **MonitorPort** attribute as the port on which Nginx serves traffic (80 by default).

**7.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p414-01.png" alt="Agent screen listing agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p414-02.png" alt="Add Agent dialog for creating a Component Agent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** Map component agent to the Nginx host and component instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p415-01.png" alt="Setup Services list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p415-02.png" alt="Manage Service Instances with Actions menu showing Edit Component and Edit Host options including Map Agents" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p416-01.png" alt="Manage Service Instances with Map Agents option highlighted under Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Next** — See the KPIs HEAL collects for this technology in [Supported Technologies: Nginx](supported-technologies-nginx.md).
