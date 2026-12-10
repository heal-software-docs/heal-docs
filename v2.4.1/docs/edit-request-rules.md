---
title: "Edit Request Rules"
description: "Rename an existing request rule and filter the rules list."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.129Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "eac21720-6925-4c2c-9a31-b7f4faf18778"
---

Start with [Request Configuration: Navigation Path](request-configuration-navigation-path.md).

<div class="admonition note"><p><strong>Historical screenshots and action steps.</strong> The illustrations below show an earlier classic Control Center layout. Follow the current Request navigation described here. Current classic request screens use a Bulk Actions list and a three-dot menu on each row. This guide does not yet describe the actions in these menus. References to More Actions, Rules, Classification or Identified in the illustrations and older action steps are historical labels. Confirm the corresponding action in your deployment before following those steps.</p></div>

### Edit Request Rules {#edit-request-rules}

This section will guide in editing the Request rules created.

**1.** Navigate to the **Request configuration page**. Refer: Navigation Path

**2.** Under **Request**, select **Discovery Rules**.

**3.** Select the "Rule" which must be edited

**4.** Select the "**Edit**" option from the "**More Actions**" drop-down

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p032-01.png" alt="Rules list with a rule selected and More Actions drop-down for Edit Rule selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Edit Rule Selection</figcaption></figure>

**5.** **Edit Rule** pop-up page appears with option to Edit the name of the Rule

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p032-02.png" alt="Edit Rule pop-up showing Name field with Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Edit Rule Pop-up</figcaption></figure>

**6.** Provide required name to the Rule

**7.** Click on the **Save** button to save/update the changes made.

**8.** Click on the **Cancel** button to quit making any changes.

**Note:** Current release of HEAL supports only Name changes for the Rules.

### Filter Request Rules {#filter-request-rules}

#### Apply Filter {#apply-filter}

This section will guide in the steps for applying the filter on Rules.

Navigate to the **Request configuration page**. Refer: Navigation Path

Under **Request**, select **Discovery Rules**.

Select the Filter Icon from the top right corner

The Filter pop-up appears as in *Filter Request Rules*

Criteria based on which the Rules can be filtered are "**Enabled**", "**Request Last Discovered On**"

Filtering Rules based on **Enabled**

Yes: Rules that have been Enabled will be filtered and displayed

No: Rules that are not Enabled will be filtered and displayed

Filtering Rules based on Request Last Discovered On

Click on the '**Select Date Time Range**' text box

Select the From Date &amp; Time and To Date &amp; Time from the pop-up displayed

Click on **OK**, once the required Date Time Range is selected

Click on **Cancel**, to return to Filter pop-up

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p034-01.png" alt="Filter Request Rules pop-up showing Enabled (Yes/No) and Request Last Discovered On with Select Date Time Range, Reset and Apply buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Filter Request Rules</figcaption></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p034-02.png" alt="Filters Date Time Range selector showing From and To date and time fields with Cancel and OK buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p035-01.png" alt="Filters pop-up with a date time range selected and Reset and Apply buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click on the Apply button once the required Criteria and its input are provided to apply the filter on the rules

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p035-02.png" alt="Request Rule list with filter applied showing Rule, Type, Enabled, Request and Request Last Discovered On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Request Rule with Filter Applied</figcaption></figure>

#### Reset Filter {#reset-filter}

This section will guide in the steps for resetting the filter on Rules.

Navigate to the Request configuration page. Refer: Navigation Path

Under Request, select Discovery Rules.

Select the Filter Icon from the top right corner

The Filter pop-up appears as in *Reset Filter*

Click on the 'Reset' button to clear the set values

Click on the 'Apply' button to clear the filter on the rules

To quit from resetting the filter, click outside the pop-up window.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p036-01.png" alt="Reset Filter pop-up overlaying the Rules list with Enabled and Request Last Discovered On filters and Reset and Apply buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Request Classification {#request-classification}

This section will guide you about the Request Classification in detail.

Request Classification section displays the Requests that have been discovered by the Request monitoring agents using the Request Rules configured for the selected Service. Request Classification page can be reached by the *Navigation Path*.

-   When the Service selected does not have any Requests discovered the page appears as follows

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p036-02.png" alt="Request Classification section for a Service with no Requests discovered" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

-   When the Service selected has any Requests discovered the page appears as follows

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p037-01.png" alt="Request Classification section for a Service with Requests discovered listing requests with Identified By Rule, Discovered On and Updated On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Request Classification Display Features {#request-classification-display-features}

This section will guide in understanding the details displayed in the Request Classification page.

**1.** **Request:** Request column displays the list of Requests that are discovered by the Request monitoring agents using the Rules set for the service.

**a.** Names of the Requests are auto generated.

**b.** 25 Requests will be displayed per page. Requests beyond 25 will be displayed on the next pages.

**2.** **Identified By Rule:** Name of the Rule by which the Request was discovered is displayed under this column.

**3.** **Discovered On:** Date timestamp of when the Request was discovered.

**4.** **Updated On:** Date timestamp when the information on the Request was updated by the user.

**5.** **Total:** The total number of Requests in the Service is displayed.

**6.** The selected Request is highlighted.

**7.** **Info** Icon: Mouse hover on the Info icon displays the URI and details of the discovered request.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p038-01.png" alt="Display Feature of Request Classification with highlighted widgets including Request column, Identified By Rule and Discovered/Updated On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p038-02.png" alt="Request Info tooltip showing discovered request URIs and QueryParams details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Request Info</figcaption></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p038-03.png" alt="Request Info tooltip showing a console/login request details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Request Classification Action Features {#request-classification-action-features}

This section will guide in understanding the options available to perform actions on the Requests.

**1.** **Check Box:** Check box on the Header is "Select All" to select all the Requests listed. Individual select is possible by clicking against the required Request.

**2.** **More Actions:** For the selected Request, the list of actions is available in the **More Actions** drop-down.

**a.** Edit

**3.** **Search for Request:** Option to search the Requests

**4.** **Page Navigation:** Option to navigate within the pages.

**a.** Press on the Number to directly navigate to the page.

**b.** Click on the arrow buttons to go to the immediate previous or next pages from the current page.

**5.** **Filter:** Filter button will provide option to filter the Requests list based on "Discovered On", "Updated On".

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p039-01.png" alt="Request Classification Action Features showing check boxes, More Actions drop-down, Search for Requests, page navigation and filter controls highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Note:** Current release of HEAL supports only Edit Request operation under More Actions.
