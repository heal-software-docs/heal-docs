---
title: "Setting Up ServiceNow"
description: "Deploy the UTP plugin to connect HEAL with ServiceNow."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.663Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3581e44d-893a-4b83-8d1c-18bfd9a68cb9"
---

Follow these steps to set up the Unified Ticketing Plugin (UTP) for ServiceNow:

1.  Go to the following folder:
    
    ```text
    <installer_path>/Appsone_Service/a1eventhandler/plugins
    ```
    
2.  Copy the `utp-4.0.1.jar-with-dependencies.jar` file to the folder.
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>The HEAL 2.X installer includes the build by default.</p><p>If you are an existing user and an update is available, replace the jar file with the latest one.</p></div>
    
3.  Register the UTP plugin in A1EventHandler.
    1.  Create a common folder in the installer path for the UTP-related files. Use the `mkdir` command to create it:
        
        ```bash
        mkdir UTPFiles
        ```
        
    2.  After you create the folder, place the files in the following folder:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles
        ```
        
    3.  Copy files from the A1EventHandler container:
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
            
    4.  To configure the UTP plugin, add the following section to the `plugin-details.json` file:
        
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
            "signalType": "EARLY_WARNING,Problem,Info",
            "redis.ssl": "true",
            "redis.username": "<redis_username>",
            "redis.password": "<redis_password>",
            "redis.nodes": "<redis_nodes>",
            "redis.cluster.mode": "true",
            "opensearch.nodes": "<opensearch_nodes>",
            "opensearch.protocol": "<opensearch_protocol>",
            "opensearch.username": "<opensearch_username>",
            "opensearch.password": "<opensearch_password>",
            "opensearch.per.route.connections": "20",
            "opensearch.max.connections": "50"
          },
          "request.connection.timeout": "600",
          "socket.connection.timeout": "600"
        }
        ```
        
        To get the values of the attributes, see the following table:
        
        | Attribute | Consul key |
        | --- | --- |
        | `redis.username` | `service/redis/username` |
        | `redis.password` | `service/redis/password/encrypted` |
        | `redis.nodes` | `service/redis/nodes` |
        | `opensearch.nodes` | `service/opensearch/nodes` |
        | `opensearch.protocol` | `service/opensearch/protocol` |
        | `opensearch.username` | `service/opensearch/username` |
        | `opensearch.password` | `service/opensearch/password/encrypted` |
        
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
            "signalType": "EARLY_WARNING,Problem,Info",
            "redis.ssl": "true",
            "redis.username": "",
            "redis.password": "<base64_encoded_redis_password>",
            "redis.nodes": "192.0.2.4:9001,192.0.2.4:9002,192.0.2.70:9001,192.0.2.70:9002,192.0.2.5:9001,192.0.2.5:9002",
            "redis.cluster.mode": "true",
            "opensearch.nodes": "192.0.2.69:9200,192.0.2.4:9200,192.0.2.88:9200",
            "opensearch.protocol": "https",
            "opensearch.username": "admin",
            "opensearch.password": "<base64_encoded_opensearch_password>",
            "opensearch.per.route.connections": "20",
            "opensearch.max.connections": "50"
          },
          "request.connection.timeout": "600",
          "socket.connection.timeout": "600"
        }
        ```
        
4.  Mount the configuration files in the A1EventHandler Docker container. To do this, add them to the `volumes` section of the following Nomad file:
    
    ```text
    /opt/<installer_path>/nomadFile/A1EventHandler.nomad
    ```
    
5.  Add the UTP files to the A1EventHandler Nomad file.
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>To create a meta-template, see <a href="../servicenow-data-template-usage/">ServiceNow — Data Template Usage</a>.</p></div>
    
6.  Mount the following files in the `volumes` section of the A1EventHandler Nomad file:
    1.  Map the `plugin-details.json` file to A1EventHandler:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles/plugin-details.json:/opt/appsone-event-handler/config/plugin-details.json
        ```
        
    2.  Map the meta-templates in the `meta-template` folder to A1EventHandler:
        
        ```text
        <installer_path>/Appsone_Service/conf/UTPFiles/meta-template/:/opt/appsone-event-handler/meta-template/
        ```
