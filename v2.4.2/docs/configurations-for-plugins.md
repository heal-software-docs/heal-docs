---
title: "CA Service Desk — Configurations for Plugin"
description: "CA Service Desk settings for the external_configurations table."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.895Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b14af4a0-7100-442f-9d70-067b874ca29e"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
| `itsm.name` | Use the value `ServiceDesk` (case-sensitive). |
| `itsm.server` | The URL of the ticketing application. |
| `itsm.requiredfields` | Specify the output of the key `service/a1eventhandler/itsm_requiredfields`. |
| `itsm.proxyhost` | If you connect to the plugin through a proxy server, the IP address of the proxy server. |
| `itsm.proxyport` | If you connect to the plugin through a proxy server, the port number of the proxy server. |
| `itsm.proxyusername` | If you connect to the plugin through a proxy server, the username for the proxy server. |
| `itsm.proxypassword` | If you connect to the plugin through a proxy server, the password for the proxy server. |
| `itsm.username` | The username for the ticketing application. |
| `itsm.password` | The password for the ticketing application, in encrypted form only. Do not use plain text. You can use the HEAL encryption tool to encrypt the password. |
| `itsm.raisetickets` | Use the value `1`. |
| `itsm.ignorerepeatsignal` | The default value is `0`. If you set it to `0`, UTP sends all HEAL signals to the plugins and does not ignore repeated signals. If you set it to `1`, UTP ignores repeated signals. |
| `itsm.priority` | The priority that UTP uses for the ITSM plugins when you configure multiple plugins: an integer from 1 to 4. If you configure a single plugin, use `1`. |
| `itsm.customerid` | The CA Service Desk customer ID. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes:

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'ServiceDesk', `source` = 'ServiceDesk'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL of the CA Service Desk server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<URL of the ServiceDesk>', `source` = 'ServiceDesk'
    WHERE (`id` = '2');
    ```
    
3.  Specify the CA Service Desk username:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<username>', `source` = 'ServiceDesk'
    WHERE (`id` = '3');
    ```
    
4.  Specify the CA Service Desk password:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<password>', `source` = 'ServiceDesk'
    WHERE (`id` = '4');
    ```
    
5.  Specify the value of ID 9 as follows:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'Service Name,Request Name,Host address,KPI name', `source` = 'ServiceDesk'
    WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the fields blank.
    1.  Specify the proxy host for CA Service Desk:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy host>', `source` = 'ServiceDesk'
        WHERE (`id` = '10');
        ```
        
    2.  Specify the proxy port for CA Service Desk:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy port>', `source` = 'ServiceDesk'
        WHERE (`id` = '11');
        ```
        
7.  Specify the proxy username for CA Service Desk:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy username>', `source` = 'ServiceDesk'
    WHERE (`id` = '12');
    ```
    
8.  Specify the proxy password for CA Service Desk:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy password>', `source` = 'ServiceDesk'
    WHERE (`id` = '13');
    ```
    
9.  Specify the source value of CA Service Desk for the following IDs:
    1.  ID 16 (UTP Notification):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'ServiceDesk'
        WHERE (`id` = '16');
        ```
        
    2.  ID 17 (Latest\_Events):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'ServiceDesk'
        WHERE (`id` = '17');
        ```
        
    3.  ID 18 (App\_Names):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'ServiceDesk'
        WHERE (`id` = '18');
        ```
        
    4.  ID 19:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'ServiceDesk'
        WHERE (`id` = '19');
        ```
        
10.  Specify the CA Service Desk routing ring ID and routing ID type:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '<customer ID value>'
     WHERE (`id` = '20');
     ```
     
11.  Specify the raise tickets value of CA Service Desk:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ServiceDesk'
     WHERE (`id` = '27');
     ```
     
12.  Specify the ignore repeat signal value of CA Service Desk:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '0', `source` = 'ServiceDesk'
     WHERE (`id` = '28');
     ```
     
13.  Specify the source value of CA Service Desk for ID 32:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ServiceDesk'
     WHERE (`id` = '32');
     ```
     
14.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'ServiceDesk';
     ```
     

<div class="admonition info"><p class="admonition-title">Next</p><p>With the plugin activated, review the <a href="../agents-and-connectors/">Agents and Connectors Overview</a> to confirm how UTP routes HEAL signals to the ITSM plugin.</p></div>
