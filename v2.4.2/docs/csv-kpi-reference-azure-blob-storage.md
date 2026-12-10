---
title: "Azure Blob Storage KPI reference"
description: "KPI names, identifiers, units and descriptions for Azure Blob Storage in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.162Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c0282108-cf32-4a39-81be-f3f454278070"
---

Component key: `Azure Blob Storage`. Inventory type: Storage.

## Application {#application}

Category identifier: `ABS_Application`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Transactions | `ABS_Transactions` | Count | Total storage transactions |

## Availability {#availability}

Category identifier: `ABS_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Availability | `ABS_Availability` | Percentage | Service availability |

## Latency {#latency}

Category identifier: `ABS_Latency`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Success E2E Latency | `ABS_Success_E2E_Latency` | Milliseconds | End-to-end request latency |
| Success Server Latency | `ABS_Success_Server_Latency` | Milliseconds | Server processing latency |

## Messaging {#messaging}

Category identifier: `ABS_Messaging`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Queue Capacity | `ABS_Queue_Capacity` | Bytes | Queue storage capacity |
| Queue Message Count | `ABS_Queue_Message_Count` | Count | Messages in queue |

## Network {#network}

Category identifier: `ABS_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ingress | `ABS_Ingress` | Bytes | Data ingress into storage |
| Egress | `ABS_Egress` | Bytes | Data egress from storage |

## Storage {#storage}

Category identifier: `ABS_Storage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Used Capacity | `ABS_Used_Capacity` | Bytes | Total storage used |
| Blob Capacity | `ABS_Blob_Capacity` | Bytes | Blob storage capacity |
| Blob Count | `ABS_Blob_Count` | Count | Total number of blobs |
| File Capacity | `ABS_File_Capacity` | Bytes | File storage capacity |
| File Count | `ABS_File_Count` | Count | Number of files |
| Table Capacity | `ABS_Table_Capacity` | Bytes | Table storage capacity |
| Table Entity Count | `ABS_Table_Entity_Count` | Count | Table entities stored |
