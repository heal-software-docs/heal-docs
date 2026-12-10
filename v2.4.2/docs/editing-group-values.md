---
title: "Editing Group Values"
description: "Configure group KPI attribute thresholds and ALL fallback, and manage collection attributes, Config/File Watch values and crontab paths."
reading_time: 5
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:17:31.718Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0b7d0104-fb6a-4f77-a2a2-c1ec29da259f"
---

A group KPI reports several attributes, such as disk utilization for several mount points. **Group Values** controls which collection attributes exist on a host or component instance and whether data is collected for them. **Set Threshold** in Control Center controls the threshold rules applied to those attributes.

| Task | Procedure |
| --- | --- |
| Set one service-level threshold for a group KPI | **Control Center &gt; Monitoring &gt; Thresholds &gt; Component Based**. A service-level group KPI rule applies to its attributes unless a narrower override applies. |
| Set attribute-specific thresholds or an ALL fallback | [Control Center: the metric's Set Threshold dialog](#configure-group-kpi-thresholds). |
| Add, modify or delete collection attributes, change data collection, or edit Config/File Watch values | [Group Values in the Setup collection editor](#collection-group-values). |

## Configure group KPI thresholds {#configure-group-kpi-thresholds}

1.  Open **Control Center &gt; Topology &gt; Services**. In the service's three-dot **Actions** menu, select **Component Instances**.
2.  In the required instance's **Actions** menu, select **Metric Details** under **Edit Components** for a component KPI, or the entry under **Edit Hosts** for a host KPI. See [the component and host metric navigation steps](editing-kpi-metric-details.md#instance-thresholds).
3.  Confirm the application and service. In **Instance**, select the particular host or component instance whose group KPI you need to configure; change **All** to the intended instance before continuing. Find the group KPI, open its row's **Actions** menu, and select **Set Threshold**.
4.  Choose an attribute and select the plus button to add its threshold block. The panel may already contain an **Attribute Value ALL** block; review its levels and values first. If no ALL block is present, add **ALL** when you need a fallback for attributes without an explicit block.
5.  For each block, enable the required severity levels and review all four rows: **Severity**, **Persistence**, **Suppression** and **Threshold Value**. The threshold operation and value are below the two counters.
6.  Select **Save** and reopen the dialog to confirm the saved blocks.

An explicit attribute block applies to that attribute and takes precedence over **ALL**. **ALL** supplies the fallback for attributes without an explicit block. An applicable service-level group KPI threshold covers attributes without a narrower override. Check the applicable service-level rule as well: removing or leaving **ALL** unchecked does not by itself exclude other attributes from threshold evaluation. See [group-KPI rule precedence](mltg-set-group-kpi-thresholds.md#which-threshold) before expecting only selected attributes to raise threshold alerts.

Adding an attribute for collection does not by itself create a threshold rule. The attribute needs an explicit threshold block, an applicable **ALL** block, or a service-level rule before its collected values can raise threshold violations. Each evaluated attribute has its own anomaly lifecycle. See [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md) for the complete procedure.

## <span id="collection-group-values"></span>Edit collection attributes in Group Values {#edit-collection-attributes-in-group-values}

**Classic Control Center** — use this interface for the following Setup collection procedures. The threshold procedure above uses **HEAL UI → Control Center**.

The following **Setup** screens add, modify or delete group values mapped to a host or component instance, and control their data collection. They apply to metric groups that HEAL does not populate through auto discovery. Bulk operations are available for multiple instances. These collection controls are separate from the **Set Threshold** attribute blocks described above.

### <span id="collection-navigation"></span>Open the Group Values collection editor {#open-the-group-values-collection-editor}

1.  Open **Setup &gt; Monitoring &gt; Services**, then select the service name to open **Manage Service**.
2.  Select **Configuration &gt; Instances** and choose the required instance.
3.  Open **Actions** and select **Group Values** under **Edit Host** or **Edit Component**, according to the collection attributes you need.

The [collection navigation screenshots](editing-kpi-metric-details.md#collection-navigation) show this Setup route. For thresholds, use [Control Center and Set Threshold](#configure-group-kpi-thresholds).

You may select multiple instances. In this case, click **Bulk Actions** box and then select **Group Values** in **Edit Host** or **Edit Component** section.

You can view the legend on the status of the attribute. Dark blue status indicates data collection is in enable state for the respective attribute. But data collection is yet to happen on that attribute. When data collection happens on the attribute, status turns to pale blue color. Application disables the attribute. If you do not need to collect data on an attribute, then you can turn off the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p240-01-r1.png" alt="Edit Component Group Values screen showing the legend popup: Data collection is ON, Data collection is OFF, Data is being collected, hence disabled, Attribute value and/or data collection is different for the selected instances, hence disabled" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p240-02-r1.png" alt="Edit Component Group Values screen with File Watcher Configuration Properties attributes and Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p241-01-r1.png" alt="Edit Component Group Values screen showing File Watcher attributes with some Data Collection toggles ON and others OFF" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p241-02-r1.png" alt="Edit Component Group Values screen showing Configuration Properties attributes with Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p242-01-r1.png" alt="Edit Component Group Values screen for two selected instances showing enabled and disabled File Watcher attributes, with a tooltip displaying the full path of a disabled attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can add a collection attribute at the instance level with the **+** control. This creates the collection attribute; a plus button in the separate **Set Threshold** dialog adds a threshold block. Review [the applicable attribute, ALL or service-level threshold](#configure-group-kpi-thresholds) when deciding which collected attributes should raise violations.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p242-02-r1.png" alt="Edit Component Group Values screen with Port Utilization attributes and Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you add an attribute with the same name as an existing one, application displays message as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p243-01-r1.png" alt="Edit Host Group Values screen showing the duplicate attribute value error message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can delete an existing attribute. Click ‘x’ icon for the same.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p243-02-r1.png" alt="Edit Component Group Values screen showing the Delete tooltip on the x icon of an attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can delete an attribute only if component agent did not collect data for the KPI attribute. Application disables the attributes for which data collection happened. Application disables the Edit and Delete functionality for such attributes.

You can edit an attribute only when component agent did not collect data for the attribute.

If you map a group metric to multiple component instances, then add, delete, and edit operations for one instance reflect only for the same instance. Attributes which you modify do not apply to the other instances. Say, there are three instances which have different data collection and different value for an attribute. If you select all those three instances, then application disables the attribute. If you select any two instances, then also application disables the attribute. If the value and data collection is same for two out of the three instances, then application enables the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p244-01-r1.png" alt="Edit Component Group Values screen with attributes disabled for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p244-02-r1.png" alt="Edit Component Group Values screen with config and file watch attributes and Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### <span id="config-file-watch-collection"></span>Edit Config and File Watch collection values for Example components {#edit-config-and-file-watch-collection-values-for-example-components}

Open the [Group Values collection editor](#collection-navigation) for the required instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p245-01-r1.png" alt="Manage Service Instances screen listing the component and host instances of the service with none selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p245-02-r1.png" alt="Manage Service Instances screen with the Bulk Actions dropdown open showing Metric Details and Group Values under Edit Component and Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Config and File Watch can read baseline configurations for applications and database. This is applicable only for new component instances of Example components.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p246-01-r1.png" alt="HEAL Edit Component Group Values screen showing placeholder values in component KPIs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can provide actual values in the placeholders as displayed in following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p246-02-r1.png" alt="HEAL Edit Component Group Values screen with an actual value provided in a placeholder field" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p247-01-r1.png" alt="HEAL Edit Group Values screen showing successful update message for Group KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### <span id="crontab-collection"></span>Edit Crontab collection values {#edit-crontab-collection-values}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p247-02-r1.png" alt="HEAL Edit Host Group Values screen for Crontab file watch KPI showing /etc/crontab path" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

File watch monitors /etc/crontab file. You need to provide file path in **Attributes**.
