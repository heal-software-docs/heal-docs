---
title: "Audit Trail"
description: "View and export a chronological record of every Control Center action."
reading_time: 3
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:38:59.912Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "8115a616-c64e-4920-acaf-0588f51d30da"
---

### Introduction {#introduction}

Every action performed on HEAL by any individual is logged. You can extract these records in a chronological order from the system for auditing and reporting purpose via APIs and CSV download from UI. You can see Audit trail in UI.

### Logging Events {#logging-events}

Every action performed in Control Center is logged.

### Managing Audit Trail {#managing-audit-trail}

**1.** Login to Control Center UI.

**2.** Click **Admin**.

**3.** Click **Audit**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p119-01.png" alt="Audit screen showing the Audit Trail tile under the Admin section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Audit Trail**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p119-02.png" alt="Manage Audit Trail screen showing audit records grid with Application Name, Activity Type, Sub-Activity Type, Operation Type, Time, Updated By, Old Value and New Value columns and numbered callout markers" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Audit trail is account specific. You can select the account in the top right corner and view audit trail for the respective account. Details are shown with respect to the time zone for the selected account. You can view audit trail maximum for one month at a time.

| 1 | Name of the application for which HEAL audits the events. |
| --- | --- |
| 2 | Feature in which HEAL detects a change. |
| 3 | Sub-feature in the main feature. It indicates the activity performed in main feature. |
| 4 | Operation type can be one of the following –<br>CREATE/UPDATE/DELETE/ACTION<br>This is the operation performed in main feature. |
| 5 | Date and time at which the change happens. |
| 6 | Individual who performs the operation. |
| 7 | Previous and current state of the activity. |
| 8 |  |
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

#### User Management and My Profile Activity Type {#user-management-and-my-profile-activity-type}

If the activity type is User Management or My Profile, Old value and New value columns display only the updated details rather than giving all the details on those activities.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p121-01-r1.png" alt="Manage Audit Trail screen showing User Management activity type records" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Adding, Editing, and Deleting a Service {#adding-editing-and-deleting-a-service}

After Service Addition. Operation Type is CREATE, Sub Activity Type is Add Service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p121-02-r1.png" alt="Manage Audit Trail screen showing service addition audit records with Operation Type CREATE and Sub Activity Type Add Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px"><br></figcaption></figure>

After editing any attribute of a service except service name. Operation Type is CREATE, Sub Activity Type is Tagging.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p122-01-r1.png" alt="Manage Audit Trail screen showing service attribute edit audit records with Operation Type CREATE and Sub Activity Type Tagging" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

After editing name of a service. Operation Type is UPDATE.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p122-02-r1.png" alt="Manage Audit Trail screen showing service name edit audit records with Operation Type UPDATE" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

After deleting a service. Operation Type is DELETE.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p123-01.png" alt="Manage Audit Trail screen showing service deletion audit records with Operation Type DELETE and related Custom KPI CREATE and UPDATE entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Setting Audit Trail {#setting-audit-trail}

You can set audit trail as ON or OFF. It is ON by default.

Execute following query for the same -

```sql
UPDATE a1_installation_attributes SET value = 'ON' WHERE name ='AuditRecording';
```

Assign value as ‘ON’ for **AuditRecording** field to turn ON the audit trail.

Assign value as ‘OFF’ for **AuditRecording** field to turn OFF the audit trail.

**Note:** Once audit trail is ON, it is not recommended to turn it OFF.

### Setting Data Retention Period {#setting-data-retention-period}

You can configure the time period to retain data in the system.

By default, this time period is two months. You can retain data maximum for six months.

Execute following query to set the data retention period.

```sql
UPDATE a1_installation_attributes SET value = 'x' WHERE name ='AuditDataInDays';
```

x – Number of days
