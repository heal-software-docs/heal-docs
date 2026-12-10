---
title: "BMC — Configurations for Plugin"
description: "BMC plugin attributes for the external_configuration table."
reading_time: 7
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.438Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cab5c00c-375d-4a8c-84e0-ed125752a77b"
---

## Supported Configurations {#supported-configurations}

Add configurations to the Percona database (insert them into the **external\_configuration table**).

| **Attribute** | **Description** |
| --- | --- |
| itsm.name | Value of the attribute: BMC (case sensitive). |
| itsm.server | URL of the ticketing application. |
| itsm.requiredfields | Mention the output of the below key: service/a1eventhandler/itsm\_requiredfields |
| itsm.proxyhost | (No description provided in the table). |
| itsm.proxyport | If you need to connect to any of the plugins via a proxy server, then provide the IP address, Port number, Username, and Password for the respective plugin. |
| itsm.proxyusername | (No description provided in the table). |
| itsm.proxypassword | (No description provided in the table). |
| itsm.username | Username for the ticketing application. |
| itsm.password | Password for the ticketing application. The value should be in an encrypted format only. Do not provide plain text. You can use the HEAL encryption tool to encrypt the password. Refer to the document: Encryption Tool.pdf |
| itsm.debt\_name | Enter the department name. |
| itsm.application\_name | Enter the application name. |
| itsm.raisetickets | Specify the value as 1. |
| itsm.ignorerepeatsignal | The default value for this attribute is 0. If you set this to 0, UTP sends all HEAL Signals to the plugins without ignoring repeat Signals. In case the value is 1, UTP ignores repeated Signals. |
| itsm.priority | This is an integer UTP used for the ITSM plugins when configuring multiple plugins. This can have values ranging from 1 to 4. If there’s a single plugin configured, specify the value as 1. |
| itsm.ignoreclosedsignal | The default value for this attribute is 0. If you set it to 0, UTP sends all closed signals for ticketing. If it is 1, it will ignore the closed signals. |
| create.template.name | JSON template file used for creating a new ticket in the ticketing system. JSON file name: bmc\_data\_template.json |
| create.request.method | HTTP method used to create a new ticket. Method: POST. |
| event.data.template.name | JSON template that defines the event structure when creating event-related data for the ticket. JSON file name: bmc\_event\_data\_template.json |
| event.request.method | HTTP method used to send event-related data. Method: POST |
| update.template.name | JSON template file used to update an existing ticket. JSON file name: bmc\_update\_data\_template.json |
| update.request.method | HTTP method used to update a ticket. Method: PUT. |
| close.template.name | JSON template files are used to close an existing ticket. JSON file name: bmc\_close\_data\_template.json |
| close.request.method | HTTP method used to close the ticket. Method: PATCH |
| itsm.raiseEvents | Set this value to 1 to enable raising events in the BMC. |
| itsm.saveEvents | Set this value to 1 to enable saving of event details in the DB. |
| itsm.update.repeat.signal | Set this value to 1 to allow updates on repeated signals. If set to 0, repeated signals are ignored for updates. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Execute the following queries by providing the values for these attributes in the Percona database:

1\. Specify the name of the plugin.

```
UPDATE `appsone`.`external_configurations` SET `value` = 'BMC', `source` = 'BMC' WHERE (`id` = '1');
```

2\. Specify the BMC server URL,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.server url>', `source` = 'BMC' WHERE (`id` = '2');
```

3\. Specify the username of the BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.username value>', `source` = 'BMC' WHERE (`id` = '3');
```

4\. Specify the password of the BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.password>', `source` = 'BMC' WHERE (`id` = '4');
```

5\. Specify the value and ID as below:

```
UPDATE `appsone`.`external_configurations` SET `value` = 'Service Name, Request Name, Host address, KPI name, KPI attribute, Value, Unit, Operation', `source` = 'BMC' WHERE (`id` = '9');
```

6\. Specify the proxy details if they are available; otherwise, leave the field blank.

a. Specify the proxyhost value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.proxyhost value>', `source` = 'BMC' WHERE (`id` = '10');
```

b. Specify the proxyport value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.proxyport value>', `source` = 'BMC' WHERE (`id` = '11');
```

7\. Specify the **proxyusername** value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.proxyusername value>', `source` = 'BMC' WHERE (`id` = '12');
```

8\. Specify the **proxypassword** value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '<itsm.proxypassword>', `source` = 'BMC' WHERE (`id` = '13');
```

9\. Specify the source value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `source` = 'BMC' WHERE (`id` = '16');
UPDATE `appsone`.`external_configurations` SET `source` = 'BMC' WHERE (`id` = '17');
```

