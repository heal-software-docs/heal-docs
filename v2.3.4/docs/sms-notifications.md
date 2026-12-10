---
title: "SMS Notifications"
description: "How HEAL delivers signal messages by SMS through a configured gateway."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.970Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a0f5fce0-3a94-403b-9111-d74fe978b73c"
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

## Validate before production {#validate-before-production}

Use an approved test number and confirm gateway reachability, the intended event and scope, runtime substitutions, and the resulting message. Do not infer support for SMPP, delivery receipts, two-way replies, or a particular SMS vendor unless the deployment documentation states it.

<div class="admonition info"><p class="admonition-title">Troubleshooting</p><p>Use <a href="../sms/">Alerts and Anomaly Issues — SMS</a> for the documented delivery flow and failure checks.</p></div>
