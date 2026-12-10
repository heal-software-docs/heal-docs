---
title: "Auto Discovery of Target Components: Introduction"
description: "Review discovered hosts, component instances and connections, then add and map the required records."
reading_time: 2
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.466Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "331c51da-8e6f-4d8b-a85c-26680fa858dc"
---

Auto Discovery (AD) discovers hosts, component instances and connections so that you can review the monitored topology. The Discovery Agent collects the records; administrators check them, add the required hosts and instances to the system, and map instances to the correct service.

## Before you start {#before-you-start}

-   Check the selected account and confirm that you have permission to manage its topology.
-   Create or identify the required [applications](managing-applications.md) and [services](managing-services.md) before mapping instances. Review existing records to avoid duplicates.
-   Confirm that the Supervisor and Discovery Agent are running on the target host. A topology record by itself does not confirm that metric data is being collected.

## What the Discovery Agent collects {#what-the-discovery-agent-collects}

The agent captures these details from target hosts:

-   Operating system, serial number and host name.
-   Running processes and their arguments.
-   Incoming and outgoing connections, including the source and destination IP addresses and ports.
-   Mount points and disk partitions.
-   Running Docker containers.
-   Processes using a port and any errors encountered during discovery.

## Open the discovery records {#open-the-discovery-records}

Open **Setup &gt; Topology &gt; SDM** and check the account selector. Choose the records you need to review.

| Record | What to check | Procedure |
| --- | --- | --- |
| **Hosts** | Host name, address, environment, discovered attributes and whether the host has been added to the system. | [Managing Hosts](managing-hosts.md) |
| **Component Instances** | Host, component, service mapping, instance status and access attributes. | [Managing Component Instances](managing-component-instances.md) |
| **Connections** | Source and destination services, direction and whether the record was discovered automatically or created manually. | [Managing Connections](managing-connections.md) |
| **Ignored Entities** | Hosts, processes or components excluded from discovery and whether any should be included again. | [Ignored Entities](ignored-entities.md) |

For host and component records, **Status** distinguishes an entity already added to the system from one discovered but not yet added. **Process** identifies manually created records as **Manual** and discovered records as **Auto**. Use the available filters to locate the required records.

## Add and map the required instances {#add-and-map-the-required-instances}

1.  Review the discovered host and component records against the intended application and service.
2.  Add the required host to the system, then map the component instance to the service. Follow [Mapping Instances to System](mapping-instances-to-system.md).
3.  Review the component and host access settings in [Instance Attributes](instances-attributes.md) and the component's setup procedure.
4.  Complete [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md) as required.
5.  Check [Agent Status](agent-status.md) and [Data Collection](data-collection.md) to confirm that the expected metrics are arriving.

Once the topology and data collection are correct, set the service rules as described in [Set KPI thresholds for a service](mltg-set-service-thresholds.md). If an instance metric needs its own configuration, see [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md).