10\. Specify the ‘raise ticket value’ of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '1', `source` = 'BMC' WHERE (`id` = '27');
```

11\. Specify the ‘ignore repeat signal’ value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '1', `source` = 'BMC' WHERE (`id` = '28');
```

**Note**: To update the ITSM ticket, set the value to **0** (default value is **1**).

12\. Specify the priority value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '1', `source` = 'BMC' WHERE (`id` = '30');
```

13\. Specify the source value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `source` = 'BMC' WHERE (`id` = '32');
```

14\. Specify the ‘ignore closed signal’ value of BMC,

```
UPDATE `appsone`.`external_configurations` SET `value` = '0', `source` = 'BMC' WHERE (`id` = '<id of itsm.ignoreclosedsignal>');
```

15\. To create tickets for specific applications.

```
INSERT INTO `appsone`.`external_configurations` VALUES ('64', 'itsm.application_name', '<application name>', 'Plain', '1', '2023-08-03 00:00:00', '2023-08-03 00:00:00', '<application name>', 'BMC');
```

16\. To create tickets for specific departments.

```
INSERT INTO `appsone`.`external_configurations` VALUES ('65', 'itsm.debt_name', '<Department name>', 'Plain', '1', '2023-08-03 00:00:00', '2023-08-03 00:00:00', '<application name>', 'BMC');
```

17\. Enter the ticketing URL.

```
INSERT INTO `appsone`.`external_configurations` VALUES ('66', 'itsm.ticketURL', '<ticketing URL>', 'Plain', '1', '2023-07-12 00:00:00', '2023-07-12 00:00:00', '', 'BMC');
```

18\. After executing all the previous queries, execute the following query to update the STATUS to 1:

```
UPDATE `appsone`.`external_configurations` SET `status` = '1' WHERE `source` = 'BMC';
```

19\. Creates a new ticket in the BMC.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('create.template.name', 'bmc_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
```

20\. HTTP method used to create a new ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('create.request.method', 'POST', 'Plain', '1', NOW(), '', '', 'BMC');
```

21\. Defines the event structure when creating event-related data for the ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('event.data.template.name', 'bmc_event_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
```

22\. HTTP method that sends event-related data.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('event.request.method', 'POST', 'Plain', '1', NOW(), '', '', 'BMC');
```

23\. Updates an existing ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('update.template.name', 'bmc_update_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
```

24\. HTTP method that updates the ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('update.request.method', 'PUT', 'Plain', '1', NOW(), '', '', 'BMC');
```

25\. Closes an existing ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('close.template.name', 'bmc_close_data_template.json', 'Plain', '1', NOW(), '', '', 'BMC');
```

26\. HTTP method that closes the ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('close.request.method', 'PATCH', 'Plain', '1', NOW(), '', '', 'BMC');
```

27\. Set this value to **1** to enable raising events in the ticketing system.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('itsm.raiseEvents', '1', 'Plain', '1', NOW(), '', '', 'BMC');
```

> **Note**: Update the following consul key value to **true** (default is false), to create the ITSM tickets for events.
> 
> **service/eventdetector/forward/raw/anomalies false**

28\. Set this value to **1** to enable saving of event details for the ticket.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('itsm.saveEvents', '1', 'Plain', '1', NOW(), '', '', 'BMC');
```

29\. Set this value to **1** to allow updates on repeated signals.

If set to **0**, repeated signals are ignored for updates.

```
INSERT INTO `appsone`.`external_configurations` (`name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`) VALUES ('itsm.update.repeat.signal', '1', 'Plain', '1', NOW(), '', '', 'BMC');
```

> **Note**: Also, ensure the **ignore.repeat.signal** is **0** and **update.repeat.signal** is **1** for updating the ticket.

30\. Insert the query below for a signal type alert for a specific application.

**Note:** 

a. This query filters out signals at the application level.

b. If entries are not added in external\_configurations like below, ITSM alerts will be created for the signal types defined in the **plugin-details.json** file.

```
INSERT INTO `appsone`.`external_configurations` (`id`, `name`, `value`, `value_type`, `status`, `created_time`, `updated_time`, `entity_identifier`, `source`)
```

-   entity\_identifier = application identifier
-   id = Primary key of the table

**For example:**

```
INSERT INTO `appsone`.`external_configurations` VALUES ('43', 'itsm.app.signal.types', 'Problem,Info', 'Plain', '1', '2025-06-27 00:00:00', '2025-06-27 00:00:00', 'IngestionApp', '');
```

**Next** — With the BMC plugin activated, review the [Agents and Connectors Overview](agents-and-connectors/index.md) to confirm how UTP routes HEAL Signals to the ITSM plugin.
