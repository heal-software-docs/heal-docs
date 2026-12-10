---
title: "Control Center Overview"
description: "Find account, application, service, instance, threshold and roll-up job tasks in the Control Center."
reading_time: 4
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.500Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "2983e0bf-03db-4043-9a6f-fda5969dc95a"
---

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Administration during the UI transition.</strong> The account, application, service, connection and threshold paths below start in the <strong>new HEAL UI</strong>. Supporting tasks such as agent setup, collection settings, notification delivery and maintenance still have <strong>Classic Control Center</strong> procedures in this guide. Follow each task's interface label and navigation; completing one workflow can require switching interfaces. A procedure written for one interface may not have an equivalent in another installed build.</p></div>

The Control Center is where you create accounts, describe your application topology, and configure thresholds and anomaly settings. It includes both the service rules for component and host metrics and the metric overrides for particular component or host instances. Use the task pages in the Administration Guide to configure each part of the monitoring setup.

**Two Control Centers while HEAL migrates.** This overview describes the new Control Center, which is part of the new HEAL UI at `https://<HEAL_IP>:9998/heal-ui/`. The classic Control Center at `https://<HEAL_IP>:9998/heal-controlcenter/`, with its Admin, Setup and Health tabs, is still used for tasks that have not moved yet, such as users, audit, license, agents, maintenance windows and collection-interval edits. See [Find a task during the HEAL UI transition](new-ui-what-lives-where.md).

## Before you start {#before-you-start}

Sign in using the address provided for your deployment, with permission to change the intended account, application or service. Have the approved topology details, monitoring values and collection intervals ready. HEAL and the data-collection services must be running.

## Open the required area {#open-the-required-area}

1.  Select **Control Center** in the left navigation rail. Hover over an icon to read its label.
2.  Choose **System Settings**, **Topology** or **Monitoring**.
3.  Check the account selector at the upper right before editing. Use the breadcrumb to confirm your location.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-01-system-settings.png" alt="Control Center System Settings with the Accounts card" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"></figure>

| Area | Use it for | Procedure |
| --- | --- | --- |
| **System Settings &gt; Accounts** | Account identity, allowed severity levels and closure counts. | [Create and manage accounts](control-center-administration-guide-account.md) |
| **Topology &gt; Applications** | Applications and application anomaly settings. | [Managing Applications](managing-applications.md) |
| **Topology &gt; Services** | Services and their application mappings. | [Managing Services](managing-services.md) |
| **Topology &gt; Services &gt; service Actions &gt; Component Instances** | Inspect component instances and their mapped hosts; open the appropriate Metric Details entry. | [Managing Component Instances](managing-component-instances.md) |
| **Component Instances &gt; instance Actions &gt; Metric Details &gt; Metrics &gt; metric Actions &gt; Set Threshold** | After selecting the required Instance, configure its metric or group-attribute threshold override. | [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md) |
| **Topology &gt; Connections** | Directional source-to-destination service relationships. | [Managing Connections](managing-connections.md) |
| **Monitoring &gt; Thresholds** | Service availability and transaction rules, component/host rules with separate cluster and instance evaluation rows, and service anomaly settings. | [Set KPI thresholds for a service](mltg-set-service-thresholds.md) |
| **Classic Control Center: Setup &gt; Scheduler** and **Setup &gt; Jobs** | View and modify the roll-up schedulers, see the failed roll-up jobs and their failure reasons, and retrigger failed jobs. | [Monitor and Retrigger Roll-Up Jobs](monitor-and-retrigger-roll-up-jobs.md) |

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-04-topology.png" alt="Control Center Topology with Applications, Services and Connections cards" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"></figure>

## Follow the configuration order {#follow-the-configuration-order}

1.  Create or identify the [account](control-center-administration-guide-account.md). Review existing records to avoid duplicates.
2.  Create the [applications](managing-applications.md) and [services](managing-services.md).
3.  Complete [host setup](managing-hosts.md), [component-instance mapping](managing-component-instances.md), [agent configuration](configuring-agents.md) and [agent mapping](mapping-agents-to-instances.md). Confirm incoming readings and collection intervals.
4.  Verify the required [service connections](managing-connections.md).
5.  Configure the service thresholds and applicable anomaly settings. Create [instance/KPI overrides](mltg-set-instance-kpi-threshold.md) only where the service rule does not meet the requirement.
6.  Reopen every edited record, check the saved values, then use [the MLT validation procedure](mltg-check-anomalies.md) to compare readings with events and anomaly closure.

## Confirm the scope of every change {#confirm-the-scope-of-every-change}

On **Monitoring &gt; Thresholds &gt; Component Based**, **Level** identifies **clusters** or **instances** evaluation within the selected service. To change one metric for a particular instance, open its Metrics page through Topology and choose that host or component in the **Instance** filter before selecting **Set Threshold**. Without a saved local override, the applicable service rule continues to apply.

The account, Application and Service selectors choose what you are editing. Select them from left to right; changing an earlier selector can reset later selections.

The title **Set Threshold** can identify an application anomaly-settings dialog or a metric threshold dialog. Check the entity and fields before editing. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) for the field ownership and inheritance rules.

## Read severity and occurrence values {#read-severity-and-occurrence-values}

**Low**, **Warning** and **Critical** are breach severities. Low is not Normal, and a blue selection highlight does not identify the severity. Use the labels and [severity color key](mltg-about-multi-level-thresholds.md#threshold-levels) together.

Persistence, Suppression, Closing Window and Max Data Breaks count collection occurrences. Values in screenshots are examples, not product defaults. Review the installed values and use the counts approved for the deployment.

## Plan changes to active monitoring {#plan-changes-to-active-monitoring}

Saving a threshold or anomaly-setting change closes the open anomalies governed by that scope and restarts tracking. Record the current settings, choose the smallest scope that meets the requirement, and verify readings and timelines after saving. A configuration-driven closure does not prove recovery.

Host and agent access, user administration, notification setup, metric collection, forensics and maintenance have their own procedures in this guide. Follow those procedures for the required task.
