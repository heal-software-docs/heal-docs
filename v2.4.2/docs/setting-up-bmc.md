---
title: "Setting Up BMC"
description: "Deploy and register the UTP plugin to connect HEAL with BMC."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.523Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "871cb8a7-c4d0-4b0e-b753-9c467abe49a3"
---

Follow these steps to set up the Unified Ticketing Plugin (UTP) for BMC:

1.  Go to the following folder:
    
    ```text
    <installer_path>/Appsone_Service/a1eventhandler/plugins
    ```
    
2.  Deploy the respective UTP build to the folder.
3.  Register the UTP plugin in A1EventHandler.
    1.  Create a common folder in the installer path for the UTP-related files. Use the `mkdir` command to create it:
        
        ```bash
        mkdir UTPFiles
        ```
        
    2.  After you create the folder, place the files in the following folder:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles
        ```
        
    3.  In the `UTPFiles` folder, create a `meta-template` folder and upload the BMC templates to it:
        
        -   `bmc_data_template.json`: Standard content for ticket creation.
        -   `bmc_update_data_template.json`: Based on your requirements. Typically the same as the create template, but without the `priority` and `Heal_Incident_Type` fields, because they may not work for updates.
        -   `bmc_close_data_template.json`: Customized for ticket closure based on your requirements.
        -   `bmc_event_data_template.json`: Template for events. You can customize it as needed.
        
        <div class="admonition info"><p class="admonition-title">Note</p><p>For sample templates, see <a href="../data-template-usage/">BMC — Data Template Usage</a>.</p></div>
        
    4.  Copy files from the A1EventHandler container:
        1.  To find the container ID, run the following command:
            
            ```bash
            docker ps | grep appsone-event
            ```
            
            The container ID is in the first column of the output.
            
        2.  To log in to the container, run the following command:
            
            ```bash
            docker exec -it <container_id> /bin/bash
            ```
            
        3.  Check the path of the `plugin-details.json` file in the container:
            
            ```text
            /opt/appsone-event-handler/config/plugin-details.json
            ```
            
        4.  To copy the `plugin-details.json` file from the container, run the following command:
            
            ```bash
            docker cp <container_id>:/opt/appsone-event-handler/config/plugin-details.json <installer_path>/Appsone_Service/conf/UTPFiles
            ```
            
            For example:
            
            ```bash
            docker cp <container_id>:/opt/appsone-event-handler/config/plugin-details.json /opt/heal/appnomic/Appsone_Service/conf/UTPFiles
            ```
            
    5.  Paste the copied files into the following folder:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles
        ```
        
    6.  To configure the UTP plugin, add the following section to the `plugin-details.json` file:
        
        ```json
        {
          "name": "UnifiedTicketingPlugin",
          "className": "com.appnomic.appsone.plugin.utp.UTPlugin",
          "eventType": [
            "NOTIFICATION_OUTPUT"
          ],
          "queueName": "a1-event-messages",
          "eventName": "UTPNotification",
          "contextDetails": {
            "healPermalink": "https://<heal_ui_ip>:<port>/heal-ui-service/#/problem/detail/{Account_Identifier}?signalId={Signal_ID}",
            "signalType": "EARLY_WARNING,Problem,Info,Event",
            "redis.ssl": "true",
            "redis.username": "<redis_username>",
            "redis.password": "<redis_password>",
            "redis.nodes": "<redis_nodes>",
            "redis.cluster.mode": "true",
            "opensearch.per.route.connections": "20",
            "opensearch.max.connections": "50"
          }
        }
        ```
        
        To get the values of the attributes, see the following table:
        
        | Attribute | Consul key |
        | --- | --- |
        | `redis.username` | `service/redis/username` |
        | `redis.password` | `service/redis/password/encrypted` |
        | `redis.nodes` | `service/redis/nodes` |
        
        For example:
        
        ```json
        {
          "name": "UnifiedTicketingPlugin",
          "className": "com.appnomic.appsone.plugin.utp.UTPlugin",
          "eventType": [
            "NOTIFICATION_OUTPUT"
          ],
          "queueName": "a1-event-messages",
          "eventName": "UTPNotification",
          "contextDetails": {
            "healPermalink": "https://192.0.2.4:8990/heal-ui-service/#/problem/detail/{Account_Identifier}?signalId={Signal_ID}",
            "signalType": "EARLY_WARNING,Problem,Info,Event",
            "redis.ssl": "true",
            "redis.username": "",
            "redis.password": "<base64_encoded_redis_password>",
            "redis.nodes": "192.0.2.4:9001,192.0.2.4:9002,192.0.2.70:9001,192.0.2.70:9002,192.0.2.5:9001,192.0.2.5:9002",
            "redis.cluster.mode": "true",
            "opensearch.per.route.connections": "20",
            "opensearch.max.connections": "50"
          }
        }
        ```
        
4.  Mount the configuration files in the A1EventHandler Docker container. To do this, add them to the `volumes` section of the following Nomad file:
    
    ```text
    /opt/<installer_path>/nomadFile/A1EventHandler.nomad
    ```
    
5.  Add the UTP files to the A1EventHandler Nomad file (remove the older files).
6.  Mount the following files in the `volumes` section of the A1EventHandler Nomad file:
    1.  Map the `plugin-details.json` file to A1EventHandler:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles/plugin-details.json:/opt/appsone-event-handler/config/plugin-details.json
        ```
        
    2.  Map the meta-templates in the `meta-template` folder to A1EventHandler:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles/meta-template/:/opt/appsone-event-handler/meta-template/
        ```
