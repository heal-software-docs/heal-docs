---
title: "Populate the Hostname in Events"
description: "Map target IPs to hostnames via a Redis key so ServiceNow events show the hostname."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.716Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "83661314-bb7a-47d3-974e-b6c3c995d830"
---

To populate the hostname in events, follow the below steps:

1.  Copy and paste the latest UTP build in the directory below (remove the old UTP from this location),
    
    &lt;a1home&gt;/Appsone\_Service/a1eventhandler/plugins
    
2.  Login to the redis cluster with the master redis IP and port.
    
    Add the key by executing the below command,
    
    HSET /utp/plugin/host-address UTP\_PLUGIN\_HOST-ADDRESS ‘{“&lt;TargetIP1&gt;”: “&lt;serverHostName1&gt;”, “&lt;TargetIP2&gt;”:”&lt;serverHostName2&gt;”}’
    
    **For Example**:
    
    HSET /utp/plugin/host-address UTP\_PLUGIN\_HOST-ADDRESS ‘{“192.0.2.182”: “HQServer111”, “192.0.2.183”:”HQServer112″}’
    
    Here, find the details below:
    
    -   **192.0.2.18** and **192.0.2.184** are the host addresses for which the hostname must be populated.
        
    -   **serverHostName** is the hostname that should be populated in a ticket.
        
    -   If the redis key doesn’t exist in the redis cluster, the Host Address will be added as the hostname.
        
3.  Edit the ServiceNow templates.
    1.  Open all ServiceNow templates where it is getting mounted.
    2.  Update the instance name attribute values as below.
        
        “u\_affected\_instance\_name”: “${LatestEvents\_HostName}”
        
    3.  Update the description attribute values as below.
        
        “u\_description”: “${LatestEvents},healPermalink:${HealPermalink}”
        
        This attribute update provides a link to access all the signal event details.
        
        **Note**: This attribute update is not mandatory (update the changes only if the signal event details are required).
        
    4.  Ensure it is added to all ServiceNow templates
4.  Restart A1EventHandler.
    
    **Note**: To configure the Signal page link to use the HAProxy IP and port instead of the UI-service IP and port in the ServiceNow tool, update the **healPermalink** value in the **plugin-details.json** file, which is mounted in the **A1EventHandler.nomad** file.
    
    **For Example:**
    
    “healPermalink”:”https://&lt;haproxy-ip&gt;:&lt;haproxy\_datarcvr\_port&gt;/heal-ui- service/#/problem/detail/{Account\_Identifier}?signalId={Signal\_ID}”
