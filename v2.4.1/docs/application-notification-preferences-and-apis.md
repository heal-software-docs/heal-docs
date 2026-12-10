---
title: "Application Notification Preferences & APIs"
description: "Set notification preferences per application, including the authorization and preference APIs."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.398Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "57e69175-9f21-4e09-ae90-2590f4451897"
---

Requires an authorized API client with notification-preference access to the target account/application.

## Setting Notification Preferences for an Application {#setting-notification-preferences-for-an-application}

### Confirm the installed API contract before sending a change {#confirm-the-installed-api-contract-before-sending-a-change}

This reference contains the earlier **Severe/Default** payload and IDs **295/296**. Its general request table says POST while the notifications subsection says PUT. Ask the platform/API owner for the installed method and severity/notification IDs before sending a request to an MLT or L1–L7 deployment.

Before automating, obtain the installed endpoint, method, authentication requirements and allowed enums from the platform/API owner, and confirm the target account/application. Do not infer API IDs from UI labels or replace these values with threshold severity IDs. Keep a record of the existing preferences and use a reviewed request scoped to the intended application.

Until that contract is confirmed, use the supported [Account Settings](account-settings.md) or [personal notification preferences](configuring-email-and-escalation-notifications.md) procedure for the task. After an approved API update, read back the same application preferences and verify delivery separately; a successful response alone does not prove a recipient received a message.

### API Request Details {#api-request-details}

API request must contain following:

<div class="heal-table-scroll"><table><thead><tr><th>Section</th><th>Value</th></tr></thead><tbody><tr><td>Method</td><td>POST</td></tr><tr><td>URL</td><td>https://&lt;HEAL_IP_HostName&gt;:&lt;HEAL_Port&gt;/appsone-controlcenter/v2.0/api/&lt;AccountIdentifier&gt;/&lt;API Name&gt;</td></tr><tr><td>Request Header</td><td></td></tr><tr><td>Authorization</td><td>Get the access token from HEAL Server. Mention client_id as ‘admin-cli’ and grant_type as ‘password’.<br>Command:<pre><code class="language-bash">curl -X POST -d "client_id=&lt;id&gt;" -d "username=&lt;HEAL_username&gt;" -d "password=&lt;HEAL_password&gt;" -d "grant_type=&lt;type&gt;"
https://&lt;HEAL_IP_HostName&gt;:&lt;HEAL_Port&gt;/auth/realms/master/protocol/openid-connect/token</code></pre>Example:<pre><code class="language-bash">curl -X POST -d "client_id=admin-cli" -d "username=username" -d "password=&lt;password&gt;" -d "grant_type=password"
https://testservernode1:8443/auth/realms/master/protocol/openid-connect/token</code></pre></td></tr><tr><td>Content Type</td><td>Application/json</td></tr></tbody></table></div>

URL Details as follows:

-   **HEAL\_IP\_Hostname**: IP Address or the Hostname of the server where HEAL is installed.
-   **HEAL\_Port**: Port number of the server where HEAL is running.
-   **AccountIdentifier**: Identifier of the Account being monitored. An Account Identifier is available in the Manage Accounts Screen of HEAL Control Center UI.

### APIs {#apis}

1) To update notification preferences for an application, use the following API.

You can set user preferences at application level. Once you update the notification preferences, the application sets the new preferences as default notification preferences for a user assigned to the application. These are displayed in **My Profile** screen in HEAL UI.

**API Name** – notifications

**Format** – PUT /api/accounts/&lt;account\_identifier&gt;/notifications

**Attributes in Input JSON –**

| Type | Name | Description | Mandatory /Optional |
| --- | --- | --- | --- |
| Body | applicationId | Identifier of an application. You can get it from appsone.controller table. | Mandatory |
| Body | signalTypeId | Identifier of a signal type. You can get it from appsone.mst\_subtype table. It can 297 or 298. | Mandatory |
| Body | signalType | Type of a signal. It can be Problem or an Early Warning. You can get it from appsone.mst\_subtype table. | Mandatory |
| Body | severityTypeId | Identifier of the severity (Severe, Default). You can get it from appsone.mst\_subtype table. It can be 295 or 296. | Mandatory |
| Body | severityType | Type of the severity. It can be either Severe or Default. You can get it from appsone.mst\_subtype table. | Mandatory |
| Body | notificationTypeId | Identifier of the notification type. You can get it from appsone.mst\_subtype table. It can have one of the following values:<br>Immediately (#291), If Open for long (#292), If Open for too long (#293), Off (#294) | Mandatory |

**Sample Request JSON –**

```json
[
    {
      "applicationId": 1,
      "signalTypeId": 297,
      "signalType": "Problem",
      "severityTypeId": 295,
      "severityType": "Severe",
      "notificationTypeId": 291
    },
   {
      "applicationId": 1,
      "signalTypeId": 298,
      "signalType": "Early Warning",
      "severityTypeId": 295,
      "severityType": "Severe",
      "notificationTypeId": 291
   },
   {
      "applicationId": 1,
      "signalTypeId": 297,
      "signalType": "Problem",
      "severityTypeId": 296,
      "severityType": "Default",
      "notificationTypeId": 291
   },
   {
      "applicationId": 1,
      "signalTypeId": 298,
      "signalType": "Early Warning",
      "severityTypeId": 296,
      "severityType": "Default",
      "notificationTypeId": 291
   }
]
```
