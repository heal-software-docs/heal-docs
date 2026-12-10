---
title: "Setting Up Manage Engine"
description: "Deploy and register the Unified Ticketing Plugin (UTP) for ManageEngine."
reading_time: 2
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T08:04:47.187Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b8637b12-6507-4b4d-b415-c64160033e61"
---

Follow the below steps for setting up UTP:

1.  Navigate to the below folder.
    
    ```
    /<Installer path>/Appsone_Service/a1eventhandler/plugins
    ```
    
2.  Copy the utp-1.4.9.jar file to the folder.
3.  Register UTP Plugin in A1EventHandler.
    1.  Create a common directory in the installer path to place the UTP-related files (use the mkdir command to create the folder):
        
        ```
        mkdir UTPFiles
        ```
        
    2.  After the folder is created, place the files in the below directory:
        
        ```
        Installer path>/Appsone_Service/conf/UTPFiles
        ```
        
    3.  Follow the below steps to copy files from the appsone-eventhandler container.
        
        To check the container ID, execute the below command:
        
        ```
        docker ps | grep appsone-event
        ```
        
        For Example:
        
        ```
        d47451e469f1 appsone-event-handler:5.8.14"/opt/appsone-event-…" 47
        hours ago Up 47 hours
        A1Eventhandler-5990cdc0-044c-9eca-5270-8413f72ec0fb
        ```
        
        To login to the container, execute the below command:
        
        ```
        docker exec -it <container id> /bin/bash
        ```
        
        For Example:
        
        ```
        docker exec -it d47451e469f1 /bin/bash
        ```
        
        Check the container path of plugin-details.json file.
        
        ```
        /opt/appsone-event-handler/config/plugin-details.json
        ```
        
        To copy the plugin-details.json file from the container, execute the below command:
        
        ```
        docker cp <container id>:/opt/appsone-event-handler/config/plugin-
        details.json <Installer
        path>/Appsone_Service/a1eventhandler/conf/UTPFiles
        ```
        
        For Example:
        
        ```
        docker cp d47451e469f1:/opt/appsone-event-handler/config/plugin-
        details.json
        /opt/heal/appnomic/Appsone_Service/conf/UTPFiles
        ```
        
    4.  Paste the copied files in the below path:
        
        ```
        /Appsone_Service/conf/UTPFiles
        ```
        
    5.  Perform the JSON configuration for a UTP plugin.
        
        By adding the following section to the plugin-details.json file.
        
        ```
        {
        "name":"UnifiedTicketingPlugin",
        "className":"com.appnomic.appsone.plugin.utp.UTPlugin",
        "eventType":[
        "NOTIFICATION_OUTPUT"
        ],
        "queueName":"a1-event-messages",
        "eventName":"UTPNotification",
        "contextDetails":{
        "healPermalink":"https://<Enter the HEAL UI IP and port>/heal-ui
        service/#/problem/detail/{Account_Identifier}?signalId={Signal_ID}",
        "signalType":"EARLY_WARNING,Problem,Info",
        "redis.ssl":"true",
        "redis.username":"<Enter the user name of Redis. Refer the table
        below>",
        "redis.password":"<Enter the password of Redis. Refer the table
        below>",
        "redis.nodes":"<Enter the nodes of Redis. Refer the table below>",
        "redis.cluster.mode":"true",
        "opensearch.nodes":"<Enter the nodes of opensearch. Refer the table
        below>",
        "opensearch.protocol":"<Enter the protocol of opensearch. Refer the
        table below>",
        "opensearch.username":"<Enter the username of opensearch. Refer the
        table below>",
        "opensearch.password":"<Enter the password of opensearch. Refer the
        table below>",
        "opensearch.per.route.connections":"20",
        "opensearch.max.connections":"50"
        }
        ```
        
        ![](https://docs.healsoftware.ai/v2.4.1/assets/media/id_07f9e06f97_eae3b49db109.png)
        
        ![](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3a1b975733_483e6e9c61fb.png)
        
        To get the values of the attributes, refer to the below table:
        

| Attributes | Values |
| --- | --- |
| redis.username | service/redis/username |
| redis.password | service/redis/password/encrypted |
| redis.nodes | service/redis/nodes |
| opensearch.nodes | service/opensearch/nodes |
| opensearch.protocol | service/opensearch/protocol |
| opensearch.username | service/opensearch/username |
| opensearch.password | service/opensearch/password/encrypted |

For Example:

```
{
"name":"UnifiedTicketingPlugin",
"className":"com.appnomic.appsone.plugin.utp.UTPlugin",
"eventType":[ "NOTIFICATION_OUTPUT"
],
"queueName":"a1-event-messages",
"eventName":"UTPNotification",
"contextDetails":{
"healPermalink":"https://192.0.2.4:8990/heal-ui-
service/#/problem/detail/{Account_Identifier}?signalId={Signal_ID}",
"signalType":"EARLY_WARNING,Problem,Info",
"redis.ssl":"true",
"redis.username":"",
"redis.password":"<base64-password>",
"redis.nodes":"192.0.2.4:9001,192.0.2.4:9002,192.0.2.7
0:9001,192.0.2.7 0:9002,192.0.2.5:9001,192.0.2.5:9002",
"redis.cluster.mode":"true",
"opensearch.nodes":"192.0.2.69:9200,192.0.2.4:9200,192.0.2.88:9200",
"opensearch.protocol":"https",
"opensearch.username":"admin",
"opensearch.password":"<base64-encoded-password>","opensearch.per.route.connections":
"20",
"opensearch.max.connections":"50"
}
```

1.  Mount the following configuration files to the A1EventHandler docker container (add the configuration files to the volumes section).
    
    ```
    /opt/<Installer path>/nomadFile/A1EventHandler.nomad
    ```
    
2.  Add the UTP files in the A1Event handler nomad file.
    
    Note: Refer section “Data Template Usage”, to know how to create a meta- template.
    
3.  Mount the below files in the volume section of the A1 Event handler nomad.
    
    Map the JSON file located at directory Plugin details.json to the A1 Event handler.
    
    ```
    <Installerpath>/Appsone_Service/conf/UTPFiles/plugin-
    details.json:/opt/appsone-event- handler/config/plugin-details.json
    ```
    
    Map the meta templates in the directory to the A1 Event handler.
    
    ```
    <Installerpath>/Appsone_Service/conf/UTPFiles/meta-
    template/:/opt/appsone-event- handler/meta-template/
    ```
