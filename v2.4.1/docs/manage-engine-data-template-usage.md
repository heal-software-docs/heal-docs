---
title: "Manage Engine — Data Template Usage"
description: "POST and PUT data templates for creating and updating ManageEngine tickets."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.079Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2593662b-a5c8-4ce0-ae44-3127b9a30f72"
---

1.  POST: To generate the ticket in ManageEngine.
    
    ```
    {
    "request": {
    "subject": "${Testing_API}",
    "description": "${description}",
    "requester": {
    "id": "${id}",
    "name": "${administrator}."
    },
    "impact_details": "${impact_details}",
    "status": {
    "name": "${name}"
    }
    }
    }
    ```
    
2.  PUT: To update the ticket in ManageEngine.
    
    ```
    {
    "request": {
    "mode": {
    "name": "Web Form",
    "id": "2"
    },
    "subject": "${signalID}",
    "description": "${signal_description}",
    "impact_details": "${impact_details}",
    "priority": {
    "color": "#ff6600",
    "name": "Medium",
    "id": "3"
    },
    "request_type": {
    "name": "Incident",
    "id": "304"
    },
    "group": {
    "name": "DCInfra"
    },
    "resolution": {
    "content": "${content}"
    }
    }
    }
    ```
    
3.  POST\_Worklog: To close the ticket, it is mandatory to fill in the “POST\_Worklog” field, by creating the worklog entry using the template below.
    
    ```
    {
    "worklog": {
    "owner": {
    "id": "${id}"
    },
    "time_spent": {
    "hours": "${No_of_hours}",
    "minutes": "${No_of_minutes}"
    },
    "description": "${Description}"
    }
    }
    ```
    
4.  PUT\_Close: To update the closure information of a request.
    
    ```
    {
    "request": {
    "closure_info": {
    "requester_ack_resolution": "${requester_ack_resolution}",
    "requester_ack_comments": "${requester_ack_comments}",
    "closure_comments": "${closure_comments}",
    "closure_code": {
    "name": "${closure_code_name}"
    }
    }
    }
    }
    ```
