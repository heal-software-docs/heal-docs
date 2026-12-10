---
title: "Managing Services"
description: "Create services, verify application mappings and instances, and configure service monitoring and connections."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.530Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "e35752a1-7b85-438f-98f2-a36b27ad882d"
---

**HEAL UI**

A service links monitored host and component instances to the application setup. Create the service in the intended account, verify its application mapping and environment, then complete instance and agent setup before relying on monitoring results.

## Before you start {#before-you-start}

Confirm the account selector and your permission to change that account. Create or identify the application first; see [Managing Applications](managing-applications.md). Have the approved service name, application mapping, layer and environment ready. Account selection is covered in [Create and manage accounts](control-center-administration-guide-account.md).

## <span id="service-list"></span>Open and review services {#open-and-review-services}

**Path:** Control Center &gt; Topology &gt; Services &gt; List.

Select the **Services** card under Topology. Use **Search Service Name** to find the required service and check its application and environment before opening its actions.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-07-service-list.png" alt="Services List showing application mapping, component type, environment, connection counts and Actions" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Services for the selected account.</figcaption></figure>

| Column | What to check |
| --- | --- |
| Name / Application(s) | The service name and its application mapping. |
| Component Type | The component type shown for the service. |
| Environment | The environment assigned to the service. |
| Outbound(s) / Inbound(s) | Counts of outgoing and incoming service connections. |
| Created By / On | Who created the service and when. |
| Actions | Open **Component Instances** to inspect the mapped hosts and components. |

## <span id="create-service"></span>Create a service {#create-a-service}

**Path:** Control Center &gt; Topology &gt; Services &gt; Add.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-08-service-create.png" alt="Service creation form with name, identifier, applications, service type, layer and environment" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Service creation fields. An asterisk marks a required field.</figcaption></figure>

| Field | Required | What to enter |
| --- | --- | --- |
| Name | Yes | The approved service name. |
| Identifier | No | The agreed service identifier, when used. |
| Application(s) | Yes | The application mapping for the service. |
| Service Type | No | The service type from the available list, when used. |
| Layer | Yes | The layer assigned to the service. |
| Environment | Yes | The environment in which the service runs. |

1.  Check the account, then open the **Add** tab on **Services** to display the form.
2.  Enter the name and identifier where used, then select the required **Application(s)**.
3.  Complete **Service Type**, where used, and select **Layer** and **Environment**.
4.  Select the **Add** button to save. Return to **List** and verify the service name, application mapping and environment.

## <span id="service-instances"></span>Check the service's instances and incoming data {#check-the-service-s-instances-and-incoming-data}

1.  Find the service with **Search Service Name** and confirm its application and environment.
2.  Select **Actions &gt; Component Instances**. Check the application, service, component instance and host in the relevant row.
3.  Open the row's **Actions &gt; Metric Details** for the host or component you need to inspect.
4.  Select the required instance and KPI, then check its mapping, producer and collection interval. Confirm that readings arrive at the expected interval.

Follow [Managing Component Instances](managing-component-instances.md) for the metric-list checks and the related host, mapping and agent procedures. Creating a service record does not by itself mean that monitoring data is being collected.

## <span id="service-monitoring"></span>Configure service thresholds and anomaly settings {#configure-service-thresholds-and-anomaly-settings}

**Path:** Control Center &gt; Monitoring &gt; Thresholds.

Select Application, then Service. Check the selected service before editing **Availability Based**, **Component Based**, **Transaction Based** or **Anomaly Settings**.

A service starts with the applicable application anomaly settings. Numeric service thresholds and service-specific anomaly occurrence counts are entered separately on Monitoring Thresholds. An instance/KPI configuration can replace its service rule, so check for a saved local override when a service edit has no effect on one metric. Follow [Set KPI thresholds for a service](mltg-set-service-thresholds.md) for configuration and verification.

**Before saving live changes:** a threshold or anomaly-setting change closes affected open anomalies and starts tracking again. Use [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) to record the current settings and plan the change.

## <span id="service-connections"></span>Review service connections {#review-service-connections}

Use the service's inbound and outbound counts to identify the relationships to review, then follow [Managing Connections](managing-connections.md) to check or add the required source-to-destination pairs.
