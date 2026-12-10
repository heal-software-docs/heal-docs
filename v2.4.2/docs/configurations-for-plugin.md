---
title: "BMC — Configurations for Plugin"
description: "BMC plugin settings for the external_configurations table."
reading_time: 7
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.549Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b95e7d3c-9e8f-4fa1-b235-d4ce94205821"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
| `itsm.name` | Use the value `BMC` (case-sensitive). |
| `itsm.server` | The URL of the ticketing application. |
| `itsm.requiredfields` | Specify the output of the key `service/a1eventhandler/itsm_requiredfields`. |
| `itsm.proxyhost` | If you connect to the plugin through a proxy server, the IP address of the proxy server. |
| `itsm.proxyport` | If you connect to the plugin through a proxy server, the port number of the proxy server. |
| `itsm.proxyusername` | If you connect to the plugin through a proxy server, the username for the proxy server. |
| `itsm.proxypassword` | If you connect to the plugin through a proxy server, the password for the proxy server. |
| `itsm.username` | The username for the ticketing application. |
| `itsm.password` | The password for the ticketing application, in encrypted form only. Do not use plain text. You can use the HEAL encryption tool to encrypt the password. |
| `itsm.debt_name` | The department name. |
| `itsm.application_name` | The application name. |
| `itsm.raisetickets` | Use the value `1`. |
| `itsm.ignorerepeatsignal` | The default value is `0`. If you set it to `0`, UTP sends all HEAL signals to the plugins and does not ignore repeated signals. If you set it to `1`, UTP ignores repeated signals. |
| `itsm.priority` | The priority that UTP uses for the ITSM plugins when you configure multiple plugins: an integer from 1 to 4. If you configure a single plugin, use `1`. |
| `itsm.ignoreclosedsignal` | The default value is `0`. If you set it to `0`, UTP sends all closed signals for ticketing. If you set it to `1`, UTP ignores closed signals. |
| `create.template.name` | The JSON template file for creating a new ticket in the ticketing system: `bmc_data_template.json`. |
| `create.request.method` | The HTTP method for creating a new ticket: `POST`. |
| `event.data.template.name` | The JSON template that defines the event structure when event-related data is created for the ticket: `bmc_event_data_template.json`. |
| `event.request.method` | The HTTP method for sending event-related data: `POST`. |
| `update.template.name` | The JSON template file for updating an existing ticket: `bmc_update_data_template.json`. |
| `update.request.method` | The HTTP method for updating a ticket: `PUT`. |
| `close.template.name` | The JSON template file for closing an existing ticket: `bmc_close_data_template.json`. |
| `close.request.method` | The HTTP method for closing a ticket: `PATCH`. |
| `itsm.raiseEvents` | Set it to `1` to enable raising events in BMC. |
| `itsm.saveEvents` | Set it to `1` to enable saving of event details in the database. |
| `itsm.update.repeat.signal` | Set it to `1` to allow updates on repeated signals. If you set it to `0`, repeated signals are ignored for updates. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes:

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'BMC', `source` = 'BMC'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL of the BMC server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.server url>', `source` = 'BMC'
    WHERE (`id` = '2');
    ```
    
3.  Specify the BMC username:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.username value>', `source` = 'BMC'
    WHERE (`id` = '3');
    ```
    
4.  Specify the BMC password:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.password>', `source` = 'BMC'
    WHERE (`id` = '4');
    ```
    
5.  Specify the value of ID 9 as follows:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'Service Name, Request Name, Host address, KPI name, KPI attribute, Value, Unit, Operation', `source` = 'BMC'
    WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the fields blank.
    1.  Specify the proxy host for BMC:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxyhost value>', `source` = 'BMC'
        WHERE (`id` = '10');
        ```
        
    2.  Specify the proxy port for BMC:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxyport value>', `source` = 'BMC'
        WHERE (`id` = '11');
        ```
        
7.  Specify the proxy username for BMC:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.proxyusername value>', `source` = 'BMC'
    WHERE (`id` = '12');
    ```
    
8.  Specify the proxy password for BMC:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<itsm.proxypassword>', `source` = 'BMC'
    WHERE (`id` = '13');
    ```
    
9.  Specify the source value of BMC for the following IDs:
    1.  ID 16:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'BMC'
        WHERE (`id` = '16');
        ```
        
    2.  ID 17:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'BMC'
        WHERE (`id` = '17');
        ```
        
10.  Specify the raise tickets value of BMC:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'BMC'
     WHERE (`id` = '27');
     ```
     
