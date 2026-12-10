---
title: "Azure Event Hub KPI reference"
description: "KPI names, identifiers, units and descriptions for Azure Event Hub in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.866Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "13cf0697-7b94-41b0-b664-0f6909133b52"
---

Component key: `Azure Event Hub`. Inventory type: Other.

## Connections {#connections}

Category identifier: `AEH_Connections`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Successful Requests | `AEH_Successful_Requests` | Count | Successful operations |

## Errors {#errors}

Category identifier: `AEH_Errors`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Server Errors | `AEH_Server_Errors` | Count | Server errors |
| User Errors | `AEH_User_Errors` | Count | User errors |
| Active Connections | `AEH_Active_Connections` | Count | Active connections |

## Messaging {#messaging}

Category identifier: `AEH_Messaging`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Messages | `AEH_Incoming_Messages` | Count | Incoming messages |
| Outgoing Messages | `AEH_Outgoing_Messages` | Count | Outgoing messages |

## Network {#network}

Category identifier: `AEH_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Bytes | `AEH_Incoming_Bytes` | Bytes | Incoming bytes |
| Outgoing Bytes | `AEH_Outgoing_Bytes` | Bytes | Outgoing bytes |
| Throttled Requests | `AEH_Throttled_Requests` | Count | Requests throttled |
