---
title: "ServiceNow — Configurations for Plugin"
description: "ServiceNow plugin settings for the external_configurations table."
reading_time: 5
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.688Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "146a750c-a28b-43b9-8b56-eb0209a95768"
---

## Supported Configurations {#supported-configurations}

Add the configurations to the `external_configurations` table in the Percona database.

| Attribute | Description |
| --- | --- |
| `itsm.name` | Use the value `ServiceNow` (case-sensitive). |
| `itsm.server` | The URL of the ticketing application. |
| `itsm.requiredfields` | Specify the output of the key `service/a1eventhandler/itsm_requiredfields`. |
| `itsm.proxyhost` | If you connect to the plugin through a proxy server, the IP address of the proxy server. |
| `itsm.proxyport` | If you connect to the plugin through a proxy server, the port number of the proxy server. |
| `itsm.proxyusername` | If you connect to the plugin through a proxy server, the username for the proxy server. |
| `itsm.proxypassword` | If you connect to the plugin through a proxy server, the password for the proxy server. |
| `itsm.username` | The username for the ticketing application. |
| `itsm.password` | The password for the ticketing application, in encrypted form only. Do not use plain text. You can use the HEAL encryption tool to encrypt the password. |
| `itsm.oauth` | Set this attribute if you use OAuth. |
| `itsm.clientid` | The client ID for the OAuth protocol. |
| `itsm.clientsecret` | The client secret for the OAuth protocol. |
| `itsm.webservicename` | The name of the web service that you created in the ServiceNow portal. |
| `itsm.raisetickets` | UTP uses this value to decide whether to raise a ticket or send an event to the ITSM plugin. The default value is `true`. If you set it to `0`, UTP does not raise tickets for HEAL signals and sends all HEAL signals as they are to the plugins. If you set it to `1`, UTP raises tickets in the ITSM plugin. |
| `itsm.ignorerepeatsignal` | The default value is `0`. If you set it to `0`, UTP sends all HEAL signals to the plugins and does not ignore repeated signals. If you set it to `1`, UTP ignores repeated signals. |
| `itsm.priority` | The priority that UTP uses for the ITSM plugins when you configure multiple plugins: an integer from 1 to 4. If you configure a single plugin, use `1`. |
| `itsm.midserver` | The MID Server URL for raising events. UTP uses this attribute only when you set `itsm.raisetickets` to `false`. |
| `itsm.web.service.api.endpoint` | The endpoint: either `api/now/table/em_event` or `/api/global/em/jsonv2`. |
| `itsm.web.service.template.format` | The default value is `true`. |

## Database Queries for Configuring a Plugin {#database-queries-for-configuring-a-plugin}

Run the following queries in the Percona database to provide the values for these attributes.

### Generating Tickets in ServiceNow {#generating-tickets-in-servicenow}

1.  Specify the name of the plugin:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'ServiceNow', `source` = 'ServiceNow'
    WHERE (`id` = '1');
    ```
    
2.  Specify the URL of the ServiceNow server:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<URL of ServiceNow>', `source` = 'ServiceNow'
    WHERE (`id` = '2');
    ```
    
3.  Specify the ServiceNow username:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<Username>', `source` = 'ServiceNow'
    WHERE (`id` = '3');
    ```
    
4.  Specify the ServiceNow password:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<password>', `source` = 'ServiceNow'
    WHERE (`id` = '4');
    ```
    
5.  Specify the authentication value of ServiceNow:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<auth value>', `source` = 'ServiceNow'
    WHERE (`id` = '5');
    ```
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>By default, the auth value is <code>0</code>.</p></div>
    
6.  Specify the client ID of ServiceNow:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '""', `source` = 'ServiceNow'
    WHERE (`id` = '6');
    ```
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>If ServiceNow has a client ID, specify it here; otherwise, set it to <code>""</code>.</p></div>
    
7.  Specify the client secret of ServiceNow:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '""', `source` = 'ServiceNow'
    WHERE (`id` = '7');
    ```
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>If ServiceNow has a client secret, specify it here; otherwise, set it to <code>""</code>.</p></div>
    
8.  Specify the value of ID 9 as follows:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = 'Service Name, Request Name, Host address, KPI name, KPI attribute, Value, Unit, Operation', `source` = 'ServiceNow'
    WHERE (`id` = '9');
    ```
    
