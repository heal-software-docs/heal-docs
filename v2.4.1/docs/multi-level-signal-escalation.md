---
title: "Multi-Level Signal Escalation"
description: "How escalation notifies the right people in order while an incident stays open."
reading_time: 13
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:44.780Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "789790a4-4e32-43e6-8a38-da66380867e8"
---

**Multi-Level Signal Escalation** makes sure the right people are notified at the right time, in the right order, while an incident stays open — instead of alerting everyone at once. It is the escalation facet of HEAL [Signal Notifications](signal-notifications.md): *Signal Notifications* controls *who* is notified and through which channel, [Signal Notifications Templates](signal-notifications-templates/index.md) control *what the message says*, and escalation controls *the order and timing* in which levels of people are brought in.

> **Who this is for:** account administrators and operations / on-call teams who need to understand signal escalation.  
> **Scope:** this article is the *feature overview* — what escalation does, how it works, and what each setting means. Step-by-step *configuration* (in the HEAL Control Center) and *deployment* (Install &amp; Upgrade) are covered in their own guides, linked at the end.

## Set up escalation and prove delivery {#set-up-escalation-and-prove-delivery}

Complete these handoffs for one agreed account and application. **Multi-Level Thresholds (MLT)** assigns Low, Warning and Critical severity to metric breaches; **Multi-Level Signal Escalation (MLSE)** assigns recipient levels and timing to an existing signal. Enabling MLT does not by itself deploy MLSE or configure email/SMS delivery.

1.  **Platform operator — confirm the deployment.** Check the installed service versions and available escalation labels before following L1–L7 steps. Use [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md) to confirm the builds and migration. If the product still shows only the earlier timing labels, ask the platform owner which upgrade and procedure applies.
2.  **Platform operator — prepare active levels and timing.** Follow [database configuration](signal-escalation-database-configuration.md) for the intended account and any application override. Record the active levels, timing base, suppression and reminder caps. Give the account administrator the resulting configuration; keep credentials and database access with the authorized operator.
3.  **Account administrator — configure channels and durations.** Use [Account Settings](account-settings.md) in Classic Control Center for the SMTP server or SMS gateway, then [configure escalation durations](configuring-signal-escalation-control-center.md). Confirm the intended users have access to the application. Topology Connections describe service relationships; adding one does not configure an email or SMS delivery connection.
4.  **Each recipient — choose their delivery and level.** In the documented Classic HEAL UI profile, [set your notification channels and escalation preferences](configuring-email-and-escalation-notifications.md) for the correct account, application, signal type and severity. Agree who covers L1 and each later level; at least one eligible L1 recipient is required. Save and reopen the same scope to confirm the selections.
5.  **Administrator and recipients — verify delivery together.** Use an approved test application or an existing eligible signal, approved recipients and an agreed observation window. Record its signal ID, type/severity, scope and expected recipient levels. Confirm receipt at L1 and, while the signal remains open, at each intended later level after its timing conditions and the next incoming message/reminder. Check message content and recipients against the saved settings.

A saved form or running service is not proof that a message was delivered. If no suitable controlled event is available, record delivery verification as pending; do not create a production outage or change monitoring thresholds just to test notifications. If the expected result is missing, [diagnose a missing escalation or delivery](multi-level-signal-escalation-troubleshooting.md).

## Overview {#overview}

