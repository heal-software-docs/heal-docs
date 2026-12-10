---
title: "Account Settings"
description: "Manage account and license details, mail server, SMS gateway, escalation settings, and preferences."
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:33.995Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "313d4b9c-7ce1-4619-84c0-149997b55856"
---

### Navigating To Account Settings {#navigating-to-account-settings}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p052-01.png" alt="HEAL Admin Account screen showing Manage section with 8 Accounts and License tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Log on to HEAL Control Center UI.

**2.** Click on the **Admin** tab and click **Account**.

The below 2 tabs are displayed:

| Tabs | Link |
| --- | --- |
| Accounts | Accounts Tab |
| License | License Tab |

#### Accounts Tab {#accounts-tab}

Select **Accounts**. The **Manage Accounts** screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p053-01.png" alt="Manage Accounts screen listing accounts with Account, Identifier, Timezone, Last Modified By and Last Modified On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the list of accounts. Click on any of the account names.

The **Manage Account Settings** screen is displayed.

#### License Tab {#license-tab}

Select **License**. License Details screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p053-02.png" alt="License Details screen with Name and Value columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the below list:

**Name:** The licenses available for specific functions (applications and nodes, etc)

**Value:** The number of functions to which the license is applied.

### Configuring Mail Server Settings {#configuring-mail-server-settings}

To navigate to **Manage Account settings.** 

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p054-01.png" alt="Manage Account Settings - Mail Server form with numbered fields for SMTP configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| 1 | Enter the IP address of the system where SMTP server is installed. |
| --- | --- |
| 2 | Enter the active SMTP server port number. Default port number is 25. |
| 3 | Select the SMTP security. The available options are 'NONE' / 'SLS' / 'TLS'. |
| 4 | Enter a valid username to connect to the SMTP server. |
| 5 | Enter the corresponding password. |
| 6 | Enter a valid email ID using which HEAL application sends notification emails. |
| 7 | Click **Save** to apply the settings. |
| 8 | Click **Cancel** to discard the values entered in the UI controls. |

### Configuring SMS Gateway Settings {#configuring-sms-gateway-settings}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p055-01.png" alt="Manage Account Settings - SMS Gateway configuration screen with HTTP protocol selected and numbered fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| 1 | Enter the IP address of the SMS Gateway. |
| --- | --- |
| 2 | Enter the SMS Gateway Port number. |
| 3 | Enter the country code. |
| 4 | Select the SMS Gateway Protocol. The available options are 'HTTP' and 'TCP'. |
| 5 | Select SMS dispatch mode. You can choose to send single or multiple SMS(es) in one notification. |
| 6 | Select the request method.<br>HTTP Request Methods: GET, POST, and PUT.<br>GET – Requests data from a specified resource.<br>POST – Submits data to be processed to a specified resource.<br>PUT - Updates data in a specified resource. |
| 7 | Enter the relative URL.<br>A relative URL is any URL that does not explicitly specify the protocol and/or domain.<br>Example: "HTTP://" |
| 8 | The user defined parameters are passed as query string.<br>Click "+" to add more parameters. Click "x" to remove added parameter. You can add mobile number or a message as placeholders in **Value** box. Mobile Number gets replaced dynamically at run time with actual Mobile Number. Message gets replaced with details in SMS template dynamically at run time. |
| 9 | Click **Save** to apply the settings. |
| 10 | Click **Cancel** to discard the values entered in the UI controls. |

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p057-01.png" alt="Manage Account Settings - SMS Gateway screen (HTTP protocol) showing the SMS Settings - Placeholders popover with Select All, Mobile Number (checked), and Message options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you select **TCP** in **Protocol**, you get options as displayed in following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p058-01.png" alt="Manage Account Settings - SMS Gateway configuration screen with TCP protocol selected showing User Defined Parameters" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Configuring Escalation Settings {#configuring-escalation-settings}

Click **Escalation Settings** option in **Notifications** pane on the left side to configure the escalation time period for a Signal. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p059-01.png" alt="Manage Account Settings - Escalation Settings with Escalation Time Period Configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Open for long** and **Open for too long** are Global Configurations. Default values for these attributes are 120 and 240 minutes respectively.

Acceptable range for Open for long: 15 minutes (minimum), 1440 (maximum)

Acceptable range for Open for too long: 30 minutes (minimum), 2880 (maximum)

Value of **Open for too long** should be greater than and in multiples of value of **Open for long**.

SMS or Email notification is sent to the user as per the time interval defined for global configurations.

## Setting Preferences {#setting-preferences}

Click **Preference** option in **Notifications** pane on the left side to display following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p060-01-r1.png" alt="Manage Account Settings - Preferences screen showing default notification preferences for each application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p060-02-r1.png" alt="Manage Account Settings - Preferences screen with notification preference dropdown selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can create and edit default notification preferences for each application. Same are reflected in HEAL UI for all the users. “Immediately” is the default selection for all signal types.
