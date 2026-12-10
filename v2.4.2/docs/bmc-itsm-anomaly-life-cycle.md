---
title: "BMC — Configuring the ITSM Anomaly Life Cycle"
description: "Create, update and close BMC events for anomalies of mapped KPIs."
reading_time: 6
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.635Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4350a33e-3217-4432-b132-d718e298b710"
---

From HEAL v2.4.2, HEAL can send the anomalies of selected KPIs to BMC as ITSM events that follow the anomaly life cycle. HEAL creates an event in BMC when an anomaly opens, updates the event while the anomaly continues, and closes the event when the anomaly closes.

HEAL does this only for the KPIs that you map in the new Percona table `plugin_anomaly_kpi_attribute_mapping`. The table has no entries by default, so HEAL creates no ITSM event for an anomaly until you map its KPI.

This page gives the configuration for BMC. For how an anomaly opens, is updated and closes, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## What HEAL sends to BMC {#what-heal-sends-to-bmc}

| Anomaly | What HEAL does in BMC | Template that HEAL uses |
| --- | --- | --- |
| Opens | Creates an event | `bmc_event_data_template.json` |
| Continues | Updates the event | `bmc_event_update_data_template.json` |
| Closes | Closes the event | `bmc_event_close_data_template.json` |

HEAL keeps a record of these events in the `heal_itsm_records` indices in OpenSearch.

## Before you begin {#before-you-begin}

-   Set up the BMC integration first. See [Setting Up BMC](setting-up-bmc.md) and [BMC — Configurations for Plugin](configurations-for-plugin.md).
-   Find the ID of the service and of each KPI. For a group KPI, also note the names of its attributes. KPI IDs are in the `mst_kpi_details` table, and service and application IDs are in the `controller` table.
-   Make sure that you can log in to the Percona database of HEAL, the HEAL server where A1EventHandler runs, Redis, Consul and OpenSearch.

<div class="admonition warning"><p class="admonition-title">Important</p><p>When the raw-anomaly feature is enabled, HEAL also sends users an email alert for each event. If you need the anomalies only as ITSM events, turn off this email flow: see <a href="../bmc-itsm-anomaly-life-cycle/#13-turn-off-the-email-alerts-for-an-itsm-only-setup">13. Turn off the email alerts for an ITSM-only setup</a>. To avoid these emails from the start, complete that step before you enable the feature in steps 3 and 9.</p></div>

## 1\. Map the KPIs and attributes {#1-map-the-kpis-and-attributes}

Log in to the Percona database of HEAL. For each KPI whose anomalies must create ITSM events, add a row to the `plugin_anomaly_kpi_attribute_mapping` table:

```sql
INSERT INTO `appsone`.`plugin_anomaly_kpi_attribute_mapping`
(`id`, `kpi_id`, `service_id`, `plugin_whitelist_status`, `plugin_supr_interval`, `attribute_name`)
VALUES ('<id>', '<kpi_id>', '<service_id>', '1', '1', '<attribute_name>');
```

The following table describes the columns.

| Column | Value |
| --- | --- |
| `id` | A unique ID for the mapping. Each row needs a different ID. |
| `kpi_id` | The ID of the KPI. |
| `service_id` | The ID of the service. |
| `plugin_whitelist_status` | Use `1`. You do not need to change it. |
| `plugin_supr_interval` | Use `1`. You do not need to change it. |
| `attribute_name` | For a group KPI, the name of the attribute. For any other KPI, `ALL`. |

### Examples {#examples}

A KPI that is not a group KPI uses `ALL` as the attribute name:

```sql
INSERT INTO `appsone`.`plugin_anomaly_kpi_attribute_mapping`
(`id`, `kpi_id`, `service_id`, `plugin_whitelist_status`, `plugin_supr_interval`, `attribute_name`)
VALUES ('1', '2', '100', '1', '1', 'ALL');
```

A group KPI needs one row for each attribute. This example adds the attributes `dm-0` and `sda`:

```sql
INSERT INTO `appsone`.`plugin_anomaly_kpi_attribute_mapping`
(`id`, `kpi_id`, `service_id`, `plugin_whitelist_status`, `plugin_supr_interval`, `attribute_name`)
VALUES ('2', '16', '100', '1', '1', 'dm-0');
```

