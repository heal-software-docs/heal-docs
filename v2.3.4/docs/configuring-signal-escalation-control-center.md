---
title: "Configuring Signal Escalation in the Control Center"
description: "Set signal-escalation durations in the Control Center Escalation Settings."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.801Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "8f1aaead-a696-466a-b923-35678ce4b832"
---

> **Scope:** This guide covers configuring signal-escalation *durations* in the HEAL Control Center UI. For what the feature does, see the [Multi-Level Signal Escalation](multi-level-signal-escalation.md) overview. Backend settings — suppression time, maximum reminders, custom templates, and timing mode — are configured separately in [Signal Escalation — Database Configuration](signal-escalation-database-configuration.md).

## Prerequisites {#prerequisites}

The escalation build and its database migration must already be deployed. See [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md).

## 1\. Log in to the Control Center {#1-log-in-to-the-control-center}

Log in to the HEAL Control Center and navigate to:

```
Admin → Accounts
```

## 2\. Select an account {#2-select-an-account}

-   Select the required account.
-   Click **Manage Account Settings**.  
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_mrsvig7k_u780wkqhi.png" alt=""><figcaption class="fd-image-caption">Manage Account Settings</figcaption></figure>
    
    3\. Open Escalation Settings
    

Navigate to:

```
Manage Account Settings → Escalation Settings
```

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_mrsvka58_zbgvauask.png" alt=""><figcaption class="fd-image-caption">Escalation Settings</figcaption></figure>

This page allows configuring escalation durations for **L2 to L7**.

> **Note:** L1 (Immediate) is fixed and is not displayed in the Control Center.

## 4\. Configure escalation durations {#4-configure-escalation-durations}

Configure the required escalation duration for each level.  

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_mrsvp8xi_pblc9c6tg.png" alt=""><figcaption class="fd-image-caption">Configure Escalation Duration</figcaption></figure>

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

### Escalation flow {#escalation-flow}

-   L1 receives the notification immediately when the first event is generated.
-   L2 is notified after the configured L2 duration (for example, 10 minutes).
-   L3 is notified after the configured L3 duration has elapsed from the L2 notification time (for example, 15 minutes after L2 is notified).
-   The same escalation pattern continues sequentially up to L7, with each level being notified based on its configured duration from the previous level's notification time.

## 5\. Save the configuration {#5-save-the-configuration}

Click **Save** to apply the escalation settings.

---

*Related:* [Feature overview](multi-level-signal-escalation.md) · [Deployment](deploying-multi-level-signal-escalation.md) · [Database configuration](signal-escalation-database-configuration.md)
