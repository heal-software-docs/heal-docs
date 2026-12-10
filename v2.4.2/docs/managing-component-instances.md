---
title: "Managing Component Instances"
description: "Inspect service host and component mappings, verify metric collection, and review inherited or instance-specific threshold rules."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.501Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a09126bd-2c8e-4079-8433-8657eacc272d"
---

**HEAL UI**

Use the **Component Instances** page in Control Center to inspect a service's host and component mappings and open their metrics. Component and host metric thresholds are configured here through **Metric Details &gt; Set Threshold**. Check the selected account, service, instance and metric before changing a rule.

## Before you start {#before-you-start}

The application and service must exist in the intended account, and you need permission to inspect or configure the relevant service. Confirm the account selector, application mapping and environment. See [Managing Services](managing-services.md) and [Create and manage accounts](control-center-administration-guide-account.md) for those records.

## <span id="open-component-instances"></span>Open the service's component instances {#open-the-service-s-component-instances}

**Path:** Control Center &gt; Topology &gt; Services &gt; service Actions &gt; Component Instances.

1.  Open **Topology &gt; Services**.
2.  Find the service using **Search Service Name** and check its application and environment.
3.  Open the service's **Actions** menu and select **Component Instances**.
4.  Check the application, service, component instance and host in the row you intend to inspect.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-component-instances.png" alt="Current Control Center Component Instances list showing component instances and mapped hosts" style="max-width:100%;height:auto;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption>Check the component instance and mapped host in the selected service before opening Metric Details.</figcaption></figure>

When a required host or component mapping is missing, complete the appropriate setup or mapping task before configuring its metrics. The related procedures are listed below.

## <span id="open-metric-details"></span>Open host or component metrics {#open-host-or-component-metrics}

**Path:** Control Center &gt; Topology &gt; Services &gt; service Actions &gt; Component Instances &gt; instance Actions &gt; Metric Details &gt; Metrics.

1.  Open the required instance row's **Actions** menu. It has separate **Metric Details** entries in the component and host sections.
2.  Choose the host entry for a host KPI such as CPU Util, or the component entry for a component-specific KPI.
3.  On the Metrics page, check **Application** and **Service**. Select the particular host or component in **Instance** before opening a metric's Set Threshold dialog. For a host CPU rule, choose your target host; **HOST\_15** is the name used in the example, not a required name. Change an initial **All** selection to the intended instance.
4.  Search for the KPI and check its mapping and collection details, then open its **Actions &gt; Set Threshold** when a local rule is needed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/mlt-metrics-list.png" alt="Instance metrics list with Application, Service and Instance selectors, mapping, producer, collection interval and Actions" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Check the selected instance and collection details before configuring a metric.</figcaption></figure>

| Metric-list field | What to check |
| --- | --- |
| Metric Name / Metric Type | The intended KPI and metric type. |
| Metric Group / Attributes Discovered | Whether the KPI has separate group attributes that need rules. |
| Mapped To Instance | Whether the metric is mapped to the selected instance. |
| Producer | The data-collection source shown for the metric. |
| Collection Interval (min) | The expected interval for incoming readings and the interval group used by anomaly settings. |

## <span id="verify-instance-collection"></span>Verify incoming readings {#verify-incoming-readings}

Verify that the intended KPI is mapped and has recent readings at its expected collection interval. **Mapped To Instance** and **Producer** identify the configured metric and source; they are not proof of a recent reading. In [Data Collection](data-collection.md), check the intended instance and its last collection time. Then inspect that KPI's readings over a time range covering its collection interval; [Service Details Overview](viewing-service-details-what-you-can-do-here.md) describes the classic HEAL UI metric view.

| What is missing | What to check next |
| --- | --- |
| The target host is not discovered. | Use [Mapping Instances to System](mapping-instances-to-system.md) to check discovery. Confirm that Supervisor and the Discovery Agent are running on the target host before looking for its record again. |
| The host is known, but its component is absent from this service. | Check the account and service, then follow [Mapping Instances to System](mapping-instances-to-system.md) to review the component-to-service mapping. |
| The instance exists, but its collection agent is missing or inactive. | Review [Mapping Agents to Instances](mapping-agents-to-instances.md) and [Agent Status](agent-status.md). Use [Agent Heartbeat](agent-heartbeat.md) to check communication; a running process alone does not prove that data is reaching HEAL. |
| The mapping and agent look correct, but collection is stale or the KPI has no readings. | Check the instance's last collection time in [Data Collection](data-collection.md), then follow [Troubleshooting Missing Data in HEAL](reference-data-collection-issues-data-collection-issues.md). Confirm collection before retuning thresholds. |

Occurrence counts follow the KPI's collection interval. A one-minute or 30-minute KPI uses **Less than 1hr**; a one-hour or four-hour KPI uses **Greater than or equal to 1hr**. Check the correct group when reviewing Persistence and Suppression.

## <span id="instance-thresholds"></span>Review inherited rules before creating an override {#review-inherited-rules-before-creating-an-override}

The service's host and component rules are entered at **Control Center &gt; Monitoring &gt; Thresholds &gt; Component Based**. The **clusters** and **instances** rows configure separate evaluations within that service. A local metric rule here applies to the instance selected on the Metrics page; it does not change every metric on that instance.

The service's numeric threshold applies unless a saved instance/KPI configuration replaces it. When the service rule is suitable, leave the metric without a saved local override. Opening **Set Threshold** and leaving without saving does not create one, and a blank local configuration does not mean that monitoring is disabled.

To configure a different local rule, use the metric's **Actions &gt; Set Threshold**. Review Metric, Unit, Metric Group and Description, then complete the severity levels, Persistence, Suppression and threshold operation and values for the metric or group attribute. The saved local configuration replaces the complete service threshold and Persistence/Suppression rule for that metric and instance, or the group attribute it covers. Parent severity restrictions still apply.

**Reset** discards unsaved dialog edits. **Delete Threshold** removes the saved local rule and can restore the service rule. Closing Window and Max Data Breaks have no separate instance fields. Follow [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md) for the complete save, group-attribute and override-removal steps.

**Before saving live changes:** threshold edits can close affected open anomalies and restart violation tracking. Record the existing configuration and use [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) to plan the change. After saving, reopen the same metric and verify the intended rule with incoming readings.

## <span id="instance-setup-tasks"></span>Related host, instance and agent tasks {#related-host-instance-and-agent-tasks}

| Task | Procedure |
| --- | --- |
| Review or configure host records | [Managing Hosts](managing-hosts.md) |
| Add discovered hosts and map component instances to services | [Mapping Instances to System](mapping-instances-to-system.md) |
| Review instance attributes | [Instance Attributes](instances-attributes.md) |
| Map agents to host or component instances | [Mapping Agents to Instances](mapping-agents-to-instances.md) |
| Create and configure agent records | [Configuring Agents](configuring-agents.md) |
| Check collection status and incoming data | [Agent Status](agent-status.md), [Agent Heartbeat](agent-heartbeat.md) and [Data Collection](data-collection.md) |
