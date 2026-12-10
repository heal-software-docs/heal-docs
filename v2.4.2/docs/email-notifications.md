---
title: "Email Notifications"
description: "How signal and forensic emails are delivered and what governs their scope."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.594Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f651efc8-fa3f-4d43-8f47-acb6c998e8ba"
---

**Email notifications** deliver eligible HEAL signal and forensic messages through the SMTP mail service configured for the account. Actual delivery depends on administrative settings, user access and preferences, signal scope, event conditions, and the installed HEAL release.

## Documented notification scope {#documented-notification-scope}

The published notification and template guidance includes Problem and Early Warning events, Info signals, Batch signals, and forensic email scenarios. Templates cover configured open, update, upgrade, close, severity-change, and reminder conditions. An eligible event does not guarantee that every user receives a message.

## What controls delivery {#what-controls-delivery}

| Control | Where to continue |
| --- | --- |
| Mail-server host, port, security, credentials, and sender settings | [Account Settings](account-settings.md) |
| Email enablement, To/Cc recipients, account or application scope, signal type, severity, timing, and granularity | [Signal Notifications](signal-notifications.md) |
| Message variables, event conditions, and examples | [Signal Notifications Templates](signal-notifications-templates/index.md) |
| Each user's own delivery choices — email/SMS enablement and the escalation level per signal type, set from My Profile | [Configuring Email Notifications for Multi-Level Escalation in HEAL UI](configuring-email-and-escalation-notifications.md) |

## Configure and verify email delivery {#configure-and-verify-email-delivery}

1.  **Administrator:** open Classic Control Center **Admin &gt; Account &gt; Accounts &gt; Manage Account Settings** for the intended account. Follow the mail-server section of [Account Settings](account-settings.md) using the approved SMTP endpoint, port, security, credentials and sender. Save, reopen the same account and verify the non-secret settings.
2.  **Recipient:** confirm application access, enable email and select the intended signal preferences in the documented Classic HEAL UI profile. For an L1–L7 deployment, [set your notification channels and escalation preferences](configuring-email-and-escalation-notifications.md). Additional Cc recipients require an Email To address.
3.  **Administrator and recipient:** use the approved signal and recipient check in [Multi-Level Signal Escalation](multi-level-signal-escalation.md). Confirm actual receipt, sender, signal ID, content and intended To/Cc list; a saved SMTP form alone does not confirm delivery.
4.  If no email arrives, first confirm saved scope/preferences and escalation eligibility, then ask the mail administrator to check SMTP reachability, authentication/security and delivery handling. Use the linked troubleshooting procedure with the signal ID and observation time.

Topology Connections describe monitored service relationships; they do not establish an SMTP connection.

## Validate before production {#validate-before-production}

Use administrator-approved test recipients and confirm that the intended event, scope, template, sender, and recipients produce the expected result. Do not publish SMTP credentials or production recipient lists in reader documentation. Delivery guarantees and retry behavior depend on the deployed environment.

<div class="admonition info"><p class="admonition-title">Troubleshooting</p><p>If expected mail is not received, use <a href="../alerts-and-anomaly-issues-email/">Alerts and Anomaly Issues — Email</a>.</p></div>
