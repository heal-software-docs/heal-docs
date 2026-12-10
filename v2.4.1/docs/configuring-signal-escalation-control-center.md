---
title: "Configuring Signal Escalation in the Control Center"
description: "Set signal-escalation durations in the Control Center Escalation Settings."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.450Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "1dae2610-1503-4d1a-bfc7-b704afdbaf49"
---

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Documented interface: Classic Control Center.</strong> Open <strong>Admin &gt; Account &gt; Accounts &gt; Manage Account Settings &gt; Escalation Settings</strong>. Use this L2–L7 procedure only after the escalation build and database migration named below are deployed. If the screen still shows only <strong>Open for long</strong> and <strong>Open for too long</strong>, use the applicable earlier-build section in <a href="../account-settings/">account notification settings</a> and confirm the installed build before applying L2–L7 values.</p></div>

> **Scope:** This guide covers configuring signal-escalation *durations* in the HEAL Control Center UI. For what the feature does, see the [Multi-Level Signal Escalation](multi-level-signal-escalation.md) overview. Backend settings — suppression time, maximum reminders, custom templates, and timing mode — are configured separately in [Signal Escalation — Database Configuration](signal-escalation-database-configuration.md).

## Prerequisites {#prerequisites}

The escalation build and its database migration must already be deployed. See [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md).

### Prepare the account and recipients {#prepare-the-account-and-recipients}

-   Confirm the account you are allowed to configure and agree the recipient groups and delays with the on-call owner.
-   Have the platform operator confirm active levels, timing mode, suppression, reminder caps and any application override in [database configuration](signal-escalation-database-configuration.md). These settings are separate from the duration fields below.
-   Configure the required SMTP/SMS channel in [Account Settings](account-settings.md), confirm recipient application access, and arrange for each recipient to [set your notification channels and escalation preferences](configuring-email-and-escalation-notifications.md). Duration changes alone do not subscribe users or connect a delivery gateway.

## 1\. Log in to the Control Center {#1-log-in-to-the-control-center}

Log in to the HEAL Control Center and navigate to:

```
Admin → Account → Accounts
```

## 2\. Select an account {#2-select-an-account}

-   Select the required account.
-   Click **Manage Account Settings**.  
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mrsvig7k_u780wkqhi.png" alt="Manage Account Settings showing the Mail Server form and the Notifications menu with Escalation Settings."><figcaption class="fd-image-caption">Manage Account Settings</figcaption></figure>
    
    3\. Open Escalation Settings
    

Navigate to:

```
Manage Account Settings → Escalation Settings
```

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mrsvka58_zbgvauask.png" alt="Escalation Settings with minute inputs for L2 through L7, allowed-duration guidance, and Save and Cancel controls."><figcaption class="fd-image-caption">Escalation Settings</figcaption></figure>

This page allows configuring escalation durations for **L2 to L7**.

> **Note:** L1 (Immediate) is fixed and is not displayed in the Control Center.

## 4\. Configure escalation durations {#4-configure-escalation-durations}

Enter durations in minutes and follow the validation displayed on your form. The L2–L7 form shows a range of **0–1440 minutes** for each level and requires each later duration to be greater than the previous one: **L7 &gt; L6 &gt; L5 &gt; L4 &gt; L3 &gt; L2**. The values shown in examples are not defaults.

Configure the required escalation duration for each level.  

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mrsvp8xi_pblc9c6tg.png" alt="Escalation Settings example with L2 through L7 set to 10, 15, 20, 25, 30 and 35 minutes, and Save enabled."><figcaption class="fd-image-caption">Configure Escalation Duration</figcaption></figure>

Renamed labels

The following labels have been renamed in this release:

| Previous label | New label |
| --- | --- |
| Open For Long | **L2** |
| Open for Too Long | **L3** |

### Example configuration {#example-configuration}

| Level | Duration |
| --- | --- |
| L2 | 10 Minutes |
| L3 | 15 Minutes |

The following timing example assumes the predecessor-based FIRST\_FIRE behavior described in the escalation overview, eligible recipients and incoming messages. Confirm the installed timing mode before using these times to predict a notification.

### Escalation flow {#escalation-flow}

-   L1 receives the notification immediately when the first event is generated.
-   L2 is notified after the configured L2 duration (for example, 10 minutes).
-   L3 is notified after the configured L3 duration has elapsed from the L2 notification time (for example, 15 minutes after L2 is notified).
-   The same escalation pattern continues sequentially up to L7, with each level being notified based on its configured duration from the previous level's notification time.

## 5\. Save the configuration {#5-save-the-configuration}

Click **Save** to apply the escalation settings.

### Verify the saved account and the notification chain {#verify-the-saved-account-and-the-notification-chain}

1.  Reopen **Manage Account Settings &gt; Escalation Settings** for the same account. Compare every intended duration with the values you saved; resolve validation or permission errors before continuing.
2.  Confirm whether the target application uses the account settings or an application override with the platform operator. A different application scope can produce different timing.
3.  With the on-call owner, follow the approved recipient and delivery check in [Multi-Level Signal Escalation](multi-level-signal-escalation.md). Observe the next eligible signal message/reminder after the configured wait; elapsed time alone does not advance escalation.

If the saved settings or expected recipients do not match, [diagnose a missing escalation or delivery](multi-level-signal-escalation-troubleshooting.md). Keep the account, application and signal ID with the observation time for support.

---

*Related:* [Feature overview](multi-level-signal-escalation.md) · [Deployment](deploying-multi-level-signal-escalation.md) · [Database configuration](signal-escalation-database-configuration.md)
