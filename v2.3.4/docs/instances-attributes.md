---
title: "Instances Attributes"
description: "View and edit host and component instance attributes from the Control Center UI."
reading_time: 2
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:40:16.753Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "9b716094-dc9a-4ab1-83a6-79f52e176208"
---

### Introduction {#introduction}

Every component and host instance has attributes. These attributes are available in DB. Some of these are mandatory and some are optional. You can provide values for these attributes if no values exist in DB or you can edit these values using Control Center UI.

There is a provision to edit attributes through two paths as follows.  
Setup -&gt; Topology : HEAL Admin can edit the attributes through this path  
Setup -&gt; Monitoring : Application Owner can edit the attributes through this path

### Instances {#instances}

#### Navigating through Monitoring {#navigating-through-monitoring}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p125-01.png" alt="Setup Monitoring Manage screen showing 8 Applications and 78 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Navigate to **Setup** -&gt; **Monitoring** -&gt; **Services**.

**2.** **Setup Services** screen is displayed.

**3.** Select the service of your choice. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p126-01-r1.png" alt="Manage Services - Booking Instances screen reached through Monitoring, listing component instances with Version, Host Instance Name, Host Address, Host Type, OS Version and Actions columns; left panel shows Instances, Request, Agent Settings and Event Rules" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Navigating through Topology {#navigating-through-topology}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p126-02.png" alt="Setup Topology screen showing Import CSV files and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Navigate to **Setup** -&gt; **Topology** -&gt; **Services**.

**2.** **Setup Services** screen is displayed.

**3.** Select the service of your choice. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p127-01-r1.png" alt="Manage Services - Booking Instances screen reached through Topology, listing component instances with Version, Host Instance Name, Host Address, Host Type, OS Version and Actions columns; left panel shows only the Instances tab" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Editing Component Instance Attributes {#editing-component-instance-attributes}

**1.** Both host and component instances can be present in the setup. Click **Actions** (⋮) icon for a Component Instance. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p127-02.png" alt="Manage Service - Oracle-DB-Service screen showing Actions menu with Edit Host and Edit Component options (Attributes, Metric Details, Group Values)" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Attributes** in **Edit Component** section. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p128-01.png" alt="Edit Component Attributes - Oracle_Instance_68 dialog showing SID/Schema, Database Name, Host Address, Monitor Port, Password, Username, Description, File Path fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the various attributes associated with a component instance.

**3.** Provide values for the attribute(s). You can edit existing values if any.

**4.** Click **Save** to save the values to DB.

**5.** Click **Cancel** to discard the values.

**NOTE:** If there is no value for **File Path** attribute for following KPIs, then provide ‘na’ value to **File Path** attribute for these KPIs.

-   LIMO\_SERVER\_STATUS
-   MARIA\_SERVER\_STATUS
-   LISRVR\_SERVER\_STATUS
-   LISRVR\_BC\_MON\_STATUS
-   LISRVR\_BC\_ECHO\_STATUS
-   LISRVR\_GUP\_STATUS
-   LISRVR\_SOD\_STATUS

### Editing Host Instance Attributes {#editing-host-instance-attributes}

**1.** Both host and component instances can be present in the setup. Click **Actions** (⋮) icon for a Host Instance. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p127-02.png" alt="Manage Service screen showing Actions menu with Edit Host and Edit Component options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Attributes** in **Edit Host** section. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p129-02.png" alt="Edit Host Attributes dialog showing host instance attribute fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the various attributes associated with a host instance.

**3.** Provide values for the attribute(s). You can edit existing values if any.

**4.** Click **Save** to save the values to DB.

**5.** Click **Cancel** to discard the values.

**Note:** If you modify attributes of a host instance, application reflects these changes in all the components.

It may happen that a service has only host instances mapped to it. **Instances** screen is displayed as follows. You can see only the host instances.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p130-01.png" alt="Manage Services - Booking Instances screen showing only host instances" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Actions** (⋮) icon for a Host Instance. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p130-02.png" alt="Instances screen with Actions menu showing Edit Host Attributes option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Editing Instance Names {#editing-instance-names}

**1.** Navigate to **Instances** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p131-01-r1.png" alt="Manage Service Instances screen displayed after navigating to the Instances screen, listing a component instance with an edit pencil icon beside its name" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p131-02-r1.png" alt="Manage Service Instances screen with the Edit tooltip displayed on the edit icon beside the instance name" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click ✎ icon.

Control Center displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p132-01-r1.png" alt="Manage Service Instances screen for a service after clicking the edit icon, showing the component instance name inside an editable text box ready for renaming" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Edit the instance name. Control Center displays following screen post completion of updation.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p132-02-r1.png" alt="Manage Service screen showing Instance name updated successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
