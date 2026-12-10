---
title: "ManageEngine — Data Template Usage"
description: "POST and PUT templates that create and update ManageEngine tickets."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.053Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "66a489b0-471b-4c68-a8be-58c818b36c39"
---

The following templates generate, update and close tickets in ManageEngine.

## POST {#post}

This template generates the ticket in ManageEngine:

```json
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

## PUT {#put}

This template updates the ticket in ManageEngine:

```json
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

## POST\_Worklog {#post-worklog}

To close the ticket, you must fill in the `POST_Worklog` field by creating a worklog entry with the following template:

```json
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

## PUT\_Close {#put-close}

This template updates the closure information of a request:

```json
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