11.  Specify the ignore repeat signal value of BMC:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'BMC'
     WHERE (`id` = '28');
     ```
     
     <div class="admonition info"><p class="admonition-title">Note</p><p>To update the ITSM ticket, set the value to <code>0</code> (the default value is <code>1</code>).</p></div>
     
12.  Specify the priority value of BMC:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'BMC'
     WHERE (`id` = '30');
     ```
     
13.  Specify the source value of BMC for ID 32:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `source` = 'BMC'
     WHERE (`id` = '32');
     ```
     
14.  Specify the ignore closed signal value of BMC:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '0', `source` = 'BMC'
     WHERE (`id` = '<id of itsm.ignoreclosedsignal>');
     ```
     
15.  To create tickets for specific applications, add the application name:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     VALUES ('64', 'itsm.application_name', '<application name>', 'Plain', '1', '2023-08-03 00:00:00', '2023-08-03 00:00:00', '<application name>', 'BMC');
     ```
     
16.  To create tickets for specific departments, add the department name:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     VALUES ('65', 'itsm.debt_name', '<Department name>', 'Plain', '1', '2023-08-03 00:00:00', '2023-08-03 00:00:00', '<application name>', 'BMC');
     ```
     
17.  Add the ticketing URL:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     VALUES ('66', 'itsm.ticketURL', '<ticketing URL>', 'Plain', '1', '2023-07-12 00:00:00', '2023-07-12 00:00:00', '', 'BMC');
     ```
     
18.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'BMC';
     ```
     
19.  Add the JSON template for creating a new ticket in BMC:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('create.template.name', 'bmc_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
20.  Add the HTTP method for creating a new ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('create.request.method', 'POST', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
21.  Add the JSON template that defines the event structure when event-related data is created for the ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('event.data.template.name', 'bmc_event_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
22.  Add the HTTP method for sending event-related data:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('event.request.method', 'POST', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
23.  Add the JSON template for updating an existing ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('update.template.name', 'bmc_update_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
24.  Add the HTTP method for updating a ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('update.request.method', 'PUT', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
25.  Add the JSON template for closing an existing ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('close.template.name', 'bmc_close_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
26.  Add the HTTP method for closing a ticket:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('close.request.method', 'PATCH', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
27.  To enable raising events in the ticketing system, set `itsm.raiseEvents` to `1`:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('itsm.raiseEvents', '1', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
     <div class="admonition info"><p class="admonition-title">Note</p><p>To create the ITSM tickets for events, change the value of the following Consul key from <code>false</code> (the default) to <code>true</code>:</p><pre><code class="language-text">service/eventdetector/forward/raw/anomalies</code></pre><p>From HEAL v2.4.2, HEAL creates ITSM events only for the anomalies of the KPIs that you map. For the complete steps, see <a href="../bmc-itsm-anomaly-life-cycle/">BMC — Configuring the ITSM Anomaly Life Cycle</a>.</p></div>
     
28.  To enable saving of event details for the ticket, set `itsm.saveEvents` to `1`:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('itsm.saveEvents', '1', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
29.  To allow updates on repeated signals, set `itsm.update.repeat.signal` to `1`. If you set it to `0`, repeated signals are ignored for updates.
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     VALUES ('itsm.update.repeat.signal', '1', 'Plain', '1', NOW(), '', '', 'BMC');
     ```
     
     <div class="admonition info"><p class="admonition-title">Note</p><p>To update the ticket, also make sure that <code>itsm.ignorerepeatsignal</code> is <code>0</code> and <code>itsm.update.repeat.signal</code> is <code>1</code>.</p></div>
     
30.  Add the signal types of the ITSM alerts for a specific application.
     
     <div class="admonition info"><p class="admonition-title">Note</p><p>This query filters out signals at the application level.</p><p>If you do not add entries like the following to the <code>external_configurations</code> table, ITSM alerts are created for the signal types defined in the <code>plugin-details.json</code> file.</p></div>
     
     Insert the row with the following columns:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     (`id`, `name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
     ```
     
     -   `entity_identifier`: the application identifier
     -   `id`: the primary key of the table
     
     For example:
     
     ```sql
     INSERT INTO `appsone`.`external_configurations`
     VALUES ('43', 'itsm.app.signal.types', 'Problem,Info', 'Plain', '1', '2025-06-27 00:00:00', '2025-06-27 00:00:00', 'IngestionApp', '');
     ```
     

<div class="admonition info"><p class="admonition-title">Next</p><p>With the BMC plugin activated, review the <a href="../agents-and-connectors/">Agents and Connectors Overview</a> to confirm how UTP routes HEAL signals to the ITSM plugin.</p></div>
