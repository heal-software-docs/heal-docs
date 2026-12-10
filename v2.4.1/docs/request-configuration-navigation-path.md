---
title: "Request Configuration: Navigation Path"
description: "How to reach the request screens in the classic Control Center and the New HEAL UI."
reading_time: 8
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.621Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "cbd68edc-6719-46b3-b2b9-9dce2754fd38"
---

<div class="admonition info"><p><strong>Requests in the New HEAL UI.</strong> Open <strong>Control Center &gt; Topology &gt; Services</strong>, then open a service’s row menu and select <strong>Requests</strong>. The screen has <strong>Accepted Requests</strong>, <strong>Discovered Requests</strong> and <strong>Discarded Requests</strong> tabs.</p><p>To view an accepted request's metric configuration:</p><ol><li>Confirm the account, application and service, then open <strong>Accepted Requests</strong>.</li><li>Find the intended request and open the three-dot menu in its <strong>Actions</strong> column. Select <strong>Transaction Metrics</strong>.</li><li>Check the request name at the top of the metric list. Find the intended metric and review its <strong>Category</strong>, <strong>Threshold Defined</strong>, <strong>Maintenance</strong>, <strong>Notification</strong> and <strong>Unit</strong> columns. This list shows metric configuration; it does not by itself confirm recent readings.</li></ol><p>These steps cover viewing metric configuration. The New HEAL UI request editing, acceptance and discard workflows are not described here. <strong>Discovery Rules</strong> and <strong>Auto-acceptance Settings</strong> are available in the classic Control Center and are not listed on the New HEAL UI Requests screen.</p></div>

<div class="admonition note"><p><strong>Historical screenshots and action steps.</strong> The illustrations below show an earlier classic Control Center layout. Follow the current Request navigation described here. Current classic request screens use a Bulk Actions list and a three-dot menu on each row. This guide does not yet describe the actions in these menus. References to More Actions, Rules, Classification or Identified in the illustrations and older action steps are historical labels. Confirm the corresponding action in your deployment before following those steps.</p></div>

### Navigation Path {#navigation-path}

Request Rules configuration section can be reached by the following steps

**1.** Log on to HEAL Control Center UI.

**2.** Click on the **Setup** tab and select the **Services** option under **Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p019-01.png" alt="Setup tab with Monitoring selected showing Manage section with Applications and Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** In the **Setup Services** page displayed, click on the 'Service' for which the Request Rules need to be configured.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p020-01.png" alt="Setup Services page listing services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

The Manage Service - &lt;Service Name&gt; page opens on **Configuration &gt; Instances**. Expand **Request** to see **Accepted Requests**, **Discovered Requests**, **Discarded Requests**, **Discovery Rules** and **Auto-acceptance Settings**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p020-02.png" alt="Manage Service page with Request option selected showing Standard Request Rule" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Request Rules {#request-rules}

Requests are captured by HEAL agents for the Application monitored. Rules are created to guide/instruct how the agent must discover the requests. HEAL ships a Standard Rule which is non-editable. This rule is enabled/visible only when a request monitoring agent is mapped to the Service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p021-01.png" alt="Manage Service Request rules list showing First 2 Segments and First 1 Segment rules" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**First 2 Segments Rule:** Transactions are auto discovered and created for unique first two segments in an URL.

**First 1 Segment Rule:** Transactions are auto discovered and created for unique first segment in an URL. For a newly added service, this rule is the priority one in the Rules list. For existing services, this rule is displayed as last in the Rules list.

You can disable or change the priority of the rule.

To disable the rule, select the rule. Click **More Actions**. Select **Inactivate**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p021-02.png" alt="Request rules list with rule selected and configuration panel" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Note:** Rules created in this section are applicable for all the request monitoring Agents in the selected Service. There is no option with the current release to set selected rules to a specific Agent.

#### Request Rules Display Features {#request-rules-display-features}

This section will guide you in understanding the view options available in the Request Rules Configuration page.

**Rule:** List of Rules configured for the selected service will be listed

**Type:** Type of the Rule will be displayed. Rule can be of type Standard or Custom