9.  Specify the proxy details if they are available; otherwise, leave the fields blank.
    1.  Specify the proxy host for ServiceNow:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxyhost value>', `source` = 'ServiceNow'
        WHERE (`id` = '10');
        ```
        
    2.  Specify the proxy port for ServiceNow:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxyport value>', `source` = 'ServiceNow'
        WHERE (`id` = '11');
        ```
        
    3.  Specify the proxy username for ServiceNow:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxyusername value>', `source` = 'ServiceNow'
        WHERE (`id` = '12');
        ```
        
    4.  Specify the proxy password for ServiceNow:
        
        ```sql
        UPDATE `appsone`.`external_configurations`
        SET `value` = '<itsm.proxypassword>', `source` = 'ServiceNow'
        WHERE (`id` = '13');
        ```
        
10.  Specify the source value of ServiceNow for the following IDs:
     1.  ID 16 (UTP Notification):
         
         ```sql
         UPDATE `appsone`.`external_configurations`
         SET `source` = 'ServiceNow'
         WHERE (`id` = '16');
         ```
         
     2.  ID 17 (Latest\_Events):
         
         ```sql
         UPDATE `appsone`.`external_configurations`
         SET `source` = 'ServiceNow'
         WHERE (`id` = '17');
         ```
         
     3.  ID 18 (App\_Names):
         
         ```sql
         UPDATE `appsone`.`external_configurations`
         SET `source` = 'ServiceNow'
         WHERE (`id` = '18');
         ```
         
     4.  ID 19 (suppression interval value):
         
         ```sql
         UPDATE `appsone`.`external_configurations`
         SET `source` = 'ServiceNow'
         WHERE (`id` = '19');
         ```
         
11.  Specify the web service name of ServiceNow:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '<provide the webservicename>', `source` = 'ServiceNow'
     WHERE (`id` = '24');
     ```
     
12.  Specify the raise tickets value of ServiceNow:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ServiceNow'
     WHERE (`id` = '27');
     ```
     
13.  Specify the ignore repeat signal value of ServiceNow:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '1', `source` = 'ServiceNow'
     WHERE (`id` = '28');
     ```
     
14.  Specify the ignore closed signal value of ServiceNow:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `value` = '0', `source` = 'ServiceNow'
     WHERE (`id` = '32');
     ```
     
15.  After you run all the previous queries, run the following query to set the status to 1:
     
     ```sql
     UPDATE `appsone`.`external_configurations`
     SET `status` = '1'
     WHERE `source` = 'ServiceNow';
     ```
     
     For example:
     
     ![Query output listing the ServiceNow rows of the external_configurations table](https://docs.healsoftware.ai/v2.4.2/assets/media/id_2a2ce3a134_33f07041e54d-r1.png)
     

### Sending HEAL Events to ServiceNow {#sending-heal-events-to-servicenow}

To send the HEAL events to ServiceNow, keep the other ServiceNow queries and update only ID 27:

```sql
UPDATE `appsone`.`external_configurations`
SET `value` = '0'
WHERE (`id` = '27');
```

For example:

![Query output of the ServiceNow configuration rows with itsm.raisetickets set to 0](https://docs.healsoftware.ai/v2.4.2/assets/media/id_64b30f8274_ff419fd536e6-r1.png)

### Sending HEAL Events to the MID Server {#sending-heal-events-to-the-mid-server}

To send the HEAL events to the MID Server, keep the other ServiceNow queries and update only IDs 27 and 29:

1.  Update ID 27:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '0'
    WHERE (`id` = '27');
    ```
    
2.  Update ID 29 with the MID Server details:
    
    ```sql
    UPDATE `appsone`.`external_configurations`
    SET `value` = '<mid server details>'
    WHERE (`id` = '29');
    ```
    

For example:

![Query output of the ServiceNow configuration rows with the itsm.midserver URL set](https://docs.healsoftware.ai/v2.4.2/assets/media/id_3e7f5266f3_b4f5ae005c5b-r1.png)

<div class="admonition info"><p class="admonition-title">Next</p><p>Return to <a href="../setting-up-servicenow/">Setting Up ServiceNow</a> to verify the connection details and web service configuration.</p></div>
