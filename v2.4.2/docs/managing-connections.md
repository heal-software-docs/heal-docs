---
title: "Managing Connections"
description: "Review and create source-to-destination service connections, then verify their direction and topology."
reading_time: 2
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.516Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "10f27c84-678d-49d4-8677-993f8802f37a"
---

**HEAL UI**

A connection records a source-to-destination relationship between services. Check the direction and existing records before adding a connection, then verify the saved service pair.

## Before you start {#before-you-start}

Confirm the account selector and your permission to change the topology. Both services must exist in the intended account; use [Managing Services](managing-services.md) to review them. See [Create and manage accounts](control-center-administration-guide-account.md) for account selection and [Control Center Overview](control-center-overview.md) for navigation.

## <span id="connection-list"></span>Review connections {#review-connections}

**Path:** Control Center &gt; Topology &gt; Connections &gt; List.

Select the **Connections** card under Topology. Review the source and destination of existing records before adding the required pair.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ncc-09-connections-list.png" alt="Connections List showing source and destination services, process and last-updated details" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Service connection list for the selected account.</figcaption></figure>

The **Source** and **Destination** identify the service relationship. The **Process** column distinguishes manually created connections from those found through discovery: **Manual** and **Auto**, respectively. Check the displayed last-updated details when reviewing an existing record.

## <span id="add-connection"></span>Add a connection {#add-a-connection}

**Path:** Control Center &gt; Topology &gt; Connections &gt; Add.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ncc-10-connection-add.png" alt="Connection Add form with Source and Destination service selectors" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Select the source service and its destination.</figcaption></figure>

1.  Confirm that both services belong to the intended account and that the required connection is not already listed.
2.  Open the **Add** tab on **Connections** to display the form.
3.  Select **Source**, then **Destination**.
4.  Check the service pair and select the **Add** button to save.
5.  Return to **List** and verify that the required source-to-destination pair appears.

## <span id="connection-direction"></span>Check direction and scope {#check-direction-and-scope}

Use the service names from your approved topology. Check a required reverse-direction relationship separately; a saved source-to-destination record covers one direction only. If both directions are required, verify each pair in List.

These connections describe service relationships in the topology. External connector credentials, endpoints and network port access use their respective configuration procedures.

## <span id="verify-connections"></span>Verify the related services {#verify-the-related-services}

Return to Services and review each service's **Outbound(s)** and **Inbound(s)** counts alongside the connection list. Check the source and destination account, application mapping and environment if the intended service is unavailable or the pair does not match the planned topology.

Continue with [Managing Component Instances](managing-component-instances.md) to inspect the services' monitored instances and metrics, or [Set KPI thresholds for a service](mltg-set-service-thresholds.md) to configure their monitoring rules.
