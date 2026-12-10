---
title: "PagerDuty — Configurations for Plugin"
description: "PagerDuty plugin settings for the external_configurations table."
reading_time: 3
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.090Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7c784082-3e14-4471-8356-80302ea16e2e"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
| `itsm.name` | Use the value `PagerDuty` (case-sensitive). |
| `itsm.server` | The URL of the ticketing application. |
| `itsm.requiredfields` | Specify the output of the key `service/a1eventhandler/itsm_requiredfields`. |
| `itsm.proxyhost` | If you connect to the plugin through a proxy server, the IP address of the proxy server. |
| `itsm.proxyport` | If you connect to the plugin through a proxy server, the port number of the proxy server. |
| `itsm.proxyusername` | If you connect to the plugin through a proxy server, the username for the proxy server. |
| `itsm.proxypassword` | If you connect to the plugin through a proxy server, the password for the proxy server. |
| `itsm.raisetickets` | UTP uses this value to decide whether to raise a ticket or send an event to the ITSM plugin. The default value is `true`. If you set it to `false`, UTP does not raise tickets for HEAL signals and sends all HEAL signals as they are to the plugins. If the value is `true`, UTP raises tickets in the ITSM plugin. |
| `itsm.ignorerepeatsignal` | The default value is `true`. If you set it to `false`, UTP sends all HEAL signals to the plugins and does not ignore repeated signals. If the value is `true`, UTP ignores repeated signals. |
| `itsm.priority` | The priority that UTP uses for the ITSM plugins when you configure multiple plugins: an integer from 1 to 4. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes:

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'PagerDuty', `source` = 'PagerDuty'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL of the PagerDuty server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<URL of Pager Duty>', `source` = 'PagerDuty'
    WHERE (`id` = '2');
    ```
    
3.  Specify the PagerDuty username:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<username>', `source` = 'PagerDuty'
    WHERE (`id` = '3');
    ```
    
4.  Specify the PagerDuty password:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<password>', `source` = 'PagerDuty'
    WHERE (`id` = '4');
    ```
    
5.  Specify the value of ID 9 as follows:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '"Service Name,Request Name,Host address,KPI name', `source` = 'PagerDuty'
    WHERE (`id` = '9');
    ```
    
6.  Specify the proxy details if they are available; otherwise, leave the fields blank.
    1.  Specify the proxy host for PagerDuty:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy host>', `source` = 'PagerDuty'
        WHERE (`id` = '10');
        ```
        
    2.  Specify the proxy port for PagerDuty:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<proxy port>', `source` = 'PagerDuty'
        WHERE (`id` = '11');
        ```
        
7.  Specify the proxy username for PagerDuty:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy username>', `source` = 'PagerDuty'
    WHERE (`id` = '12');
    ```
    
8.  Specify the proxy password for PagerDuty:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<proxy password>', `source` = 'PagerDuty'
    WHERE (`id` = '13');
    ```
    
9.  Specify the source value of PagerDuty for the following IDs:
    1.  ID 16 (UTP Notifications):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'PagerDuty'
        WHERE (`id` = '16');
        ```
        
    2.  ID 17 (Latest\_Events):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'PagerDuty'
        WHERE (`id` = '17');
        ```
        
    3.  ID 18 (App\_Names):
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'PagerDuty'
        WHERE (`id` = '18');
        ```
        
    4.  ID 19:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `source` = 'PagerDuty'
        WHERE (`id` = '19');
        ```
        
10.  Specify the PagerDuty integration key:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '<integration key>'
     WHERE (`id` = '21');
     ```
     
11.  Specify the trigger value of PagerDuty:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = 'trigger'
     WHERE (`id` = '22');
     ```
     
12.  Specify the ignore repeat signal value of PagerDuty:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = 'info'
     WHERE (`id` = '23');
     ```
     
13.  Specify the raise tickets value of PagerDuty:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'PagerDuty'
     WHERE (`id` = '27');
     ```
     
14.  Specify the ignore repeat signal value of PagerDuty:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '0', `source` = 'PagerDuty'
     WHERE (`id` = '28');
     ```
     
15.  Specify the ignore closed signal value of PagerDuty:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'PagerDuty'
     WHERE (`id` = '32');
     ```
     
16.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'PagerDuty';
     ```
