---
title: "Set your signal notification preferences"
description: "Choose which Low, Warning, and Critical signals notify you"
reading_time: 5
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.779Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3e33da8d-3d5e-4065-846b-b09e69d6f928"
---

In the Classic HEAL UI, you choose which signals notify you by email or SMS. For each application that you are assigned to, you choose by signal type and by severity: Low, Warning, or Critical. Configuring threshold levels does not set up these notifications.

## Before you begin {#before-you-begin}

Ask your administrator which account and applications you need notifications for, and whether email, SMS, or both are configured for you. Also ask the administrator to confirm your email address or mobile number. Ask whether your deployment uses Multi-Level Signal Escalation and, if it does, which escalation level you cover.

**Important:** If you upgraded from an earlier release, check every column for each application that you need, including each Warning column. Low, Warning, and Critical replaced the two earlier severities in the preferences.

## <span id="set-preferences"></span>To set your notification preferences {#to-set-your-notification-preferences}

1.  Open the Classic HEAL UI at the address that your administrator gives you, and then, in the upper-right corner, click your user icon.
2.  Click **My Profile**.
    
    <figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_ce0ccffb6c_ee2d2b2d0304.png" alt="The Services page of the Classic HEAL UI for the ACME Commerce account, with Services, Experience, and Signals on the navigation bar and the Map view of the services. In the upper-right corner, the user icon menu is open and shows My Profile and Logout." style="max-width:100%;height:auto"><figcaption>My Profile in the menu of your user icon.</figcaption></figure>
    
3.  In the left pane, expand **Notifications**, and then click **Signal Notification**.
4.  Under **Email and SMS Settings**, select how you receive notifications. The following table describes the settings.
    
    | Setting | Description |
    | --- | --- |
    | **Email Notifications** and **SMS Notifications** check boxes | Each check box turns on one channel for your signal notifications: email or SMS. You can select both. Each setting applies to every account and application that you can access. |
    | **Enable Email Recipients** check box | Optional. Also sends your notification emails to the addresses in **Email To** and **Email Cc**. These recipients receive emails only when **Email Notifications** is selected. |
    | **Email To** and **Email Cc** boxes | Email addresses, separated by commas, up to 2048 characters in each box. If you type an address in **Email Cc**, also type at least one address in **Email To**. |
    
5.  Under **Signal Notification Preference**, select the **All** check box, or clear it and select a level of detail. Your choice applies to every application that you are assigned to. The following table describes the options.
    
    | Option | Signals that notify you |
    | --- | --- |
    | **All** | Every signal that HEAL generates. |
    | **Instance Level**, **Component Type**, or **Component Name** | Lead signals, that is, Problems and Early Warnings, at that level of detail. The **Host Component Level** and **Component Instance Level** check boxes limit the choice further. |
    | **Category Level** | Info signals, by category. |
    
6.  In the account list under **Preferences**, select the account, and then, in the application search box, type all or part of the application name. Only the applications that are assigned to you appear. If an application is missing, ask your administrator to check your assignment.
7.  In the row for the application, select a value in each column. For each signal type, such as Problem, Early Warning, and Info, there is a column for each severity: Low, Warning, and Critical. The following table describes the values.
    
    | Value | Description |
    | --- | --- |
    | **Immediately** | Notifies you as soon as the signal opens. HEAL also notifies you when the signal stays open longer than the long and the too-long durations. |
    | **If Open for long** | Notifies you when the signal stays open longer than the long duration that your administrator configures. HEAL also notifies you when the signal stays open longer than the too-long duration. The list shows the long duration. |
    | **If Open for too long** | Notifies you when the signal stays open longer than the too-long duration that your administrator configures. The list shows the too-long duration. |
    | **Off** | Does not subscribe you to this signal type and severity. |
    | **L1** through **L7** | Escalation levels. If your deployment uses Multi-Level Signal Escalation, the lists offer these values and **Off** instead of the other values. These levels are tiers of recipients, not severities. L1 is notified first. A higher level is notified only if the signal is still open after the delay that your administrator configures for that level. Select the level that you cover. If you select a level that is not active, you receive no signal notifications. For more information, see [Multi-Level Signal Escalation](multi-level-signal-escalation.md). |
    
8.  Click **Save**. To set the preferences of another application, repeat steps 6 through 8.
9.  To verify, reopen **Signal Notification** for the same account and application, and then check each saved value. A saved preference does not prove delivery. If notifications do not arrive, ask your administrator to check your email address and mobile number, the mail server, and the SMS gateway.

## <span id="what-notifications-tell-you"></span>Which notifications you receive and how to read them {#which-notifications-you-receive-and-how-to-read-them}

HEAL sends a notification for a Problem or an Early Warning when one of the following occurs:

-   The signal opens.
-   A new service joins the Timeline of the signal.
-   A new Critical event is added to the Timeline.
-   The severity of the signal changes.
-   The signal is upgraded from Early Warning to Problem.
-   The signal stays open longer than the long or the too-long duration.
-   The signal closes.

A close notification does not prove recovery. A saved change to thresholds or anomaly settings, a data gap, or a maintenance window can also close a signal. For more information about closure reasons, see [Compare the results with the settings](mltg-check-anomalies.md#compare).

Your preferences decide which of these notifications you receive. However, HEAL sends notifications about transaction KPI events to every user who is assigned to the application, and you cannot turn them off. The following table explains more about these notifications.

| Item | What to know |
| --- | --- |
| Applications | You receive notifications only for services in the applications that are assigned to you. |
| Severity | The severity of the latest violating event of the signal. It can go down as well as up between notifications for the same signal. Low is still a breach, not a recovery. |
| Severity columns | Each column is a separate subscription. For example, a Low event need not notify you if you subscribe only to Critical. After HEAL notifies you about a signal, you also receive its severity-change notifications. |
| Event total in an email | Counts the events in the life of the signal so far, not its anomalies. |

## Next step {#next-step}

To compare live anomalies with your threshold settings, see [Check anomalies after you change thresholds](mltg-check-anomalies.md).
