---
title: "Manage Engine — Configurations for Plugin"
description: "Add the itsm attributes the ManageEngine plugin needs to the external_configuration table."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.825Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ab5adf74-99a7-437a-aa4d-e14e7343aca3"
---

## Supported Configurations {#supported-configurations}

Add configurations to the Percona database (add the configurations in the external\_configuration table).

| Attribute | Description |
| --- | --- |
| itsm.name | Value of the attribute: ManageEngine. |
| itsm.server | URL of the ticketing application, with URL and port number. |
| itsm.technicianKey | Provide the respective technician key. |
| itsm.raisetickets | The default value for this attribute is 0. If it is set to 1, then UTP sends all HEAL Signals to the ticketing tools. |
| itsm.ignorerepeatsignal | The default value for this attribute is 0. If it is set to 0, then UTP sends all HEAL Signals to the ticketing tools without ignoring repeat Signals. In case the value is 1, UTP ignores repeated Signals. |
| itsm.priority | This is an integer, which UTP uses to prioritize when configuring multiple ticketing tools. This can have values ranging from 1 to 4. If there’s a single plugin configured, specify the value as 1. |
| itsm.ignoreclosedsignal | The default value for this attribute is 0. If it is set it to 0, UTP sends all closed signals to a ticketing tool. If it is 1, it will ignore the closed signals. |
| itsm.requesterId | Specify the Requester Id |
| itsm.requesterName | Specify the Requester’s Name |
| itsm.ignoreupdatesignal | The default value for this attribute is 0. If it is set to 0, UTP sends all upgraded signals to the ticketing tools. If it is 1, it will ignore the upgraded signals. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Execute the following queries to provide values for these attributes in the Percona database:

1.  Specify the ITSM name.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    'ManageEngine' WHERE (`id` = '<itsm.name id>'); ManageEngine
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    'ManageEngine' WHERE (`id` = '1'); ManageEngine
    ```
    
2.  Specify the ManageEngine server URL and port.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.server URL:port>', `source` = 'ManageEngine' WHERE (`id` =
    '<itsm.server id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.server URL:port>', `source` = 'ManageEngine' WHERE (`id` =
    '2');
    ```
    
3.  Specify the ‘raise ticket value’ of ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '<itsm.raisetickets id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '27');
    ```
    
4.  Specify the priority value of ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '<itsm.priority id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '30');
    ```
    
5.  Specify the technician key of ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.technicianKey value>', `source` = 'ManageEngine' WHERE (`id`
    = '<itsm.technicianKey id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.technicianKey value>', `source` = 'ManageEngine' WHERE (`id`
    = '33');
    ```
    
6.  Specify the ignore repeat signal value of the ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '<itsm.ignorerepeatsignal
    id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '34');
    ```
    
7.  Specify the ignore closed signal value of the ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '<itsm.ignoreclosedsignal
    id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '1',
    `source` = 'ManageEngine' WHERE (`id` = '35');
    ```
    
8.  Specify the requestor ID value of the ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.requesterId value>', `source` = 'ManageEngine' WHERE (`id` =
    '<itsm.requesterId id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.requesterId value>', `source` = 'ManageEngine' WHERE (`id` =
    '36');
    ```
    
9.  Specify the requestor Name value of the ManageEngine.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.requesterName Name>', `source` = 'ManageEngine' WHERE (`id` =
    '<itsm.requesterId id>');
    ```
    
    For Example:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<itsm.requesterName Name>', `source` = 'ManageEngine' WHERE (`id` =
    '37');
    ```
    
10.  Specify the ignore update signal value of the ManageEngine.
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'ManageEngine' WHERE (`id` = '<itsm.ignoreupdatesignal
     id>');
     ```
     
     For Example:
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'ManageEngine' WHERE (`id` = '38');
     ```
     
11.  To update the latest ID’s, follow the below steps:
     
     a) Get the ids from the external\_configurations table where the source is defined as “ManageEngine” using the below query:
     
     ```
     select id from external_configurations where source='ManageEngine';
     ```
     
     b) Use the IDs from the above query and update the status field in external\_configurations table where the source is defined as “ManageEngine” to ‘1’ using the below query:
     
     ```
     update external_configurations set status=1 where id in (<ids from
     above query>);
     ```
     
12.  After executing all the previous queries, execute the below query to update the STATUS AS 1:
     
     ```
     UPDATE `appsone`.`external_configurations` SET `status` = '1' WHERE
     `source` = 'ManageEngine';
     ```