```sql
INSERT INTO `appsone`.`plugin_anomaly_kpi_attribute_mapping`
(`id`, `kpi_id`, `service_id`, `plugin_whitelist_status`, `plugin_supr_interval`, `attribute_name`)
VALUES ('3', '16', '100', '1', '1', 'sda');
```

## 2\. Check that the application and the service are whitelisted {#2-check-that-the-application-and-the-service-are-whitelisted}

In the `controller` table, check that `plugin_whitelist_status` is `1` for the application and for the service:

```sql
SELECT * FROM controller;
```

If the application or the service is not whitelisted, update its `plugin_whitelist_status` value to `1`. For more information about whitelisting, see [BMC — Whitelisting Applications, Services, and KPIs](whitelisting-applications-services-and-kpis.md).

## 3\. Enable the raw-anomaly feature for the application {#3-enable-the-raw-anomaly-feature-for-the-application}

Enable the raw-anomaly feature for the application in the `application_settings` table. To do this, add queue ID `477` to the forward queues of the application.

Queue ID 412 is the `anomaly-event-signal-messages` queue, and it is mapped for all applications by default. Queue ID 477 is the `anomaly-messages` queue.

1.  Find the ID of the application in the `controller` table:
    
    ```sql
    SELECT * FROM controller;
    ```
    
2.  Check the forward queues that the application has now:
    
    ```sql
    SELECT `application_id`, `anomaly_forward_queues`
    FROM `appsone`.`application_settings`
    WHERE (`application_id` = '<app_id>');
    ```
    
3.  Update the forward queues of the application. The statement replaces the whole list. If the application already has other queue IDs, keep them in the new value and add `477`. For an application that has only the default queue ID `412`, run the following statement:
    
    ```sql
    UPDATE `appsone`.`application_settings`
    SET `anomaly_forward_queues` = '412,477'
    WHERE (`application_id` = '<app_id>');
    ```
    

With `412,477`, the application is also mapped to the `anomaly-messages` queue.

## 4\. Check the BMC settings {#4-check-the-bmc-settings}

Check the BMC entries in the `external_configurations` table:

```sql
SELECT * FROM external_configurations WHERE source="BMC";
```

Make sure that the following entries are present and have the right values.

| Configuration | Expected value |
| --- | --- |
| `itsm.eventURL` | `http://<ip:port>/<endpoint>` |
| `event.data.template.name` | `bmc_event_data_template.json` |
| `event.update.template.name` | `bmc_event_update_data_template.json` |
| `event.close.template.name` | `bmc_event_close_data_template.json` |

For the other BMC settings in this table, see [BMC — Configurations for Plugin](configurations-for-plugin.md).

## 5\. Check the BMC templates on the HEAL server {#5-check-the-bmc-templates-on-the-heal-server}

Log in to the HEAL server where A1EventHandler runs, and go to the meta-template folder:

```text
/<a1home>/Appsone_Service/conf/UTP/meta-template
```

<div class="admonition info"><p class="admonition-title">Note</p><p>The folder can be different on your installation. Use the path that is mounted in the <strong>Volumes</strong> section of the A1EventHandler Nomad job. For how this folder is created and mounted, see <a href="../setting-up-bmc/">Setting Up BMC</a>.</p></div>

Check that the folder contains all three templates:

-   `bmc_event_data_template.json`
-   `bmc_event_update_data_template.json`
-   `bmc_event_close_data_template.json`

## 6\. Restart the heal-redis microservice {#6-restart-the-heal-redis-microservice}

After you check the database settings and the templates, restart the heal-redis microservice.

## 7\. Check the mappings in Redis {#7-check-the-mappings-in-redis}

Log in to Redis, and check that the following key shows the KPI and attribute mappings that you added:

```text
/accounts/<accountIdentifier>/services/<serviceIdentifier>/plugin/anomaly/kpis
```

## 8\. Restart A1EventHandler {#8-restart-a1eventhandler}

When the Redis key shows the mappings, restart A1EventHandler.

## 9\. Enable raw-anomaly forwarding in Event Detector {#9-enable-raw-anomaly-forwarding-in-event-detector}

