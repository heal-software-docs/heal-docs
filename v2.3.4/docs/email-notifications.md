---
title: "Email Notifications"
description: "How signal and forensic emails are delivered and what governs their scope."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.430Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5bf6089e-7be0-4c0a-ba3c-52a416460b5b"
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

## Validate before production {#validate-before-production}

Use administrator-approved test recipients and confirm that the intended event, scope, template, sender, and recipients produce the expected result. Do not publish SMTP credentials or production recipient lists in reader documentation. Delivery guarantees and retry behavior depend on the deployed environment.

<div class="admonition info"><p class="admonition-title">Troubleshooting</p><p>If expected mail is not received, use <a href="../alerts-and-anomaly-issues-email/">Alerts and Anomaly Issues — Email</a>.</p></div>
