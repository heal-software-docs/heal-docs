---
title: "Signal Notifications"
description: "Choose which alerts you receive, by email or SMS, and at what granularity."
reading_time: 7
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:35.494Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "50825943-9eed-4adc-82ac-7f3adfed75b9"
---

Signal Notifications let you control which alerts you get and how you get them. Each user picks email or SMS, recipient lists, and the granularity (component, instance, category, or all) for each application they have access to.

## Choose the procedure for your preference labels {#choose-the-procedure-for-your-preference-labels}

Confirm your assigned applications and configured email/SMS channels with the account administrator before changing preferences. Use **Classic HEAL UI &gt; user icon &gt; My Profile &gt; Notifications &gt; Signal Notification** for the profile workflow documented here.

If the dropdown offers **L1–L7**, [set your notification channels and escalation preferences](configuring-email-and-escalation-notifications.md) using the MLSE procedure. The Immediately / If Open for long / If Open for too long explanations below describe the earlier preference model; they do not define L1–L7 timing or reminder caps. Severity columns such as Critical, Warning and Low describe signal severity, not escalation levels.

After using **Save**, reopen the same account and application and confirm the channel, scope and preferences. Then join an administrator-approved delivery check in [Multi-Level Signal Escalation](multi-level-signal-escalation.md); if no message arrives, [diagnose a missing escalation or delivery](multi-level-signal-escalation-troubleshooting.md).

An individual event is created in one of three ways:

-   Automatic via the Machine Learning Engine (MLE).
-   Manual threshold-based rule.
-   Availability-based rule.

## User-specific notifications {#user-specific-notifications}

Many alerts can be generated, but each user only cares about a subset. Notifications are split into:

-   **Application level.** Per-application defaults.
-   **User level.** Each user defines their own preferences so they only get the alerts they need.

