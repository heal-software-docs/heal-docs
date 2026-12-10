---
title: "Transactions Monitoring"
description: "Enable or disable monitoring of discovered transactions per service."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.071Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "17acb5fa-a7d4-4974-924d-1fd4fa5322bf"
---

<div class="admonition note"><p><strong>Historical screenshots and action steps.</strong> The illustrations below show an earlier classic Control Center layout. Follow the current Request navigation described here. Current classic request screens use a Bulk Actions list and a three-dot menu on each row. This guide does not yet describe the actions in these menus. References to More Actions, Rules, Classification or Identified in the illustrations and older action steps are historical labels. Confirm the corresponding action in your deployment before following those steps.</p></div>

### Introduction {#introduction}

HEAL agents are capable of discovering transactions which flow in the service. At times, clients or application owners may not be interested in monitoring every transaction which gets discovered. To handle such a situation, HEAL provides a feature where transactions can be disabled for monitoring. You can enable or disable transactions monitoring. This helps in monitoring required transactions.

### Navigation {#navigation}

Open **Setup &gt; Monitoring &gt; Services**. **Setup Services** screen is displayed. Click on the 'Service' for which you need to tag the requests. In **Manage Service - &lt;Service Name&gt;**, expand **Request** and select **Accepted Requests**.

### Enable or Disable Transactions Monitoring {#enable-or-disable-transactions-monitoring}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p133-01.png" alt="Manage Service Classification screen showing list of requests with Monitor Status column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the status of a request in **Monitor Status** column. A request is either **Enabled** or **Disabled** for monitoring.

Click **Actions** icon for a request which has monitor status as Disabled.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p134-01.png" alt="Classification screen with Enable Monitoring option displayed in the Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Enable Monitoring** to enable the selected request for monitoring.

Click **Actions** icon for a request which has monitor status as Enabled.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p134-02.png" alt="Classification screen with Disable Monitoring option displayed in the Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Disable Monitoring** to disable the selected request for monitoring.

### Bulk Actions {#bulk-actions}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p135-01.png" alt="Classification screen with multiple requests selected and Bulk Actions option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select more than one request. Click **Bulk Actions**. You can enable or disable more than one request at a time.

### Filtering Requests {#filtering-requests}

Select the Filter icon from the top right corner.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p042-01.png" alt="Classification screen with Filters panel open showing Enabled and Disabled monitoring filter options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select **Enabled** or **Disabled** boxes to filter the requests which are enabled or disabled for monitoring. Only those requests are displayed as a result.
