---
title: "CA Service Desk — Configurations for Plugin"
description: "itsm attributes to add to the external_configuration table for the plugin."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.797Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5e0fe4f8-4810-45f8-8b26-dba09ced6470"
---

## Supported Configurations {#supported-configurations}

Add configurations to the Percona database. Add the configurations in the external\_configuration table.

| Attribute | Description |
| --- | --- |
| itsm.name | Value of the attribute: ServiceDesk (case sensitive). |
| itsm.server | URL of the ticketing application. |
| itsm.requiredfields | Mention the output of the below key: service/a1eventhandler/itsm\_requiredfie lds |
| itsm.poxyhost | If you need to connect to any of the plugins via a proxy server, then provide the IP address, Port number, Username, and Password for the respective plugin. |
| itsm.poxyport |  |
| itsm.poxypusername |  |
| itsm.poxypassword |  |
| itsm.username | User name for the ticketing application. |
| itsm.password | Password for ticketing application. The value should be in encrypted format only. Do not provide plain text. You can use the HEAL encryption tool to encrypt the password. Refer to the document: Encryption Tool.pdf |
| itsm.raisetickets | specify the value as 1. |
| itsm.ignorerepeatsignal | The default value for this attribute is 0. If you set this to 0, then UTP sends all HEAL Signals to the plugins without ignoring repeat Signals. In case the value is 0, UTP ignores repeated Signals. |
| itsm.priority | This is an integer UTP used for the ITSM plugins when configuring multiple plugins. This can have values ranging from 1 to 4. If there’s a single plugin configured, specify the value as 1. |
| itsm.customerid | Provide the service desk customer id. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Execute the following queries to provide values for these attributes in the Percona database:

1.  Specify the name of the plugin,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    'ServiceDesk', `source` = 'ServiceDesk' WHERE (`id` = '1');
    ```
    
2.  Specify the CA Service Desk server URL,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<URL of
    the ServiceDesk>', `source` = 'ServiceDesk' WHERE (`id` = '2');
    ```
    
3.  Specify the username of the CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<useranme>', `source` = 'ServiceDesk' WHERE (`id` = '3');
    ```
    
4.  Specify the password of the CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<password>', `source` = 'ServiceDesk' WHERE (`id` = '4');
    ```
    
5.  Specify the value and ID as below:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = 'Service
    Name,Request Name,Host address,KPI name', `source` = 'ServiceDesk'
    WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the field blank.
    
    Specify the proxyhost value of CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    host>', `source` = 'ServiceDesk' WHERE (`id` = '10');
    ```
    
    Specify the proxyport value of CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    port>', `source` = 'ServiceDesk' WHERE (`id` = '11');
    ```
    
7.  Specify the proxyusername value of CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    username>', `source` = 'ServiceDesk' WHERE (`id` = '12');
    ```
    
8.  Specify the proxypassword value of CA Service Desk,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    password>', `source` = 'ServiceDesk' WHERE (`id` = '13');
    ```
    
9.  Specify the source value of CA Service Desk,
    
    At id = 16 (UTP Notification)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` =
    'ServiceDesk' WHERE (`id` = '16');
    ```
    
    At id = 17 (Latest\_Events)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` =
    'ServiceDesk' WHERE (`id` = '17');
    ```
    
    At id = 18 (App\_Names)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` =
    'ServiceDesk' WHERE (`id` = '18');
    ```
    
    At id = 19
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` =
    'ServiceDesk' WHERE (`id` = '19');
    ```
    
10.  Specify CA Service Desk routing ring id and routing id type:
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '<customer
     ID value>' WHERE (`id` = '20');
     ```
     
11.  Specify the ‘raise ticket value’ of CA Service Desk,
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'ServiceDesk' WHERE (`id` = '27');
     ```
     
12.  Specify the ‘ignore repeat signal’ value of CA Service Desk,
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '0',
     `source` = 'ServiceDesk' WHERE (`id` = '28');
     ```
     
13.  Specify the source value of the CA Service Desk
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'ServiceDesk' WHERE (`id` = '32');
     ```
     
14.  After executing all the previous queries, execute the below query to update the STATUS AS 1:
     
     ```
     UPDATE `appsone`.`external_configurations` SET `status` = '1' WHERE
     `source` = 'ServiceDesk';
     ```
     

**Next** — With the plugin activated, review the [Agents and Connectors Overview](agents-and-connectors/index.md) to confirm how UTP routes HEAL Signals to the ITSM plugin.
