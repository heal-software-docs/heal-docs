---
title: "Editing Group Values"
description: "Edit Group Values per instance, including Config and File Watch entries and crontab paths."
reading_time: 2
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:17:31.695Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a7921a25-f9fc-40f4-92fe-a33924c8abd3"
---

## Editing Group Values {#editing-group-values}

Using Control Center, you can add, modify, or delete group values for a given metric group which you map to a host or a component instance. This is applicable to the metric groups which HEAL doesn’t discover through auto discovery. Bulk operation is available on multiple instances.

Refer steps #1 to #6 from **Navigation**.

You may select multiple instances. In this case, click **Bulk Actions** box and then select **Group Values** in **Edit Host** or **Edit Component** section.

You can view the legend on the status of the attribute. Dark blue status indicates data collection is in enable state for the respective attribute. But data collection is yet to happen on that attribute. When data collection happens on the attribute, status turns to pale blue color. Application disables the attribute. If you do not need to collect data on an attribute, then you can turn off the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p240-01-r1.png" alt="Edit Component Group Values screen showing the legend popup: Data collection is ON, Data collection is OFF, Data is being collected, hence disabled, Attribute value and/or data collection is different for the selected instances, hence disabled" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p240-02-r1.png" alt="Edit Component Group Values screen with File Watcher Configuration Properties attributes and Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p241-01-r1.png" alt="Edit Component Group Values screen showing File Watcher attributes with some Data Collection toggles ON and others OFF" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p241-02-r1.png" alt="Edit Component Group Values screen showing Configuration Properties attributes with Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p242-01-r1.png" alt="Edit Component Group Values screen for two selected instances showing enabled and disabled File Watcher attributes, with a tooltip displaying the full path of a disabled attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can add an attribute at the instance level. Click ‘+’ sign to add the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p242-02-r1.png" alt="Edit Component Group Values screen with Port Utilization attributes and Add button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you add an attribute with the same name as an existing one, application displays message as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p243-01-r1.png" alt="Edit Host Group Values screen showing the duplicate attribute value error message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can delete an existing attribute. Click ‘x’ icon for the same.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p243-02-r1.png" alt="Edit Component Group Values screen showing the Delete tooltip on the x icon of an attribute" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can delete an attribute only if component agent did not collect data for the KPI attribute. Application disables the attributes for which data collection happened. Application disables the Edit and Delete functionality for such attributes.

You can edit an attribute only when component agent did not collect data for the attribute.

If you map a group metric to multiple component instances, then add, delete, and edit operations for one instance reflect only for the same instance. Attributes which you modify do not apply to the other instances. Say, there are three instances which have different data collection and different value for an attribute. If you select all those three instances, then application disables the attribute. If you select any two instances, then also application disables the attribute. If the value and data collection is same for two out of the three instances, then application enables the attribute.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p244-01-r1.png" alt="Edit Component Group Values screen with attributes disabled for multiple instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p244-02-r1.png" alt="Edit Component Group Values screen with config and file watch attributes and Data Collection toggles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Editing Group Values of Config and File Watch For Example Components {#editing-group-values-of-config-and-file-watch-for-example-components}

Refer steps #1 to #6 from **Navigation**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p245-01-r1.png" alt="Manage Service Instances screen listing the component and host instances of the service with none selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p245-02-r1.png" alt="Manage Service Instances screen with the Bulk Actions dropdown open showing Metric Details and Group Values under Edit Component and Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Config and File Watch can read baseline configurations for applications and database. This is applicable only for new component instances of Example components.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p246-01-r1.png" alt="HEAL Edit Component Group Values screen showing placeholder values in component KPIs" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can provide actual values in the placeholders as displayed in following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p246-02-r1.png" alt="HEAL Edit Component Group Values screen with an actual value provided in a placeholder field" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p247-01-r1.png" alt="HEAL Edit Group Values screen showing successful update message for Group KPI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Editing Group Values for Crontab {#editing-group-values-for-crontab}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p247-02-r1.png" alt="HEAL Edit Host Group Values screen for Crontab file watch KPI showing /etc/crontab path" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

File watch monitors /etc/crontab file. You need to provide file path in **Attributes**.
