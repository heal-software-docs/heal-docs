---
title: "Audit Trail"
description: "View and export a chronological record of every Control Center action."
reading_time: 2
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.130Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "9fcb353f-6e88-429f-964b-ff528b9c05dc"
---

**Classic Control Center** · Requires permission to read administration audit records.

## Introduction {#introduction}

Every action performed on HEAL by any individual is logged. You can extract these records in a chronological order from the system for auditing and reporting purpose via APIs and CSV download from UI. You can see Audit trail in UI.

## Logging Events {#logging-events}

Every action performed in Control Center is logged.

## Managing Audit Trail {#managing-audit-trail}

**1.** Log in to the Control Center.

**2.** Click **Admin**.

**3.** Click **Audit**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p119-01.png" alt="Audit screen showing the Audit Trail tile under the Admin section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Audit Trail**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p119-02.png" alt="Manage Audit Trail screen showing audit records grid with Application Name, Activity Type, Sub-Activity Type, Operation Type, Time, Updated By, Old Value and New Value columns and numbered callout markers" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Audit trail is account specific. You can select the account in the top right corner and view audit trail for the respective account. Details are shown with respect to the time zone for the selected account. You can view audit trail maximum for one month at a time.

| Callout | Description |
| --- | --- |
| 1 | Name of the application for which HEAL audits the events. |
| 2 | Feature in which HEAL detects a change. |
| 3 | Sub-feature in the main feature. It indicates the activity performed in main feature. |
| 4 | Operation type can be one of the following –<br>CREATE/UPDATE/DELETE/ACTION<br>This is the operation performed in main feature. |
| 5 | Date and time at which the change happens. |
| 6 | Individual who performs the operation. |
| 7 | Previous state of the activity (**Old Value**). |
| 8 | Current state of the activity (**New Value**). |
| 9 | You can download the audit trail in .CSV format to extract these records in a chronological order from the system for auditing and reporting purpose. |
| 10 | You can filter audit data based on Application, Activity Type, Sub Activity Type, Updated By, and Operation Type |

**Example -**

**Audit event for threshold change -**

```json
Activity Type: MONITORING
Sub-Activity Type: SERVICE_EVENT_RULES
Operation Type: UPDATE
Activity time: 15th June 2020 14:53
Edited by: jsmith
Application: SampleApp
Old Value:
{
   Service: sample_service
   KPI name: CPU Util
  Value: 90
}
New Value:
{
   Service: sample_service
   KPI name: CPU Util
   Value: 95
}
```

### User Management and My Profile Activity Type {#user-management-and-my-profile-activity-type}

If the activity type is User Management or My Profile, Old value and New value columns display only the updated details rather than giving all the details on those activities.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p121-01-r1.png" alt="Manage Audit Trail screen showing User Management activity type records" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Adding, Editing, and Deleting a Service {#adding-editing-and-deleting-a-service}

After Service Addition. Operation Type is CREATE, Sub Activity Type is Add Service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p121-02-r1.png" alt="Manage Audit Trail screen showing service addition audit records with Operation Type CREATE and Sub Activity Type Add Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px"><br></figcaption></figure>

After editing any attribute of a service except service name. Operation Type is CREATE, Sub Activity Type is Tagging.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p122-01-r1.png" alt="Manage Audit Trail screen showing service attribute edit audit records with Operation Type CREATE and Sub Activity Type Tagging" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

After editing name of a service. Operation Type is UPDATE.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p122-02-r1.png" alt="Manage Audit Trail screen showing service name edit audit records with Operation Type UPDATE" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

After deleting a service. Operation Type is DELETE.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p123-01.png" alt="Manage Audit Trail screen showing service deletion audit records with Operation Type DELETE and related Custom KPI CREATE and UPDATE entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Audit Recording and Data Retention {#audit-recording-and-data-retention}

Audit recording is ON by default and audit data is retained for two months by default (six months at most); enabling audit recording and the retention period are database settings made by the platform operator, see "Configuring Threshold Change and Audit Reports" (sign-in required).
