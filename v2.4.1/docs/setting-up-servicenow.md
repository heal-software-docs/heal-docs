---
title: "Setting Up ServiceNow"
description: "Deploy the UTP plugin jar and templates to integrate ServiceNow with A1 Event Handler."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T08:04:47.391Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6647078e-8525-4e9c-add6-c88fe9f9d0c9"
---

Follow the steps below for setting up ServiceNow:

1.  Navigate to the folder below, /&lt;Installer path&gt;/Appsone\_Service/a1eventhandler/plugins
2.  Copy the **utp-4.0.1.jar****\-with-dependencies.jar** file to the folder.
    
    **For Information**:
    
    -   The HEAL 2.X installer includes the build by default.
        
    -   If there are updates on the existing user, replace them with the latest jar file.
        
3.  Register UTP Plugin in A1EventHandler.
    1.  Create a common directory in the installer path to place the UTP-related files (use the **mkdir** command to create the folder):
        
        mkdir UTPFiles
        
    2.  After the folder is created, place the files in the below directory:
        
        &lt;Installer path&gt;/Appsone\_Service/conf/UTPFiles
        
    3.  Follow the steps below to copy files from the **appsone-eventhandler** container.
        
        To check the **container ID**, execute the command below: docker ps | grep appsone-event
        
        **For Example:**
        
        d47451e469f1 appsone-event-handler:5.8.14″/opt/appsone-event-…” 47 hours ago Up 47 hours A1Eventhandler-5990cdc0-044c-9eca-5270-413f72ec0fb
        
        To log in to the container, execute the command below:
        
        docker exec -it &lt;container id&gt; /bin/bash
        
        **For Example:**
        
        docker exec -it d47451e469f1 /bin/bash
        
        Check the container path of the **plugin-details.json** file.
        
        /opt/appsone-event-handler/config/plugin-details.json
        
        To copy the **plugin-details.json** file from the container, execute the command below:
        
        docker cp &lt;container id&gt;:/opt/appsone-event-handler/config/plugin-details.json &lt;Installer path&gt;/Appsone\_Service/a1eventhandler/conf/UTPFiles
        
        **For Example:**
        
        docker cp d47451e469f1:/opt/appsone-event-handler/config/plugin-details.json /opt/heal/appnomic/Appsone\_Service/conf/UTPFiles
        
        Perform the **JSON** configuration for a UTP plugin, by adding the following section to the **plugin-** **details.json** file.
        
    4.  Perform the JSON configuration for a UTP plugin.
        
        By adding the following section to the plugin-details.json file.
        
        { “name”:”UnifiedTicketingPlugin”, “className”:”com.appnomic.appsone.plugin.utp.UTPlugin”, “eventType”:\[ “NOTIFICATION\_OUTPUT” \], “queueName”:”a1-event-messages”, “eventName”:”UTPNotification”, “contextDetails”:{ “healPermalink”:”https://&lt;Enter the HEAL UI IP and port&gt;/heal-ui service/#/problem/detail/{Account\_Identifier}?signalId={Signal\_ID}”, “signalType”:”EARLY\_WARNING,Problem,Info”, “redis.ssl”:”true”, “redis.username”:”&lt;Enter the user name of Redis. Refer the table below&gt;”, “redis.password”:”&lt;Enter the password of Redis. Refer the table below&gt;”, “redis.nodes”:”&lt;Enter the nodes of Redis. Refer the table below&gt;”, “redis.cluster.mode”:”true”, “opensearch.nodes”:”&lt;Enter the nodes of opensearch. Refer the table below&gt;”, “opensearch.protocol”:”&lt;Enter the protocol of opensearch. Refer the table below&gt;”, “opensearch.username”:”&lt;Enter the username of opensearch. Refer the table below&gt;”, “opensearch.password”:”&lt;Enter the password of opensearch. Refer the table below&gt;”, “opensearch.per.route.connections”:”20″, “opensearch.max.connections”:”50″ } “request.connection.timeout”:”600″, “socket.connection.timeout”:”600″ }
        
        To get the values of the attributes, refer to the table below:
        

| Attributes | Values |
| --- | --- |
| redis.username | service/redis/username |
| redis.password | service/redis/password/encrypted |

| redis.nodes | service/redis/nodes |
| --- | --- |
| opensearch.nodes | service/opensearch/nodes |
| opensearch.protocol | service/opensearch/protocol |
| opensearch.username | service/opensearch/username |
| opensearch.password | service/opensearch/password/encrypted |

**For Example:**

{ “name”:”UnifiedTicketingPlugin”, “className”:”com.appnomic.appsone.plugin.utp.UTPlugin”, “eventType”:\[ “NOTIFICATION\_OUTPUT” \], “queueName”:”a1-event-messages”, “eventName”:”UTPNotification”, “contextDetails”:{ “healPermalink”:”https://192.0.2.4:8990/heal-ui-service/#/ problem/detail/{Account\_Identifier}?signalId={Signal\_ID}”, “signalType”:”EARLY\_WARNING,Problem,Info”, “redis.ssl”:”true”, “redis.username”:””, “redis.password”:”&lt;base64-password&gt;”, “redis.nodes”:”192.0.2.4:9001,192.0.2.4:9002,192.0.2.7 0:9001,192.0.2.7 0:9002,192.0.2.5:9001,192.0.2.5:9002″, “redis.cluster.mode”:”true”, “opensearch.nodes”:”192.0.2.69:9200,192.0.2.4:9200,192.0.2.88:9200″, “opensearch.protocol”:”https”, “opensearch.username”:”admin”, “opensearch.password”:”&lt;base64-encoded-password&gt;”, “opensearch.per.route.connections”:”20″, “opensearch.max.connections”:”50″

```
}
```

“request.connection.timeout”:”600″, “socket.connection.timeout”:”600″ }

1.  Mount the following configuration files to the A1EventHandler docker container (add the configuration files to the volumes section).
    
    /opt/&lt;Installer path&gt;/nomadFile/A1EventHandler.nomad
    
2.  Add the UTP files in the A1Event handler nomad file.
    
    **Note**: Refer section “**Data Template Usage**“, to know how to create a **meta-template**.
    
3.  Mount the files below in the volume section of the A1 Event handler nomad.
    
    Map the **JSON** file located in the directory **Plugin****details.json** to the A1 Event handler.
    
    &lt;Installerpath&gt;/Appsone\_Service/conf/UTPFiles/plugin-details.json:/opt/appsone-event- handler/config/plugin-details.json
    
    Map the **meta templates** in the directory to the A1 Event handler.
    
    &lt;Installerpath&gt;/Appsone\_Service/conf/UTPFiles/metatemplate/:/opt/appsone-event- handler/meta-template/