Set the following Consul key to `true`:

```bash
consul kv put service/eventdetector/forward/raw/anomalies true
```

Then restart Event Detector.

## 10\. Check the OpenSearch index template {#10-check-the-opensearch-index-template}

Check the `heal_itsm_records_template` index template in OpenSearch. It must have the following values:

```json
{
  "refresh_interval": "1s",
  "sync_interval": "60s"
}
```

If the values are different, update the template settings to these values.

## 11\. Update the existing ITSM records {#11-update-the-existing-itsm-records}

If OpenSearch already has `heal_itsm_records` indices, update their existing documents with the required field mappings.

<div class="admonition warning"><p class="admonition-title">Warning</p><p>This command changes the existing ITSM records. Check that the index pattern matches your indices, and take a backup of them before you run the command in production.</p></div>

Replace the user name, password, address and port with those of your OpenSearch:

```bash
curl -ku <username>:<password> -X POST "https://<opensearch_ip>:<port>/heal_itsm_records_*_*.w*/_update_by_query?refresh=true&conflicts=proceed" -H 'Content-Type: application/json' -d '{
  "query": {
    "bool": {
      "should": [
        { "exists": { "field": "signalId" } },
        { "exists": { "field": "signalStatus" } }
      ],
      "minimum_should_match": 1
    }
  },
  "script": {
    "lang": "painless",
    "source": "if (ctx._source.containsKey('\''signalId'\'')) { def id = ctx._source.remove('\''signalId'\''); if (!ctx._source.containsKey('\''entityId'\'')) { ctx._source.entityId = id; } } if (ctx._source.containsKey('\''signalStatus'\'')) { def status = ctx._source.remove('\''signalStatus'\''); if (!ctx._source.containsKey('\''entityStatus'\'')) { ctx._source.entityStatus = status; } } if (ctx._source.containsKey('\''entityId'\'')) { ctx._source.entityType = ctx._source.entityId.toString().startsWith('\''AE'\'') ? '\''Anomaly'\'' : '\''Signal'\''; } if (ctx._source.containsKey('\''entityType'\'') && ctx._source.entityType == '\''Anomaly'\'') { ctx._source.entityStatus = '\''close'\''; } if (ctx._source.containsKey('\''metadata'\'') && ctx._source.metadata instanceof Map) { ctx._source.metadata.remove('\''signalId'\''); if (ctx._source.containsKey('\''entityType'\'') && ctx._source.entityType == '\''Anomaly'\'' && ctx._source.metadata.containsKey('\''signalStartTime'\'') && !ctx._source.metadata.containsKey('\''anomalyStartTime'\'')) { ctx._source.metadata.anomalyStartTime = ctx._source.metadata.remove('\''signalStartTime'\''); } }"
  }
}'
```

The command changes only the records that have a `signalId` or `signalStatus` field. It does the following:

-   Renames `signalId` to `entityId`, if `entityId` does not exist.
-   Renames `signalStatus` to `entityStatus`, if `entityStatus` does not exist.
-   Sets `entityType` from `entityId`: an ID that starts with `AE` is an `Anomaly`, and any other ID is a `Signal`.
-   Sets `entityStatus` to `close` for `Anomaly` records.
-   Removes `signalId` from the `metadata` object.
-   For `Anomaly` records, renames `metadata.signalStartTime` to `metadata.anomalyStartTime`, if `anomalyStartTime` does not exist.

## 12\. Check the ITSM events {#12-check-the-itsm-events}

Check the records in the `heal_itsm_records` indices in OpenSearch:

-   A record is created when an anomaly starts on a KPI that you mapped.
-   The record has the entity details and the anomaly life cycle details that you expect.

## 13\. Turn off the email alerts for an ITSM-only setup {#13-turn-off-the-email-alerts-for-an-itsm-only-setup}

Enabling the raw-anomaly feature also sends email alerts to users for each event. If you need raw-anomaly processing only for ITSM events, turn off the email flow in Percona:

```sql
UPDATE `appsone`.`email_templates`
SET `status` = '0'
WHERE (`name` = 'Anomaly Open');
```

This turns off the `Anomaly Open` email flow. The raw-anomaly feature stays enabled for ITSM processing.