**Status:** If the Rule is enabled, this column will be marked as "Active". When a rule is disabled by the user, this column will be marked as "Inactive"

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p022-01.png" alt="Manage Service request rules grid showing Rule, Type, Status, #Requests and Request Last Discovered On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**#Requests:** Total number of requests captured by the rule will be displayed in this column. When no requests are identified by the rule it will be updated as "---"

**Request Last Discovered On:** Timestamp of when the last request was discovered as per the Rules is updated here.

**Total:** Total number of Rules configured for the selected service will be displayed.

#### Request Rules Action Features {#request-rules-action-features}

This section will guide you in understanding the action options available in the Request Rules Configuration page.

**1.** **Add:** Add button will pop-up the 'Add Rule' screen for the user to create the rules.

**2.** **Filter:** Filter button will provide option to filter the Rules list based on "Enabled", "Request Last Discovered On". Reference: *Filter Request Rules*

**3.** **Check Box:** Check box on the Header is "Select All" to select all the rules listed. Individual select is possible by clicking against the required Rule.

**4.** **Move Icon:** Move icon helps the user to re-order the rules up and down. Only one request can be moved at a time

**5.** **Search for Rules:** Option to search the Rules.

#### Add Request Rules {#add-request-rules}

This section will guide the user in adding the Request Rules for the service.

**1.** Navigate to the Request configuration page. Refer: Navigation Path

**2.** Under Request, select Discovery Rules.

**3.** 'Add Rule' pop-up will be displayed with following options as in **Add Rule** screen below.

-   a. Name
-   b. Request Data
    -   i. URI Segment
    -   ii. Use Query Parameter
    -   iii. Use Payload

**Note:** Users are recommended to understand the Rules being created and order them with fine grained rule on the top to general rule at the bottom. Standard rules must be kept as the last most in the order, as it will capture any requests with first 2 segments.

-   iv. Use HTTP Headers

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p023-01.png" alt="Add Rule pop-up with Name and Request Data options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Provide the details in the Add Rule pop-up with the following information

<div class="heal-table-scroll"><table><thead><tr><th>Property</th><th>Value</th><th>Mandatory</th><th>Details</th></tr></thead><tbody><tr><td>Name</td><td>Name for the rule</td><td>Yes</td><td>Provide a meaningful name for the Rule.</td></tr><tr><td colspan="4" style="text-align:center"><strong>Request Data</strong></td></tr><tr><td>Use URI Segment</td><td>Radio button to select<br>First 'N' Segments<br>Last 'N' Segments<br>Complete URI</td><td>Yes</td><td>Choose how HEAL builds a unique request from the URI — <strong>First 'N' Segments</strong> (counted from the start of the URI), <strong>Last 'N' Segments</strong> (counted from the end of the URI), or <strong>Complete URI</strong>. Refer to <em>Use URI Segment</em> below.</td></tr><tr><td>Use Query Parameters</td><td>Query parameter Name. Max of 5 parameters allowed.</td><td>No</td><td>Match a request on one or more query-parameter names in addition to the URI segments. Refer to <em>Use Query Parameters</em> below.</td></tr><tr><td>Use Payload</td><td>Payload parameter Name. Max of 5 parameters allowed.</td><td>No</td><td>Match a request on one or more POST-body parameter names (Key/Value or XPath) in addition to the URI segments. Refer to <em>Use Payload</em> below.</td></tr><tr><td>Use HTTP Headers</td><td>HTTP Header Key. Max of 5 parameters allowed.</td><td>No</td><td>Match a request on one or more HTTP header names in addition to the URI segments. Refer to <em>Use HTTP Headers</em> below.</td></tr></tbody></table></div>

**5.** When any option like Query parameter, Payload, Headers is used, rule will be applied with 'AND' operation to create the request.

**6.** Click on the **Save** button to save the rule created.

**7.** Click on the **Cancel** button to quit creating the rule.

To create multiple rules, repeat the steps #3 to #7.

##### Use URI Segment {#use-uri-segment}

URI Segments for a Request are considered as follows

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p024-01.png" alt="Diagram of a URI showing Method (GET) and Segment parts of /portalservermb/services/proxy/current/dashboard/creditcard" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption style="font-size:.9em;margin-top:6px">Method and Segment of a URI: GET /portalservermb/services/proxy/current/dashboard/creditcard</figcaption></figure>

