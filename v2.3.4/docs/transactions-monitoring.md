---
title: "Transactions Monitoring"
description: "Enable or disable monitoring of discovered transactions per service."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.642Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "01d82ea7-d4df-4ff6-ae24-6767e7b246c9"
---

### Introduction {#introduction}

HEAL agents are capable of discovering transactions which flow in the service. At times, clients or application owners may not be interested in monitoring every transaction which gets discovered. To handle such a situation, HEAL provides a feature where transactions can be disabled for monitoring. You can enable or disable transactions monitoring. This helps in monitoring required transactions.

### Navigation {#navigation}

Click on **Setup** tab and select the **Services** option in **Manage** pane. **Setup Services** screen is displayed. Click on the 'Service' for which you need to tag the requests. **Manage Service - &lt;Service Name&gt;** screen is displayed with **Classification** option selected as default.

### Enable or Disable Transactions Monitoring {#enable-or-disable-transactions-monitoring}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p133-01.png" alt="Manage Service Classification screen showing list of requests with Monitor Status column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the status of a request in **Monitor Status** column. A request is either **Enabled** or **Disabled** for monitoring.

Click **Actions** icon for a request which has monitor status as Disabled.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p134-01.png" alt="Classification screen with Enable Monitoring option displayed in the Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Enable Monitoring** to enable the selected request for monitoring.

Click **Actions** icon for a request which has monitor status as Enabled.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p134-02.png" alt="Classification screen with Disable Monitoring option displayed in the Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Disable Monitoring** to disable the selected request for monitoring.

### Bulk Actions {#bulk-actions}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p135-01.png" alt="Classification screen with multiple requests selected and Bulk Actions option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select more than one request. Click **Bulk Actions**. You can enable or disable more than one request at a time.

### Filtering Requests {#filtering-requests}

Select the Filter icon from the top right corner.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p042-01.png" alt="Classification screen with Filters panel open showing Enabled and Disabled monitoring filter options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select **Enabled** or **Disabled** boxes to filter the requests which are enabled or disabled for monitoring. Only those requests are displayed as a result.
