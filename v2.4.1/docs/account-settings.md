---
title: "Configure account mail, SMS, license and notification preferences"
description: "Configure Classic Control Center account delivery settings and license preferences, with build-specific guidance for escalation."
reading_time: 5
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.582Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "cb57e62b-4429-44df-a045-1e7e3c763b05"
---

Use **Classic Control Center** for the mail server, SMS gateway, license details and application notification preferences documented here. For account identity and account-level anomaly settings, use [Create and manage accounts](control-center-administration-guide-account.md) in the **new HEAL UI**. To change your own delivery preferences, see [Manage my notification preferences](signal-notifications.md).

### Navigating To Account Settings {#navigating-to-account-settings}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p052-01.png" alt="HEAL Admin Account screen showing Manage section with 8 Accounts and License tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Log on to HEAL Control Center UI.

**2.** Click on the **Admin** tab and click **Account**.

The below 2 tabs are displayed:

| Tabs | Link |
| --- | --- |
| Accounts | Accounts Tab |
| License | License Tab |

#### Accounts Tab {#accounts-tab}

Select **Accounts**. The **Manage Accounts** screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p053-01.png" alt="Manage Accounts screen listing accounts with Account, Identifier, Timezone, Last Modified By and Last Modified On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the list of accounts. Click on any of the account names.

The **Manage Account Settings** screen is displayed.

#### License Tab {#license-tab}

Select **License**. License Details screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p053-02.png" alt="License Details screen with Name and Value columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see the below list:

**Name:** The licenses available for specific functions (applications and nodes, etc)

**Value:** The number of functions to which the license is applied.

### Account-Level Anomaly Settings {#account-level-anomaly-settings}

An account also carries the anomaly settings that govern threshold-based anomaly detection for everything beneath it: which severity levels — **Low**, **Warning** and **Critical** — the account may use, and the account's closing window and max data breaks. These are not part of the **Manage Account Settings** screen described on this page. They are set on the Add/Edit Account form in the Control Center, and applications and services beneath the account inherit them. Saving a change to them force-closes every anomaly open in that scope, whether or not the underlying condition has resolved, and violation tracking restarts, so a continuing breach must meet Persistence again before a new anomaly opens. At account scope this reaches every application, service and KPI beneath it, so prefer the narrowest scope that does the job.

For the procedure, see [Set severity levels and closure counts for an account](mltg-set-account-anomaly-settings.md). For what each setting does, which screen and scope owns it, and how it is inherited, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value).

### Configuring Mail Server Settings {#configuring-mail-server-settings}

Open **Admin &gt; Account &gt; Accounts**, select the intended account and choose **Notifications &gt; Mail Server** in Manage Account Settings. Use the SMTP connection and sender details supplied by your mail administrator.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p054-01.png" alt="Manage Account Settings - Mail Server form with numbered fields for SMTP configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

| 1 | Enter the IP address of the system where SMTP server is installed. |
| --- | --- |
| 2 | Enter the active SMTP server port number. Default port number is 25. |
| 3 | Select the SMTP security. The available options are 'None' / 'SSL' / 'TLS'. |
| 4 | Enter a valid username to connect to the SMTP server. |
| 5 | Enter the corresponding password. |
| 6 | Enter a valid email ID using which HEAL application sends notification emails. |
| Before saving | Enable **Email Notifications** for the account when setting up email delivery. Confirm the endpoint, security and sender with your mail administrator. |
| 7 | Click **Save** to apply the settings. |
| 8 | Click **Cancel** to discard the values entered in the UI controls. |

Reopen Mail Server for the same account and verify the non-secret settings. Then complete the recipient preferences and approved receipt check in [Email Notifications](email-notifications.md). A saved account form alone does not confirm delivery.

### Configuring SMS Gateway Settings {#configuring-sms-gateway-settings}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p055-01.png" alt="Manage Account Settings - SMS Gateway configuration screen with HTTP protocol selected and numbered fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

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

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p057-01.png" alt="Manage Account Settings - SMS Gateway screen (HTTP protocol) showing the SMS Settings - Placeholders popover with Select All, Mobile Number (checked), and Message options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

If you select **TCP** in **Protocol**, you get options as displayed in following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p058-01.png" alt="Manage Account Settings - SMS Gateway configuration screen with TCP protocol selected showing User Defined Parameters" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Escalation settings for builds with the earlier labels {#escalation-settings-for-builds-with-the-earlier-labels}

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Check the deployed escalation build.</strong> The screenshot and values in this subsection describe the earlier <strong>Open for long</strong> / <strong>Open for too long</strong> screen in Classic Control Center. Use them only when those are the labels in your deployment. If the escalation build and its database migration are deployed and the screen shows <strong>L2–L7</strong>, follow <a href="../configuring-signal-escalation-control-center/">Configure signal escalation</a> instead. That procedure states the build prerequisites; its durations must be checked against the saved deployment values. The documentation version or an example screenshot cannot tell you which escalation build is installed.</p></div>

Click **Escalation Settings** option in **Notifications** pane on the left side to configure the escalation time period for a Signal. The following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p059-01.png" alt="Manage Account Settings - Escalation Settings with Escalation Time Period Configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In the earlier escalation screen, **Open for long** and **Open for too long** are global configurations. The earlier procedure documents defaults of 120 and 240 minutes respectively. Check the saved values in the installed build; these are not defaults for the L2–L7 procedure.

Acceptable range for Open for long: 15 minutes (minimum), 1440 (maximum)

Acceptable range for Open for too long: 30 minutes (minimum), 2880 (maximum)

Value of **Open for too long** should be greater than and in multiples of value of **Open for long**.

SMS or Email notification is sent to the user as per the time interval defined for global configurations.

## Setting Preferences {#setting-preferences}

Click **Preference** option in **Notifications** pane on the left side to display following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p060-01-r1.png" alt="Manage Account Settings - Preferences screen showing default notification preferences for each application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p060-02-r1.png" alt="Manage Account Settings - Preferences screen with notification preference dropdown selection" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can create and edit default notification preferences for each application. Same are reflected in HEAL UI for all the users. “Immediately” is the default selection for all signal types.

Where a preference is expressed per severity, this release replaces the earlier **Severe** and **Default** pair with the three threshold levels — **Low**, **Warning** and **Critical** — so an individual severity can be switched on or off. Escalation levels, delivery channels and the recipients configured against them are unchanged by the upgrade; see [Review threshold settings after you upgrade to v2.4.1](mltg-review-after-upgrade.md).
