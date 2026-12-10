---
title: "Viewing HEAL Platform Health"
description: "Monitor HEAL's own services through the self-monitoring account."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.153Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "eccf3a7e-b4fd-49cd-b9c4-87a20f9d2573"
---

**Classic HEAL UI** · Select your HEAL self-monitoring account.

HEAL monitors its own platform the same way it monitors your applications. The platform's services, agents, and datastores run as a self-monitored application inside a dedicated **HEAL self-monitoring account**, and their KPIs let you keep HEAL itself healthy and catch problems with collection, detection, or notification before they affect your dashboards.

Use HEAL Health KPIs to answer questions like: are agents delivering data, is the detection pipeline keeping up, and are notifications going out?

**Prerequisite.** Self-monitoring is turned on by an administrator during installation. If the HEAL self-monitoring account does not appear in the account picker, ask your administrator to confirm both your access and the self-monitoring setup.

## Open the HEAL Health dashboard {#open-the-heal-health-dashboard}

1.  Log in to the HEAL UI. See [Accessing HEAL UI](accessing-heal-ui.md).
2.  In the account picker, select the **HEAL self-monitoring account**, then go to **Services &gt; Applications**.
3.  Click the HEAL platform application pod to open its Service Dependency Map (SDM).

For the selected duration, the overview shows inbound data, the SDM with each service's current condition, outbound data, and any open **Problem** and **Early Warning** signals.

![HEAL self-monitoring services overview with SDM](https://docs.healsoftware.ai/v2.4.2/assets/media/id_c8d32f25af_d1ea7e2134ad.png)

Click any HEAL service to open its summary, then click any KPI to see its graph over time.

![HEAL service KPI graph](https://docs.healsoftware.ai/v2.4.2/assets/media/id_301e7d4421_2e418c314514.png)

## Use the Platform References {#use-the-platform-references}

Services and KPI names vary by installed release and licensed modules. Use [HEAL Services Overview](heal-services-heal-services-overview.md) as the source of record for service purposes. For thresholds on HEAL's own modules, see [Set KPI thresholds for a service](mltg-set-service-thresholds.md#heal-modules).

Next

-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
-   [Viewing Availability KPI](viewing-availability-kpi.md) — instance availability over time.
-   [Viewing Forensics](viewing-forensics.md) — event-level forensics data.
