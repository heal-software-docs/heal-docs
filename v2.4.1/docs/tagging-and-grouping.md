---
title: "Tagging and Grouping"
description: "Tag auto-discovered requests individually, in bulk, or by rule to highlight important ones."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.078Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "79ebc338-f10d-4263-ab9b-be7fb38eb4ea"
---

<div class="admonition note"><p><strong>Historical screenshots and action steps.</strong> The illustrations below show an earlier classic Control Center layout. Follow the current Request navigation described here. Current classic request screens use a Bulk Actions list and a three-dot menu on each row. This guide does not yet describe the actions in these menus. References to More Actions, Rules, Classification or Identified in the illustrations and older action steps are historical labels. Confirm the corresponding action in your deployment before following those steps.</p></div>

### Introduction {#introduction}

Various workload agents auto-discover requests and there may be a large number of requests listed and monitored in a short span of time. Some requests may be more important than other for you. You may want to look at the important requests and their performance quickly. Certain requests may belong to a specific category. For example, requests related to ATM transactions, requests related to POS transactions.

### Prerequisites {#prerequisites}

**1.** Install and set up HEAL

**2.** Auto-discovery of requests is ongoing.

### Tagging Requests {#tagging-requests}

You can Tag Requests in following scenarios –

-   While creating custom rules
-   In the request list section

Open **Setup &gt; Monitoring &gt; Services**.

**Setup Services** screen is displayed. Click on the ‘Service’ for which you need to tag the requests. In **Manage Service - &lt;Service Name&gt;**, expand **Request** and select **Accepted Requests**.

#### Tagging a Single Request {#tagging-a-single-request}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p065-01.png" alt="Manage Services screen listing discovered requests with Tags column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

All discovered requests are listed in **Request** column. You can tag an individual request. You can add up to five tags for a request. Tags added for the requests are displayed in **Tags** column.

Follow below steps to tag a request -

**1.** Click **Actions** ( ) icon for a request.

**2.** Click **Tags**.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p066-01.png" alt="Tags dialog box for entering tag names" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click inside the text box in **Tags** dialog box. Enter the tag name. Application automatically suggests the tags when you start entering characters for a tag.

You can add maximum of five tags for a request. Application does not allow you to add more than five tags for a request.

Each tag can have a maximum of 50 characters.

**4.** Click **Save** to add a new tag.

**5.** Click **Cancel** to discard the entered tag.

#### Deleting a Tag for a Request {#deleting-a-tag-for-a-request}

**1.** Click **Actions** ( ) icon for a request.

**2.** Click **Tags**.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p066-01.png" alt="Tags dialog box showing existing tags with cross marks" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click the cross mark on a tag inside the text box in **Tags** dialog box.

**4.** Click **Save**.

Tag is deleted for the request. The request is no longer associated with the tag.

Similarly, you can delete other tags added for the request.

#### Editing Tags for a Request {#editing-tags-for-a-request}

If you need to edit name of a tag, delete the tag and add a new tag.

**1.** Follow steps from section Deleting a Tag for a Request

**2.** Follow steps from section Tagging a Single Request

#### Tagging Requests through Rules {#tagging-requests-through-rules}

Open **Setup &gt; Monitoring &gt; Services**.

**Setup Services** screen is displayed. Click on the ‘Service’ for which you need to tag the requests. In **Manage Service - &lt;Service Name&gt;**, expand **Request** and select **Discovery Rules**.

Following screen is displayed. You can see the default as well as custom rules.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p068-01.png" alt="Manage Services Rules view listing default and custom rules" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Edit Rule**

**1.** Click **Actions** ( ) icon. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p068-02.png" alt="Rules list with Actions menu showing Edit option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Edit** to edit the tag applied to discover the requests.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p069-01.png" alt="Edit Rule dialog with Name and Tag fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Edit the name of the rule in **Name** box.

**4.** Enter the name of the tag in **Tag** box. You can add maximum of five tags. If you need to change the name of an added tag, delete the tag (click the cross mark on the tag) and add a new tag.

**5.** Click **Save**.

Edited tag(s) is applied to new requests discovered. Old requests are not affected.

**6.** Click **Cancel** to discard the edit.

**Add Rule**

**1.** Click **Add**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p069-02.png" alt="Add Rule dialog with Name, Tag and segment options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Enter name of the rule in **Name** box.

**3.** Enter the name of the tag in **Tag** box. You can add maximum of five tags. If you need to change the name of an added tag, delete the tag (click the cross mark on the tag) and add a new tag.

**4.** Click **Save**.

Added tag(s) is applied to new requests discovered.

**5.** Click **Cancel** to discard adding a rule.

#### Tagging Multiple Requests {#tagging-multiple-requests}

**1.** Select more than one request in **Request** column.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p070-01.png" alt="Manage Services request list with multiple requests selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Select **Tags** from **Bulk Actions…** combo box.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p071-01.png" alt="Tags dialog box with tag name text box for entering tags on a request" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click inside the text box in **Tags** dialog box. Enter the tag name. Application automatically suggests the tags when you start entering characters for a tag.

You can add maximum of five tags for a request. Application does not allow you to add more than five tags for a request.

Each tag can have a maximum of 50 characters.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p071-02.png" alt="Tags dialog box displaying uncommon tags among selected requests" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you select five or more requests for tagging, **Tags** dialog box displays the tags which are uncommon among these requests.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p072-01.png" alt="Tags dialog box showing an error message when adding more than five tags" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If any of the requests already have five tags added, then an error message is displayed while adding one more tag.

**4.** Click **Save** to add a new tag.

**5.** Click **Cancel** to discard the entered tag.

### Editing Multiple Requests {#editing-multiple-requests}

If you need to edit name of a tag, delete the tag and add a new tag.

**1.** Follow steps #1 and #2 from Tagging Multiple Requests

**2.** Click inside the **Common Tags** box in **Tags** dialog box. This box displays all the tags that are common to all the selected requests. Delete the tags which you need to replace with new names.

**3.** Click **Save**.

**4.** Click **Cancel** to discard the changes.

**5.** Follow steps from Tagging Multiple Requests

**Note:** If you need to edit the tags which are uncommon among the selected requests, select the individual requests or a set of requests which contain those tags.
