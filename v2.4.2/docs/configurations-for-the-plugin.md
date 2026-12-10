---
title: "SMAX — Configurations for Plugin"
description: "SMAX plugin settings for the external_configurations table."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.176Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "44e4741c-11d3-4c50-a1af-42c56e00dc37"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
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
| `itsm.tenantid` | The tenant ID that SMAX issues when you buy a SMAX subscription. |
| `itsm.ignoreclosedsignal` | The default value is `0`. If you set it to `0`, UTP sends all closed signals for ticketing. If you set it to `1`, UTP ignores closed signals. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes:

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'SMAX', `source` = 'SMAX'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL of the SMAX server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<URL of the SMAX>', `source` = 'SMAX'
    WHERE (`id` = '2');
    ```
    
3.  Specify the SMAX username:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<username>', `source` = 'SMAX'
    WHERE (`id` = '3');
    ```
    
4.  Specify the SMAX password:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<password>', `source` = 'SMAX'
    WHERE (`id` = '4');
    ```
    
5.  Specify the value of ID 9 as follows:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'Service', `source` = 'SMAX'
    WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the fields blank.
    1.  Specify the proxy host for SMAX:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy host>', `source` = 'SMAX'
        WHERE (`id` = '10');
        ```
        
    2.  Specify the proxy port for SMAX:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy port>', `source` = 'SMAX'
        WHERE (`id` = '11');
        ```
        
7.  Specify the proxy username for SMAX:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy username>', `source` = 'SMAX'
    WHERE (`id` = '12');
    ```
    
8.  Specify the proxy password for SMAX:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy password>', `source` = 'SMAX'
    WHERE (`id` = '13');
    ```
    
9.  Specify the source value of SMAX for the following IDs:
    1.  ID 16 (UTP Notification):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'SMAX'
        WHERE (`id` = '16');
        ```
        
    2.  ID 17 (Latest\_Events):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'SMAX'
        WHERE (`id` = '17');
        ```
        
    3.  ID 18 (App\_Names):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'SMAX'
        WHERE (`id` = '18');
        ```
        
10.  Specify the severity of SMAX:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '<info>', `source` = 'SMAX'
     WHERE (`id` = '23');
     ```
     
11.  Specify the raise tickets value of SMAX:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'SMAX'
     WHERE (`id` = '27');
     ```
     
12.  Specify the ignore repeat signal value of SMAX:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '0', `source` = 'SMAX'
     WHERE (`id` = '28');
     ```
     
13.  Specify the tenant ID of SMAX:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '<tenantID>'
     WHERE (`id` = '31');
     ```
     
14.  Specify the ignore closed signal value of SMAX:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'SMAX'
     WHERE (`id` = '32');
     ```
     
15.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'SMAX';
     ```