When something goes wrong in a monitored environment (a server's CPU spikes, a service stops responding, a KPI crosses a threshold), HEAL raises a **signal** — a single incident record correlated from one or more **anomalies**. An anomaly is one continuous breach of a KPI: it opens once a threshold level's persistence count is met, is updated in place while the breach lasts, and closes when the readings settle. Escalation moves the notifications for that signal through **ordered levels**:

-   **Level 1 (L1)** — the first group notified the moment a signal appears.
-   **Level 2 (L2)** — a broader or higher-tier group, notified only if the signal is still open after a configured delay.
-   **Level 3 (L3), Level 4 (L4), …** — each subsequent level is notified later, widening the circle of awareness.

At every level:

-   The people assigned to **that level** appear in the **To** line of the email.
-   Everyone who was notified at any **earlier level** is automatically added to the **Cc** line — so context is preserved as the incident moves up the chain.

The same ordered pattern applies to SMS notifications. Escalation is strictly sequential: a higher level never fires before the level below it has fired at least once.

**Not to be confused with Multi-Level Thresholds.** Multi-Level Thresholds is a different feature: it acts on a metric before any anomaly exists, its levels grade how bad a reading is, and the trigger is the metric's value. Escalation levels act on a signal that is already open, and the trigger is elapsed time — they decide who is notified next, not how serious the reading is. For that feature, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

## How escalation works — a walkthrough {#how-escalation-works-a-walkthrough}

### Sample setup {#sample-setup}

Consider an account configured with three levels:

| Level | Notifies | Waits | Then re-fires every | Max sends |
| --- | --- | --- | --- | --- |
| **L1** | On-call engineers | 0 min (immediate) | Every signal | Unlimited |
| **L2** | Engineering managers | 5 min after L1 | 120 min | 3 |
| **L3** | Directors | 15 min after L2 | 240 min | 2 |

*The **Max sends** column is the level's **Max reminders** setting (see *Configuring escalation levels* below) — the cap on how many times that level fires for a single signal.*

### Timeline for a single open incident {#timeline-for-a-single-open-incident}

Assume a signal arrives at **T = 0** and stays open, with reminder messages arriving every few minutes.

| Time | What happens | Who gets notified |
| --- | --- | --- |
| **T = 0** | Signal arrives. L1 fires immediately. | **To:** L1 · **Cc:** none |
| **T = 3 min** | Reminder arrives. L1 fires again. L2 still waiting (5 min not yet elapsed). | **To:** L1 · **Cc:** none |
| **T = 5 min** | Reminder arrives. L2's 5-minute wait is over → L2 fires for the first time. | **To:** L2 · **Cc:** L1 |
| **T = 10 min** | Reminder arrives. L1 fires. L2 is in its 120-minute suppression window. L3 still waiting. | **To:** L1 · **Cc:** none |
| **T = 20 min** | Reminder arrives. L3's 15-minute wait (since L2 first fired at T=5) is over → L3 fires for the first time. | **To:** L3 · **Cc:** L1 + L2 |
| **T = 125 min** | Reminder arrives. L2's 120-minute suppression window has elapsed → L2 re-fires (2nd time). | **To:** L2 · **Cc:** L1 |
| **T = 245 min** | Reminder arrives. L2 re-fires (3rd time — its cap). | **To:** L2 · **Cc:** L1 |
| **T = 365 min** | Reminder arrives. L2 has reached its cap of 3 → silently skipped. L1 and L3 still follow their own rules. | **To:** L1 · **Cc:** none |

*Note:* a level fires on the **next reminder after** its wait or suppression window elapses — nothing fires on a timer. Real-world fire times therefore depend on how often reminders arrive; the exact minutes above are illustrative.

### When the signal is resolved {#when-the-signal-is-resolved}

When the signal moves to **CLOSED** or **UPGRADED**:

-   The escalation state for that signal is **deleted**.
-   All counters (fire counts, suppression timers, user lists) are reset.
-   If the same signal id is reused later for a new incident, escalation starts fresh from L1.

## Before you begin {#before-you-begin}

Before enabling escalation for a new account or application, confirm:

-   At least one active escalation level is configured for the account.
-   L1 has at least one eligible user — otherwise no escalation will ever start.
-   Each user who should receive notifications has a `notificationTypeId` that matches one of the active escalation levels.
-   Users whose `notificationTypeId` does not match any active level have been *intentionally* opted out (they will not receive signal notifications).
-   Reminder messages are actually flowing from upstream — otherwise suppressed levels will not re-fire.
-   `maxReminders` values are high enough to cover realistic incident durations, but low enough to prevent notification fatigue.
-   Any custom templates have been tested with a sample signal before being assigned to a level.
-   The escalation chain (who is L1, L2, L3) is documented internally so on-call rotations know who will be paged.

## Configuring escalation levels {#configuring-escalation-levels}

Escalation levels are stored per account, and can optionally be overridden per application. Each level has the following settings:

| Setting | What it controls | Example |
| --- | --- | --- |
| **Name** | Human-friendly label shown in templates via `$LevelName`. | `L2`, `L2-checkout` |
| **Order** | Position in the escalation chain. `1` = L1, `2` = L2, and so on. Higher numbers escalate later. | `2` |
| **Status** | Whether the level is active. Inactive levels are skipped. | `Active` |
| **Escalation wait (minutes)** | How long after the predecessor's first fire this level waits before its own first fire. For L1 this is always `0`. | `5` |
| **Timing base** | How the wait is measured: from the predecessor's *first fire* (default), *last fire*, or *signal start*. | `First fire` |
| **Escalation Mode** | The backend timing mode that determines the point from which each level's escalation duration is calculated. Set via the `escalation_timing_mode` column; the default is `FIRST_FIRE`.  | Default IDs:<br>`483`  FIRST\_FIRE<br>`484`  LAST\_FIRE<br>`485`  SIGNAL\_START |
| **Suppression window (minutes)** | After this level fires, how long before it may fire again. `0` means "fire on every signal" for L1, or "fire once only" for higher levels. | `120` |
| **Max reminders** | Maximum number of times this level may fire for a single signal. `0` = unlimited. | `3` |
| **Email subject template** | Optional custom Velocity template for the email subject. Leave blank to use the global default. | `./vm-templates/<subject template>.vm` |
| **Email body template** | Optional custom Velocity template for the email body. | ./vm-templates/&lt;subject template&gt;.vm |
| **SMS template** | Optional custom Velocity template for the SMS text. | ./vm-templates/&lt;subject template&gt;.vm |
| **Latest-events template** | Optional custom Velocity template for the "latest events" section of the email body. | ./vm-templates/&lt;subject template&gt;.vm |

> **Timing base — which to choose:** Most accounts should keep the default (*first fire*) — it is stable and predictable. Use *last fire* to keep the historical behavior (wait measured from the predecessor's most recent fire). Use *signal start* when L1 fires late or not at all and you still want higher levels to escalate on a fixed schedule from the start of the incident.

> **Caution — `0` does not mean the same thing for every level.** A **Suppression window** of `0` means "fire on every incoming signal" for **L1**, but "fire once only" for **L2 and above**. If you want a higher level to re-fire, give it an explicit non-zero suppression window.

### Assigning users to a level {#assigning-users-to-a-level}

Each user has a **notification type id** (`notificationTypeId`) that maps to exactly one escalation level. To move a user between levels, update their notification preference to point at the desired level's id. For example, to move a user from L1 to L2, set their notification type to the L2 level's id. Notification preferences are managed alongside [Signal Notifications](signal-notifications.md).

Users whose notification type does **not** match any active escalation level are treated as *opted out* and will not receive signal notifications.

### Application-level overrides {#application-level-overrides}

By default, levels are configured once per account and apply to every application. If a specific application (for example, the `checkout` service) needs different recipients or timing, you can define an **application-scoped** escalation list that overrides the account-level one for that application only.

## Reminders, suppression, and caps {#reminders-suppression-and-caps}

-   A **reminder** is a repeat notification the platform sends periodically for an open incident. Reminders are what allow higher levels to "wake up" when their wait time has elapsed.
-   **Suppression** is the cooldown window between two consecutive fires of the same level. Without it, a level would re-fire on every single reminder.
-   **Max reminders** is a hard ceiling on how many times a level can fire for the same incident. It protects recipients from notification fatigue during long-running incidents.

> **Important:** There is no background scheduler. Escalation advances only when a new message (a fresh anomaly or a reminder) arrives for the signal. If your environment does not produce regular reminder messages, suppressed levels will not re-fire on their own — so confirm reminders are flowing before relying on higher levels.

## Email and SMS personalization {#email-and-sms-personalization}

Custom templates can reference dynamic values (Velocity placeholders), including:

-   **Incident context** — signal id, severity, type, status, start/end time, impacted services and applications, related signals.
-   **KPI description** — the human-readable description of the KPI that triggered the signal.
-   **Anomaly history** — the list of recent anomalies, sorted newest-first.
-   **Escalation level** — `$LevelId` and `$LevelName` (new in this release), so one shared template can show, for example, "You are receiving this as part of **L2 — Engineering Managers**" without being duplicated per level. The placeholders are refreshed for every firing level, so each recipient sees the correct level information.
-   **UI links** — clickable links back to the platform for full incident detail.

> **Template error handling:** If a custom template fails to render (for example, a typo or a missing KPI field), the system logs an error, records the failure in metrics, **falls back to the default template** for that specific channel (subject, body, or SMS independently), and still sends the notification. A single broken template never blocks delivery for the whole level.

The template file paths shown in the settings table (for example `./vm-templates/l2-subject.vm`) refer to Velocity template files provided by your implementation or engineering team — you assign which template a level uses rather than typing raw file contents. For the mechanics of authoring and assigning templates, see [Signal Notifications Templates](signal-notifications-templates/index.md). For channel setup, see [Email Notifications](email-notifications.md) and [SMS Notifications](sms-notifications.md).

### Silencing notifications with `notificationFlag` {#silencing-notifications-with-notificationflag}

A per-anomaly flag, `notificationFlag`, lets upstream systems process a signal **without** triggering user notifications — useful for internal or test signals. This flag is set by the upstream/sending system; it is **not** something you configure in the escalation settings. Setting `notificationFlag = 0` means "process this signal internally, but do not notify users." If the flag is missing, the platform treats it as `1` (notify normally). Reminder messages always bypass this flag and notify normally.

## Frequently asked questions {#frequently-asked-questions}

**Q: Can a single incident notify L3 without first notifying L2?**  
No. Escalation is strictly ordered. L3 cannot fire until L2 has fired at least once. This guarantees the escalation path is predictable.

**Q: What happens to an in-flight escalation when an admin changes the level configuration?**  
Changes are picked up on the very next message for that signal — no cache and no restart. Already-fired counters are preserved; only the configuration (timing, suppression, templates) is refreshed.

**Q: Does the system retry failed notifications?**  
Notification delivery is handled by the platform's notification delivery system, which retries failures automatically per its own policy. The escalation service decides only *who* to notify at *which level* and *when* — you do not configure retries as part of escalation.

**Q: What does `notificationFlag = 0` do?**  
It tells the platform to process the signal internally but **not** notify users — used for internal or test signals (see *Silencing notifications with notificationFlag* above). A missing flag is treated as `1` (notify normally), and reminder messages always notify regardless. This flag is set upstream, not in the escalation settings.

**Q: Are reminder emails sent forever?**  
No. Each level has its own `maxReminders` cap. Once a level hits its cap, it stops firing for the rest of the incident; other levels continue independently. The whole chain is also cleared automatically when the signal is CLOSED or UPGRADED.

**Q: I changed a user's level — when does it take effect?**  
On the next message for any signal that user is eligible for. There is no propagation delay.

---

## Related guides &amp; next steps {#related-guides-next-steps}

This article is the **feature overview**. Hands-on setup and rollout live in their own guides:

-   **Deployment** — [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md) (run the database migration, deploy the updated services, verify).
-   **Database configuration** — [Signal Escalation — Database Configuration](signal-escalation-database-configuration.md) (suppression time, maximum reminders, custom templates, and timing mode).
-   **Control Center configuration** — [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md) (escalation durations for L2–L7). 
-   **Receiving notifications (HEAL UI)** — [Configuring Email Notifications for Multi-Level Escalation in HEAL UI](configuring-email-and-escalation-notifications.md) (how a user enables email/SMS and selects their escalation level from My Profile).

*Related notifications topics:* [Email Notifications](email-notifications.md) · [SMS Notifications](sms-notifications.md) · [Set your signal notification preferences](mltg-set-notification-preferences.md)
