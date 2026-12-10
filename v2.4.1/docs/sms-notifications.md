---
title: "SMS Notifications"
description: "How HEAL delivers signal messages by SMS through a configured gateway."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.097Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3fb853ae-05d4-4bdf-a732-a7c930994872"
---

**SMS notifications** deliver eligible HEAL signal messages to configured user mobile numbers through an administrator-configured SMS gateway. Delivery depends on gateway configuration, application assignment, user preferences, signal settings, and the installed HEAL release.

## Documented notification scope {#documented-notification-scope}

The published SMS templates include Problem and Early Warning open, update, upgrade, and close scenarios, along with Info, Batch, and ConfigWatch-related examples. SMS is not limited universally to critical alerts; the actual eligible events and recipients are determined by configuration.

## What controls delivery {#what-controls-delivery}

| Control | Where to continue |
| --- | --- |
| Gateway endpoint, port, country code, supported protocol and request settings, and runtime mobile/message placeholders | [Account Settings](account-settings.md) |
| SMS enablement and account, application, signal, severity, timing, and granularity preferences | [Signal Notifications](signal-notifications.md) |
| Message variables, event conditions, and examples | [Signal Notifications Templates](signal-notifications-templates/index.md) |

## Configure and verify SMS delivery {#configure-and-verify-sms-delivery}

1.  **Administrator:** open Classic Control Center **Admin &gt; Account &gt; Accounts &gt; Manage Account Settings** for the intended account. Follow the SMS gateway section of [Account Settings](account-settings.md) using the provider-approved endpoint, port, protocol, request method/path and parameters. Configure the mobile-number and message substitutions required by that provider. Save and reopen the same account to check the non-secret settings.
2.  **Recipient:** confirm the registered mobile number, country code and application access, then enable SMS and select the intended signal preferences in the documented Classic HEAL UI profile. For an L1–L7 deployment, [set your notification channels and escalation preferences](configuring-email-and-escalation-notifications.md).
3.  **Administrator and recipient:** use an approved test number and the controlled delivery check in [Multi-Level Signal Escalation](multi-level-signal-escalation.md). Confirm the received text corresponds to the intended signal and level; a successful settings save or gateway request alone does not establish receipt on the phone.
4.  For missing messages, separate eligibility/timing checks from gateway reachability, request substitutions and provider delivery checks. Collect the signal ID and time and follow the linked SMS troubleshooting procedure.

Topology Connections describe monitored service relationships; they do not configure an SMS gateway.

## Validate before production {#validate-before-production}

Use an approved test number and confirm gateway reachability, the intended event and scope, runtime substitutions, and the resulting message. Do not infer support for SMPP, delivery receipts, two-way replies, or a particular SMS vendor unless the deployment documentation states it.

<div class="admonition info"><p class="admonition-title">Troubleshooting</p><p>Use <a href="../sms/">Alerts and Anomaly Issues — SMS</a> for the documented delivery flow and failure checks.</p></div>