![User assignment example](https://docs.healsoftware.ai/v2.4.1/assets/media/id_6a920f20b9_4ee0f4cdc74a.png)

Example assignments:

-   **User 1 (OS).** Country Application. Selected host-level alerts.
-   **User 2 (MW).** MW Application. Selected component-level alerts.
-   **User 3 (DB).** DB Application. Selected component-level alerts.
-   **User 4 (App Owner).** Country Application. Selected all alerts.

**Scenario walkthrough:**

-   Component-level event on WAS. Early Warning raised. Notifications go to User 2 and User 4.
-   Component-level event on DB. Early Warning continues. Notifications to User 3 and User 4.
-   Host-level event on IHS. Notifications to User 1 and User 4.
-   Host-level event on DB. Notifications to User 1 and User 4.

Severity-change emails and reminder emails go to every user who already received notifications for the signal. Transaction-related KPI events always go to every user assigned to the application, with no opt-out.

## Open My Profile {#open-my-profile}

Click the user icon in the top-right corner. Pick **My Profile**. Email and SMS settings are audited.

![My Profile menu](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ce0ccffb6c_ee2d2b2d0304.png)

## Signal Notifications {#signal-notifications}

![Signal Notifications settings](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a4a96733d4_aa1356089ce7-r1.png)

**1\. Email Notifications.** Switch on to receive emails. User-level setting that applies across every account and application you can access.

**2\. SMS Notifications.** Same scope. Switch on for SMS.

**3\. Email recipients.** Switch on **Enable Email Recipients** to send to specific addresses. Add comma-separated addresses to **Email To** and **Email Cc**. Notes:

-   If both boxes are empty, emails go to the default user the recipients are added to.
-   If you fill **Email Cc**, you must also fill at least one address in **Email To**.
-   Recipients only get emails when **Email Notifications** is on.

**4\. Signal Notification Preference.** Pick the alert type. **All** means notifications for every signal HEAL generates.

**5\. Granularity.** Pick **Component Type**, **Component Name**, or **Instance Level** for Lead Signals. Pick **Category Level** for Info Signals. The choice applies to every application you are assigned to. New users default to Application level.

**6\. Account selection.** Pick the account whose preferences you are setting. The preferences apply to every application in that account.

**7\. Application search.** Find an application by full or partial name.

![Notification preferences detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_29b3eed54a_f599b15acdd0-r1.png)

![Notification preferences detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_056c77f8d7_26cc111cff3f-r1.png)

![Notification preferences per signal](https://docs.healsoftware.ai/v2.4.1/assets/media/id_48a1413f95_ea3244e789fd-r1.png)

**1\. Application list.** Applications the Product Admin granted you access to.

**2\. Critical Problem.** Pick a notification preference.

**3\. Warning Problem.** Pick a preference.

**4\. Low Problem.** Pick a preference.

**5\. Critical Early Warning.** Pick a preference.

**6\. Warning Early Warning.** Pick a preference.

**7\. Low Early Warning.** Pick a preference.

**8\. Critical Info Signal.** Pick a preference.

**9\. Warning Info Signal.** Pick a preference.

**10\. Low Info Signal.** Pick a preference.

**11\. Save.** Apply the settings.

**12\. Cancel.** Discard the settings.

Category Level selection (Info Signals):

![Category Level selection](https://docs.healsoftware.ai/v2.4.1/assets/media/id_16de8fe58f_551a1bbb83e1-r1.png)

Component Level selection:

![Component Level selection](https://docs.healsoftware.ai/v2.4.1/assets/media/id_5122307bf3_499ce0855b45-r1.png)

Available preferences for a Lead Signal:

![Lead Signal preferences](https://docs.healsoftware.ai/v2.4.1/assets/media/id_e2b33ced0d_9be597e28bc0-r1.png)

Available preferences for an Info Signal:

![Info Signal preferences](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a2749996e5_9b3e139d561d-r1.png)

For **If Open for long** and **If Open for too long** preferences, you can see the configured duration.

## Forensic notifications {#forensic-notifications}

![Forensic notifications](https://docs.healsoftware.ai/v2.4.1/assets/media/id_652abf20db_a021e6bdc603-r1.png)

Switch forensic notifications on or off, pick the applications you want emails for, and enter a suppression duration in minutes (the gap between two forensic emails). Emails fire only when the toggle is on.

## Batch Job enabled {#batch-job-enabled}

When batch job monitoring is on, you also see batch signals in the HEAL UI.

![Batch signals enabled](https://docs.healsoftware.ai/v2.4.1/assets/media/id_7ed59b9226_f04e33a7d81b.png)

Pick preferences for severe and default batch signals.

![Batch signal preferences](https://docs.healsoftware.ai/v2.4.1/assets/media/id_d87f227932_fd102a15486d.png)

## Notification preferences {#notification-preferences}

Set per-application preferences for each signal type. The four options:

-   **Immediately.** Notify as soon as the signal is raised. Default for new applications.
-   **If Open for long.** Notify when the signal stays open past the “long time” threshold (admin-configured in Control Center).
-   **If Open for too long.** Notify when the signal stays open past the “very long time” threshold (admin-configured in Control Center).
-   **Off.** No notifications.

For **Immediately**, you receive notifications when the signal opens, upgrades, or closes.

For the long and too-long options, you receive:

-   A notification when a signal is raised on an application assigned to you.
-   Reminder emails on the long-time or very-long-time interval.
-   A notification when the signal closes or upgrades.
-   A notification when an assigned application is affected because one of its services lies in the path of a signal raised on another application you do not own.

## Multi-level subscription {#multi-level-subscription}

If you pick **Immediately**, HEAL also assigns you **Open for long** and **Open for too long**. If you pick **Open for long**, HEAL also assigns **Open for too long**.

## Summary placeholders {#summary-placeholders}

In the Behavior Event Summary, HEAL shows the last N events. The highest-severity events come first — Critical, then Warning, then Low — with lower-severity events filling in if there are fewer than N at the higher levels. If Critical events exceed N, the latest Critical ones win. The Workload Event Summary follows the same logic.

## <span id="alert-notification-on-severe-event"></span>Alert notification on Critical events {#alert-notification-on-critical-events}

Every **Critical** event — the level the old severe threshold migrated to — triggers a notification to every user with the **Immediately** preference. If multiple Critical events fire in one minute across or within a service, HEAL sends one consolidated notification instead of several. Summary placeholders carry the details. This setting is off by default.

## Notification reminders {#notification-reminders}

HEAL sends reminder emails to users with **Open for long** and **Open for too long**. For example, if Open for long is 15 minutes and Open for too long is 30 minutes, reminders fire every 15 or 30 minutes after the signal opens. The first email goes out 15 minutes after the signal opens, then every 15 minutes, ending when the signal closes or upgrades. The same pattern applies for too long.

If a reminder is scheduled for 12:00 PM and at the same moment two services join the timeline, five new Critical events fire, and the signal severity changes from Low to Critical, HEAL sends two emails. One is the reminder. The other carries the new Critical events, the new services, and the severity change. Placeholders include the event details.

### Examples {#examples}

**Notifications when an end-user-impacting signal stays open for a long time.**

Set **Critical Problem**, **Warning Problem** and **Low Problem** for every assigned application to **If Signal remains open for long time**. You only get notifications when those problems stay open past the threshold.

**Mixed preferences walkthrough.**

Settings for one application:

-   Low Early Warning **If Open for too long** = 4 hours.
-   Critical Early Warning **If Open for too long** = 2 hours.
-   Critical Problem = **Immediately**.

HEAL detects a Low Early Warning at 1 PM:

-   No notification until 5 PM.
-   After 5 PM, if the warning still persists, you get the reminder (within 15 minutes).
-   Reminders continue every 4 hours.
-   Final notification when the warning closes or upgrades. No notifications between reminders.

The Early Warning becomes Critical at 2 PM (timer starts from when the signal began):

-   No notification until 3 PM.
-   After 3 PM, if the Critical warning still persists, you get the reminder.
-   Reminders continue every 2 hours.
-   Final notification when it closes or upgrades.

The Critical Early Warning becomes a Critical Problem at 2:30 PM:

-   You immediately get a notification that severity changed to Critical.
-   Every update on this signal ID also triggers an immediate notification.

Next

-   [Signal Notifications Templates](signal-notifications-templates/index.md) — customize email content.
-   [Navigating Signal Tab](signals-list/index.md) — problems and early warnings.
-   [HEAL UI Security](heal-ui-security.md) — session protection.
