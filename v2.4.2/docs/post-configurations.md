---
title: "Post Configurations"
description: "Run, stop, and check the Dynatrace Connector with Nomad commands."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.671Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2a2939b1-ee75-4554-95e6-e51a061efcd9"
---

Follow the steps below to be performed post the configuration of the connector:

1.  Run/stop/status check the connector container by executing the followingcommands:
    
    **Nomad**
    
    1.  Execute the command below to check the active services:
        
        ```
        nomad status
        ```
        
        -   To check specific service status:
            
            ```
            nomad status heal-dynatrace-connector(sevice name)
            ```
            
    2.  Execute the following command to start the connector:
        
        ```
        nomad run heal-dynatrace-connector.nomad
        ```
        
    3.  Execute the following command to stop the connector:
        
        ```
        nomad stop heal-dynatrace-connector(sevice name)
        ```
        
        **Docker**
        
        a. Execute the command below to run the connector container:
        
        ```
        sudo docker run -d -t --name="<container-name>" --add-host=haproxy.example:<ip address> ext-system-
        adapter:<tag>
        ```
        
        b. Execute the command below to check the active containers:
        
        ```
        docker ps
        ```
        
        c. Execute the following command to start the connector:
        
        ```
        docker start <container name>
        ```
        
    4.  Execute the following command to stop the connector:
        
        ```
        docker stop <container name>
        ```