**First 'N' Segments**

HEAL considers a unique combination of 'N' segments from the start of the URI as a unique request. (counted left to right)

Example: First '2' Segments

-   GET /portalservermb/services
-   GET /portalservermb/new

**Last 'N' Segments**

HEAL considers a unique combination of 'N' segments from the end of the URI as a unique request. (counted right to left)

Example: Last '3' Segments

-   GET /current/dashboard/creditcard

**Complete URI**

Every unique URI is considered as a unique request.

-   GET /portalservermb/services/proxy/current/dashboard/creditcard

#### Use Query Parameters {#use-query-parameters}

Selecting the "Use Query Parameters" check box allows the user to add up to a maximum of 5 Query Parameters. Requests will be created when the URI has the specified Segment(s) AND the unique value for the query parameter key/name provided in the rule.

Example:

Request rule for the following could be set as in *Rule with Complete URI &amp; Query Parameter*

```bash
GET /cms/jobs/JobsManager.jsp?ProcessName=PIN_GEN
GET /cms/jobs/JobsManager.jsp?ProcessName=CAF_GEN
GET /cms/jobs/JobsManager.jsp?ProcessName=ADDRESS_UPDATE
```

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p026-01.png" alt="Add Rule dialog with Complete URI selected and Use Query Parameters checked showing ProcessName parameter" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Use Payload {#use-payload}

HEAL handles only the POST Body as part of Payload. Selecting the "Use Payload" check box allows the user to add up to a maximum of 5 Payload Parameters. Requests will be created when the URI has the specified Segment(s) AND the unique value for the payload parameter key/name provided in the rule.

**Note:** Current release of HEAL supports the POST body parameters only in the Key-Value format

Example:

Request rule for the following could be set as in *Complete URI &amp; Payload parameter*

**Complete URI**

```bash
POST /onlinebanking/entry/
```

**POST Body**

```bash
fldAppId=PS&fldLogoffReq=N&fldModule=APS
fldAppId=RS&fldLogoffReq=N&fldModule=ARS
fldAppId=QS&fldLogoffReq=N&fldModule=AQS
```

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p027-01.png" alt="Add Rule dialog with Complete URI selected and Use Payload checked in Key/Value format with fldAppId and fldModule parameters" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Key/Value in Use Payload {#key-value-in-use-payload}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p028-01.png" alt="Add Rule dialog with Use Payload and Key/Value selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Select **Use Payload**. To configure a transaction pattern, select **Key/Value**. Enter the parameter name. Click '+' sign to add more parameters. These parameters should be same as the payload keys available with transaction messages. HEAL captures values for these keys.

#### XPath in Use Payload {#xpath-in-use-payload}

You can configure transactions using XPath. You can configure the transaction pattern along with post header data where the transaction payload is in the XML format. You can configure XPath parameter name and expression in the **Use Payload** section. To configure any pattern, select **XPath**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p028-02.png" alt="Add Rule dialog with Use Payload and XPath selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide parameter name and expression.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p029-01.png" alt="Add Rule dialog with XPath selected and parameter name email with empty expression field" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p029-02.png" alt="Add Rule dialog with XPath parameter name email and expression /company/employee/email" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can add multiple such parameters in one rule creation.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p030-01.png" alt="Add Rule dialog with Use Payload Key/Value parameters fldAppId and fldModule configured" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click on the rule name under **Rule** column. You can view rule details as per following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p030-02.png" alt="Rule Details view showing Name, Type Custom, Status Active, XPath payload parameters email and contact number" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Use HTTP Headers {#use-http-headers}

Selecting the "Use HTTP Headers" check box allows the user to add up to a maximum of 5 Header Names/keys. Requests will be created when the URI has the specified Segment(s) AND the HTTP's Header Name/Key provided in the rule.

Example:

Request rule for the following could be set as in *Complete URI &amp; HTTP Headers*

**Complete URI**

```bash
POST /onlinebanking/entry/
```

**HTTP Headers**

Authority

User-agent

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p031-01.png" alt="Add Rule dialog with Complete URI selected and Use HTTP Headers checked showing authority and user-agent header names" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Note:** Delete option for Request Rules is not supported in the current release of HEAL.
