---
title: "BMC — Populate the Hostname in Events"
description: "Show the server hostname in BMC events through a Redis key."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.606Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1dfead71-9b21-4e99-83dc-3ab9ce610204"
---

To populate the hostname in events, follow these steps:

1.  Copy the latest UTP build to the following folder, and remove the old UTP build from this folder:
    
    ```text
    <a1home>/Appsone_Service/a1eventhandler/plugins
    ```
    
2.  Log in to the Redis cluster with the master Redis IP and port, and add the key with the following command:
    
    ```text
    HSET /utp/plugin/host-address UTP_PLUGIN_HOST-ADDRESS '{"<TargetIP1>": "<serverHostName1>", "<TargetIP2>":"<serverHostName2>"}'
    ```
    
    For example:
    
    ```text
    HSET /utp/plugin/host-address UTP_PLUGIN_HOST-ADDRESS '{"192.0.2.182": "HQServer111", "192.0.2.183":"HQServer112"}'
    ```
    
    The details are as follows:
    
    -   `192.0.2.182` and `192.0.2.183` are the host addresses for which the hostname must be populated.
    -   `<serverHostName1>` and `<serverHostName2>` are the hostnames that should be populated in the ticket.
    -   If the Redis key does not exist in the Redis cluster, the host address is added as the hostname.
3.  Edit the BMC templates.
    1.  Open all BMC templates at the location where they are mounted.
    2.  Add the `${LatestEvents_HostName}` parameter to the `msg` attribute, as shown below:
        
        ```text
        "msg": "${SignalDescription},${LatestEvents_InstanceName},${LatestEvents_HostAddress},${LatestEvents_HostName},${LatestEvents_KpiName},${LatestEvents_value},${KPIAttribute},${LatestEvents_EventDetectedTime},${Signal_Type}"
        ```
        
    3.  Make sure that the parameter is added to all BMC templates.
4.  Restart A1EventHandler.
