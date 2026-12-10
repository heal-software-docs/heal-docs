---
title: "Supporting SUSE Linux Host"
description: "Onboard a SUSE Linux host by creating host instances and mapping a component agent to them."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.862Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "0b72fca8-4ca1-417e-921c-501ed7546987"
---

**Classic Control Center · SDM** · Create [applications](managing-applications.md) and [services](managing-services.md) in HEAL UI before the discovery and mapping steps.

## Supporting SUSE Linux Host {#supporting-suse-linux-host}

Follow below steps to support SUSE Linux host in HEAL.

**1.** Navigation as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p471-01.png" alt="Setup Topology Manage screen with Import CSV File and SDM tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **SDM**.

**3.** Create application and services in that application for SUSE Linux.

**4.** Select **Hosts**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p471-02.png" alt="Service Dependency Map Hosts tab listing SuseLinux_HostInstance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Add**. Create host instances for SUSE Linux on the server where SUSE Linux is running.

Provide values for the mandatory attributes as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p472-01.png" alt="Add Host dialog with Instance Name, OS Type, OS Version, Application, Services and Environment fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p472-02.png" alt="Add Host dialog OS Type dropdown listing AIX, CentOS, HP-UX, RHEL, SOLARIS, Suse Linux, Ubuntu, WINDOWS" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p473-01.png" alt="Add Host dialog with Suse Linux OS Type, 12.x OS Version and Attributes section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Create Component Agent.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p473-02.png" alt="Agent list screen showing A1_CompAgent, A1_PSAgent, ComponentAgent_SL and NoOpAgent" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p474-01.png" alt="Add Agent dialog with Name, Type, Host Address, Service, Description, Identifier, Mode and Data Communication (GRPC) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Map component agent to SUSE Linux host instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p474-02.png" alt="Setup Monitoring Manage screen with 1 Application and 1 Service tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p475-01.png" alt="Setup Services screen listing SL_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p475-02.png" alt="Manage Service - SL_Service Instances showing SuseLinux_HostInstance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p476-01.png" alt="Manage Service - SL_Service instance Actions menu with Map Agents option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p476-02.png" alt="Map Agents For Host Instances - SuseLinux_HostInstance dialog with ComponentAgent and ComponentAgent_SL selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
