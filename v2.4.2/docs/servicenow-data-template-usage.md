---
title: "ServiceNow — Data Template Usage"
description: "JSON templates that raise and close ServiceNow tickets."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.832Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "acfd4ee7-3e4d-48f1-93ef-f483880f3d11"
---

This page explains how to use the dynamic templates that raise and close tickets in ServiceNow. The `meta-template` folder contains the JSON files that serve as templates for these operations.

## Dynamic Ticket Template Configuration {#dynamic-ticket-template-configuration}

### Ticket Raising Template {#ticket-raising-template}

The `service_now_description_template.json` file is the dynamic template for raising tickets in ServiceNow. The template has the following JSON structure:

```json
{
  "u_event_id": "${SignalId}",
  "u_application_name": "${LatestEvents_AppName}",
  "u_service_name": "${LatestEvents_ServiceName}",
  "u_affected_instance_name": "${LatestEvents_InstanceName}",
  "u_event_detected_time": "${LatestEvents_EventDetectedTime}",
  "u_threshold_set": "${LatestEvents_UpperThresholds},${LatestEvents_LowerThresholds}",
  "u_current_value": "${LatestEvents_value}",
  "u_host_address": "${LatestEvents_HostAddress}",
  "u_cmdb_ci": "${LatestEvents_InstanceName}",
  "u_heal_sub_category": "${LatestEvents_Category}",
  "u_heal_sub_sub_category": "${LatestEvents_KpiName}",
  "u_short_description": "${SignalDescription}",
  "u_description": "${LatestEvents}",
  "u_heal_status": "${SignalStatus}"
}
```

### Ticket Closing Template {#ticket-closing-template}

The `service_now_close_description_template.json` file is the dynamic template for sending closed events to ServiceNow. The template has the following JSON structure:

```json
{
  "u_event_id": "${SignalId}",
  "u_application_name": "${LatestEvents_AppName}",
  "u_service_name": "${LatestEvents_ServiceName}",
  "u_affected_instance_name": "${LatestEvents_InstanceName}",
  "u_event_detected_time": "${LatestEvents_EventDetectedTime}",
  "u_threshold_set": "${LatestEvents_UpperThresholds},${LatestEvents_LowerThresholds}",
  "u_current_value": "${LatestEvents_value}",
  "u_host_address": "${LatestEvents_HostAddress}",
  "u_cmdb_ci": "${LatestEvents_InstanceName}",
  "u_heal_sub_category": "${LatestEvents_Category}",
  "u_heal_sub_sub_category": "${LatestEvents_KpiName}",
  "u_short_description": "${SignalDescription}",
  "u_description": "${LatestEvents}",
  "u_heal_status": "${SignalStatus}"
}
```

### Updating Template {#updating-template}

To update the dynamic templates, populate the placeholders with actual values from the database. Use the following SQL statement to add the values to the database:

```sql
INSERT INTO `appsone`.`external_configurations`
  (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
VALUES
  ('<config_name>', '<config_value>', 'Plain', '1', 'utc_time()', 'utc_time()', '<config_key>', 'ServiceNow');
```

<div class="admonition info"><p class="admonition-title">Note</p><p>If an application is not listed in the <code>external_configurations</code> table, provide default values.</p></div>

-   `<config_name>` and `<config_value>` correspond to the JSON key names and values for the dynamic configuration.
    
-   Some fields in the `service_now_description_template.json` file can be static, and some can be dynamic.
    
    ![ServiceNow dynamic template field mapping](https://docs.healsoftware.ai/v2.4.2/assets/media/id_6a6ef7dd92_d8ee7e8aa808-r1.png)
    

## Sending Events to ServiceNow {#sending-events-to-servicenow}

The `service_now_event_collection_web_template.json` file is used to send events to ServiceNow. To set specific values for each attribute, modify this file. The template has the following structure:

```text
{
  "records": [
    {
      "source": "${Source}",
      "event_class": "${EventClass}",
      "resource": "${Resource}",
      "node": "${NodeAddress}",
      "metric_name": "${MetricName}",
      "type": "${NodeCompType}",
      "severity": "${Severity}",
      "message_key": "${MessageKey}",
      "description": "${Description}",
      "additional_info": {
        "snow_instance": "${SnowInstance}",
        "metric-value": "${Metric-value}",
        "Timezone": "${Timezone}",
        "AccountIdentifier": "${AccountIdentifier}",
        "CompType": "${NodeCompType}",
        "Signal_ID": "${Signal_ID}",
        "Signal_Status": "${Signal_Status}",
        "Organization_Name": "${Organization_Name}",
        "App_Names": "${App_Names}",
        "RootCause_ServiceNames": "${RootCause_ServiceNames}",
        "Affected_ServiceNames": "${Affected_ServiceNames}",
        "Affected_ApplicationNames": "${Affected_ApplicationNames}",
        "Total_Events": "${Total_Events}",
        "severity": "${Severity}",
        "Latest_Events": ${Latest_Events}
      }
    }
  ]
}
```

<div class="admonition info"><p class="admonition-title">Next</p><p>Return to <a href="../setting-up-servicenow/">Setting Up ServiceNow</a> for the plugin configuration steps, review the full connector workflow in the <a href="../heal-connectors-sop/">HEAL Connectors SOP</a>, or see where ticketing fits in the <a href="../agents-and-connectors/">Agents &amp; Connectors Overview</a>.</p></div>
