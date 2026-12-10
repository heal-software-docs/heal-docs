---
title: "ManageEngine — Configurations for Plugin"
description: "ManageEngine plugin settings for the external_configurations table."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.005Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ff94789f-578c-4225-88c7-2e40b4cff012"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
| `itsm.name` | Use the value `ManageEngine`. |
| `itsm.server` | The URL of the ticketing application, with the port number. |
| `itsm.technicianKey` | The technician key. |
| `itsm.raisetickets` | The default value is `0`. If you set it to `1`, UTP sends all HEAL signals to the ticketing tools. |
| `itsm.ignorerepeatsignal` | The default value is `0`. If you set it to `0`, UTP sends all HEAL signals to the ticketing tools and does not ignore repeated signals. If you set it to `1`, UTP ignores repeated signals. |
| `itsm.priority` | The priority that UTP uses when you configure multiple ticketing tools: an integer from 1 to 4. If you configure a single plugin, use `1`. |
| `itsm.ignoreclosedsignal` | The default value is `0`. If you set it to `0`, UTP sends all closed signals to the ticketing tool. If you set it to `1`, UTP ignores closed signals. |
| `itsm.requesterId` | The requester ID. |
| `itsm.requesterName` | The requester name. |
| `itsm.ignoreupdatesignal` | The default value is `0`. If you set it to `0`, UTP sends all upgraded signals to the ticketing tools. If you set it to `1`, UTP ignores upgraded signals. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes:

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'ManageEngine'
    WHERE (`id` = '<itsm.name id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'ManageEngine'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL and port of the ManageEngine server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.server URL:port>', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.server id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.server URL:port>', `source` = 'ManageEngine'
    WHERE (`id` = '2');
    ```
    
3.  Specify the raise tickets value of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.raisetickets id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '27');
    ```
    
4.  Specify the priority value of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.priority id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '30');
    ```
    
5.  Specify the technician key of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.technicianKey value>', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.technicianKey id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.technicianKey value>', `source` = 'ManageEngine'
    WHERE (`id` = '33');
    ```
    
6.  Specify the ignore repeat signal value of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.ignorerepeatsignal id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '34');
    ```
    
7.  Specify the ignore closed signal value of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.ignoreclosedsignal id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '1', `source` = 'ManageEngine'
    WHERE (`id` = '35');
    ```
    
8.  Specify the requester ID of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.requesterId value>', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.requesterId id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.requesterId value>', `source` = 'ManageEngine'
    WHERE (`id` = '36');
    ```
    
9.  Specify the requester name of ManageEngine:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.requesterName Name>', `source` = 'ManageEngine'
    WHERE (`id` = '<itsm.requesterName id>');
    ```
    
    For example:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.requesterName Name>', `source` = 'ManageEngine'
    WHERE (`id` = '37');
    ```
    
10.  Specify the ignore update signal value of ManageEngine:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ManageEngine'
     WHERE (`id` = '<itsm.ignoreupdatesignal id>');
     ```
     
     For example:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ManageEngine'
     WHERE (`id` = '38');
     ```
     
11.  To update the latest IDs, do the following:
     1.  Get the IDs from the `external_configurations` table where the source is `ManageEngine`:
         
         ```sql
         select id from external_configurations where source='ManageEngine';
         ```
         
     2.  With the IDs from the previous query, set the `status` field of these rows to `1`:
         
         ```sql
         update external_configurations set status=1 where id in (<ids from above query>);
         ```
         
12.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'ManageEngine';
     ```
