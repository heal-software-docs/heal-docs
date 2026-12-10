---
title: "SMAX — Configurations for Plugin"
description: "Add server, proxy, and credential settings to the external_configuration table."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:24.272Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "207d3c8a-5bdc-4421-aefa-e5a1649ccd0b"
---

## Supported Configurations {#supported-configurations}

Add configurations in the Percona database (in the external\_configuration table).

|  |  |  |
| --- | --- | --- |
|  | Attribute | Description |
|  | itsm.server | URL of the ticketing application. |
|  | itsm.requiredfields | Mention the output of the below key: service/a1eventhandler/itsm\_requiredfield s |
|  | itsm.poxyhost | If you need to connect to any of the plugins via a proxy server, then provide the IP address, Port number, User name, and Password for the respective plugin. |
|  | itsm.poxyport |  |
|  | itsm.poxypusername |  |
|  | itsm.poxypassword |  |
|  | itsm.username | User name for ticketing application. |
|  | itsm.password | Password for ticketing application. The value should be in encrypted format only. Do not provide plain text. You can use HEAL encryption tool to encrypt the password. Refer to the document: Encryption Tool.pdf |
|  | itsm.raisetickets | Specify value as 1 |
|  | itsm.ignorerepeatsignal | The default value for this attribute is 0. If you set this to 0, then UTP sends all HEAL Signals to the plugins without ignoring repeat Signals. In case the value is 0, UTP ignores repeated Signals. |
|  | itsm.priority | This is an integer UTP uses for the ITSM plugins when configuring multiple plugins. This can have values ranging from 1 to 4. If there’s a single plugin configured, specify the value as 1. |
|  | itsm.tenantid | SMAX issues a tenant id when you buy a subscription from them. |
|  | itsm.ignoreclosedsignal | The default value for this attribute is 0. If u set it to 0, UTP sends all closed signals for ticketing. If it is 1, it will ignore the closed signals. |
|  |  |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Execute following queries to provide values for these attributes in Percona database:

1.  Specify the name of plugin.
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = 'SMAX',
    `source` = 'SMAX' WHERE (`id` = '1');
    ```
    
2.  Specify the SMAX server URL
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<URL of
    the SMAX>', `source` = 'SMAX' WHERE (`id` = '2');
    ```
    
3.  Specify the username of the SMAX,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<useranme>', `source` = 'SMAX' WHERE (`id` = '3');
    ```
    
4.  Specify the password of the SMAX
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` =
    '<password>', `source` = 'SMAX' WHERE (`id` = '4');
    ```
    
5.  Specify the value and ID as below:
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = 'Service',
    `source` = 'SMAX' WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the field blank.
    
    Specify the proxyhost value of SMAX
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    host>', `source` = 'SMAX' WHERE (`id` = '10');
    ```
    
    Specify the proxyport value of SMAX
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    port>', `source` = 'SMAX' WHERE (`id` = '11');
    ```
    
7.  Specify the proxyusername value of SMAX,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    username>', `source` = 'SMAX' WHERE (`id` = '12');
    ```
    
8.  Specify the proxypassword value of SMAX,
    
    ```
    UPDATE `appsone`.`external_configurations` SET `value` = '<proxy
    password>', `source` = 'SMAX' WHERE (`id` = '13');
    ```
    
9.  Specify the source value of SMAX
    
    At id = 16 (UTP Notification)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` = 'SMAX'
    WHERE (`id` = '16');
    ```
    
    At id = 17 (Latest\_Events)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` = 'SMAX'
    WHERE (`id` = '17');
    ```
    
    At id = 18 (App\_Names)
    
    ```
    UPDATE `appsone`.`external_configurations` SET `source` = 'SMAX'
    WHERE (`id` = '18');
    ```
    
10.  Specify the ‘severity’ of SMAX
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '<info>',
     `source` = 'SMAX' WHERE (`id` = '23');
     ```
     
11.  Specify the ‘raise ticket value’ of SMAX
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'SMAX' WHERE (`id` = '27');
     ```
     
12.  Specify the ‘ignore repeat signal’ value of SMAX
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '0',
     `source` = 'SMAX' WHERE (`id` = '28');
     ```
     
13.  Specify the tenant ID of SMAX
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '<tenanID>'
     WHERE (`id` = '31');
     ```
     
14.  Specify the ‘ignore closed signal’ value of SMAX
     
     ```
     UPDATE `appsone`.`external_configurations` SET `value` = '1',
     `source` = 'SMAX' WHERE (`id` = '32');
     ```
     
15.  After executing all the previous queries, execute the below query to update the STATUS AS 1:
     
     ```
     UPDATE `appsone`.`external_configurations` SET `status` = '1' WHERE
     `source` = 'SMAX';
     ```
