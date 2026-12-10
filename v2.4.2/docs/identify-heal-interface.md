---
title: "Identify your HEAL interface"
description: "Recognize the New HEAL UI, classic HEAL interface and classic Control Center, then choose the procedure for your task."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.572Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "730516f0-f778-4575-bd9d-869b78ea3f3e"
---

HEAL is progressively bringing monitoring and administration into one interface. During the transition, different tasks in the same deployment can use different screens. Identify the screen for the task you are doing, then follow its matching procedure.

These examples show existing documented layouts. Colors, available menus and fields can vary with your installed release, configuration and access.

## HEAL UI with left navigation {#heal-ui-with-left-navigation}

The left navigation provides Dashboard, Observability, Incidents, Ai Analysis, Command Center and Control Center. In documentation, this is also called the **new HEAL UI**; earlier documents use **HEAL UI 2.x**.

<figure><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ui2x_p011_01.png" alt="HEAL left navigation with Observability expanded to Applications and Transaction Monitoring" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Layout example: Observability opens Applications and Transaction Monitoring from the left navigation.</figcaption></figure>

Start with [Touring the HEAL UI](heal-ui-2-x-guide.md). For a specific task, use [Check application health](application-health-across-interfaces.md), [Investigate incidents and signals](incidents-and-signals-across-interfaces.md) or [Investigate a transaction](user-guide-transaction-monitoring.md).

## Classic HEAL UI {#classic-heal-ui}

The classic monitoring interface has top tabs named **Services**, **Signals**, **ML Insights** and **Reports**. Its procedures remain relevant wherever your deployment still uses those screens.

<figure><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_84809b3f2c_3302976b2d1b.png" alt="Classic HEAL dashboard with Services, Signals, ML Insights and Reports across the top" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Historical layout example: use the top-tab arrangement to identify this interface. The Severe/Default labels in this capture are historical; they are not the current Low/Warning/Critical severity reference.</figcaption></figure>

See [Classic HEAL navigation](navigating-to-the-heal-ui.md). Read the labels and legends on your screen; application colors and signal severity describe different things.

## Administration in the HEAL UI {#administration-in-the-heal-ui}

When the left navigation includes **Control Center**, opening it shows administration areas such as **System Settings**, **Topology** and **Monitoring**. This is the Control Center inside the HEAL interface.

<figure><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-07.png" alt="Control Center in HEAL left navigation showing System Settings, Topology and Monitoring" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Layout example: Control Center in the HEAL interface. Administration actions depend on your assigned access.</figcaption></figure>

Use [Control Center Overview](control-center-overview.md) to find account, topology and threshold configuration. The Administration Guide covers administration work even when its screen is inside the same HEAL UI used by operators.

## Classic Control Center screens {#classic-control-center-screens}

Some retained administration procedures use classic setup pages. For example, the documented maintenance procedure uses a **Setup Services** page with a service **Actions** menu.

<figure><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-04.png" alt="Setup Services page with the service Actions menu showing Set Maintenance and Set Adhoc Maintenance" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Example of a retained classic administration screen. Its presence does not establish where other administration tasks are available.</figcaption></figure>

## Choose the route for this task {#choose-the-route-for-this-task}

1.  Open the task in the User Guide or Administration Guide and read its interface and route information.
2.  Use the approved HEAL or Control Center address provided for your deployment. A port or URL copied from an example may differ from your installation.
3.  If a task still uses a classic screen, follow its classic procedure. Keep the application or account, affected service, time range and time zone consistent when continuing an investigation across screens.
4.  If the expected menu is missing, confirm the installed release, enabled module and your access with your administrator. A missing menu alone does not show that the task has been removed.

Use [Where to perform HEAL tasks](new-ui-what-lives-where.md) for the task map. Interface labels describe documented procedures; they do not promise that every feature has migrated.
