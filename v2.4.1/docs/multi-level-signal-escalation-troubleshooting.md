---
title: "Multi-Level Signal Escalation — Troubleshooting"
description: "Diagnose why an expected signal escalation did not fire."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.167Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "bb4b6658-5ce1-48f0-a869-55b63f49422d"
---

> **Scope:** Diagnosing why an expected multi-level signal escalation did not fire, and what to collect before contacting support. For how escalation works, see [Multi-Level Signal Escalation](multi-level-signal-escalation.md).

## Find where the notification stopped {#find-where-the-notification-stopped}

| What you observe | Check and next action |
| --- | --- |
| L1–L7 fields are missing | Record the visible interface and labels. Ask the platform operator to check installed service versions and the migration in [the deployment procedure](deploying-multi-level-signal-escalation.md), then confirm which upgrade and procedure applies. |
| The application or intended recipient is unavailable | Have the administrator verify account/application assignment and the recipient's contact details. Reopen the user's saved profile preferences for that scope. |
| No first notification at L1 | Confirm an eligible signal/message exists, an active L1 has at least one eligible user, and channel, signal type/severity, granularity and level preferences match. Ask the platform team to trace upstream notification filtering for that signal. |
| L1 notifies but a later level does not | Check the predecessor's actual first/last firing time, installed timing mode, active levels, eligible recipients, suppression and reminder cap. Confirm a fresh message or reminder arrived after eligibility; waiting for the clock alone is insufficient. |
| Only one application behaves differently | Ask the platform operator to compare its application-level escalation override with the account settings. Verify the exact account/application identifiers used for the check. |
| The expected notification was dispatched but not received | Give the signal ID and timestamp to the channel owner. Follow [email](email-notifications.md) or [SMS delivery checks](sms-notifications.md) for endpoint, authentication, recipient and provider handling; delivery is separate from escalation eligibility. |

Make checks against saved settings and observed messages. Do not repeatedly change production thresholds or resend to production recipients to diagnose a configuration mismatch.

## An expected escalation did not fire {#an-expected-escalation-did-not-fire}

If a level did not notify when you expected, check these common causes.

### A predecessor level never fired {#a-predecessor-level-never-fired}

Escalation is strictly ordered — a level cannot fire until its predecessor has fired at least once. For example, L3 cannot fire until L2 has fired, and if L1 never fires, every higher level is blocked. Confirm that each level earlier in the chain actually fired for the signal.

### No eligible user at the level {#no-eligible-user-at-the-level}

If every user at a level has opted out, or has severity/type filters that exclude the signal, the level is skipped. A user is *opted out* when their `notificationTypeId` does not match any active escalation level. Ensure at least one eligible user exists at the level (this is also why a configured L1 with no eligible user blocks the whole chain).

### The wait is measured from the timing base, not the signal start {#the-wait-is-measured-from-the-timing-base-not-the-signal-start}

A level's wait is measured from its configured *timing base* — the predecessor's **first fire** (default), the predecessor's **last fire**, or the **signal start** — not necessarily from when the signal was created. If a level fired later or earlier than expected even though the wait time seemed to elapse, verify the timing base.

### Record the outcome of each check {#record-the-outcome-of-each-check}

Keep the installed build and visible UI labels, saved account/application scope, recipient channel/level, timing mode, wait/suppression/cap, relevant incoming-message times and any channel error. Note whether the failure occurred before escalation, during dispatch or after the provider accepted the message. Share only the necessary identifiers through the approved support channel; omit credentials and tokens.

## Information to gather before contacting support {#information-to-gather-before-contacting-support}

If an expected escalation did not happen, gather the following before contacting support:

1.  The **signal id** of the affected incident.
2.  The approximate **time** the escalation was expected.
3.  The **account** and (if relevant) the **application** identifier.
4.  The user id(s) of the recipient(s) who expected to be notified.
5.  Whether the message in question was a **fresh signal** or a **reminder**.

With the signal id, the engineering team can trace the full escalation lifecycle in the logs and identify whether the level was skipped due to timing, suppression, cap, filtering, or a configuration issue.

---

*Related:* [Multi-Level Signal Escalation](multi-level-signal-escalation.md) · [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md)
