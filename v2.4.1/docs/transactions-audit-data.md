---
title: "Transactions Audit Data"
description: "Enable, disable, and configure transaction audit for individual requests."
reading_time: 2
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:06:58.411Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "73341bc8-3f1b-486a-b295-dcd17f1f5c20"
---

<div class="admonition note"><p><strong>Historical screenshots and action steps.</strong> The illustrations below show an earlier classic Control Center layout. Follow the current Request navigation described here. Current classic request screens use a Bulk Actions list and a three-dot menu on each row. This guide does not yet describe the actions in these menus. References to More Actions, Rules, Classification or Identified in the illustrations and older action steps are historical labels. Confirm the corresponding action in your deployment before following those steps.</p></div>

### Introduction {#introduction}

Control Center displays the status of the audit for individual requests. You can enable or disable the audit for individual requests. You can configure the audit details for individual requests. For the requests HEAL discovers, by default transaction audit is disabled. You need to manually enable it.

### Navigation {#navigation}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p218-01.png" alt="Setup tab with Monitoring selected showing Manage tiles 8 Applications and 36 Services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Click on **Setup** tab.

**2.** Select **Monitoring**.

**3.** Click **Services**. **Setup Services** screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p219-01-r1.png" alt="Setup Services screen listing services with Name, Application(s), Type, and other columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click on the name of the service in **Name** column. Application displays **Manage Service** screen.

**5.** Expand **Request** and click **Accepted Requests**.

Application displays the status of the audit for individual request.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p219-02-r1.png" alt="Manage Service Classification screen showing request list with Audit Status column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Enabling or Disabling Transaction Audit {#enabling-or-disabling-transaction-audit}

**1.** Refer **Navigation**.

**2.** Click **Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p220-01-r1.png" alt="Classification screen with Actions menu open showing Edit, Disable Monitoring, Disable Audit, Tags options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select **Disable Audit** if the transaction audit was enabled earlier. Otherwise select **Enable Audit**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p220-02-r1.png" alt="Actions menu with Disable Audit option highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Post disabling audit for any transaction, you can view the status as follows.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p221-01-r1.png" alt="Classification list showing a transaction with Disabled audit status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** You can enable or disable the status of transactions in bulk. Select the transactions for which you need to update the status.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p221-02-r1.png" alt="Classification list with multiple transactions selected via checkboxes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Click **Bulk Actions** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p222-01.png" alt="Bulk Actions dropdown open showing Enable Monitoring, Disable Monitoring, Enable Audit, Disable Audit, Tags" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Select **Disable Audit**.

### Configuring Transaction Audit Details {#configuring-transaction-audit-details}

Select a transaction and click **Edit** in **Actions** to configure the audit details.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p223-01.png" alt="Classification list with Actions menu open showing Edit option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p223-02.png" alt="Edit Request dialog showing Request Name, Audit Context Details with Display Name and GET/POST Variable fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can edit the name of the request. You can add maximum up to five parameters for the audit details in **Audit Context Details** section.

Enter the display name which HEAL displays as heading of the column in Request Details screen.

Transaction contains keys and their values. Provide name of the key in GET/POST Variable (1) box. HEAL displays value of the key in HEAL UI.

Query parameters are part of the transaction URL. Other parameters are in the request body.

Example: POST#http://fi/|fd=\[ROUTE\_NAME:HTTP,REQUESTTYPE:SampleTransaction\]|srv=App-Service-01-DR|acc=2 -&gt; transaction request or URL  
Parameters in the request body - ROUTE\_NAME (HTTP is the value), REQUESTTYPE (SampleTransaction is the value)
