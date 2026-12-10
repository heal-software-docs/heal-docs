---
title: "ServiceNow — Populate the Hostname in Events"
description: "Show the server hostname in ServiceNow events through a Redis key."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.853Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64274424-6d00-4ecf-a339-ba10de9631a9"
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
3.  Edit the ServiceNow templates.
    1.  Open all ServiceNow templates at the location where they are mounted.
    2.  Update the value of the instance name attribute as follows:
        
        ```text
        "u_affected_instance_name": "${LatestEvents_HostName}"
        ```
        
    3.  Update the value of the description attribute as follows:
        
        ```text
        "u_description": "${LatestEvents},healPermalink:${HealPermalink}"
        ```
        
        This update adds a link to access all the signal event details.
        
        <div class="admonition info"><p class="admonition-title">Note</p><p>This update is not mandatory. Make it only if the signal event details are required.</p></div>
        
    4.  Make sure that these updates are made in all ServiceNow templates.
4.  Restart A1EventHandler.
    
    <div class="admonition info"><p class="admonition-title">Note</p><p>To configure the Signal page link to use the HAProxy IP and port instead of the UI-service IP and port in the ServiceNow tool, update the <code>healPermalink</code> value in the <code>plugin-details.json</code> file, which is mounted in the <code>A1EventHandler.nomad</code> file. For example:</p><pre><code class="language-text">"healPermalink":"https://&lt;haproxy_ip&gt;:&lt;haproxy_datarcvr_port&gt;/heal-ui-service/#/problem/detail/{Account_Identifier}?signalId={Signal_ID}"</code></pre></div>
