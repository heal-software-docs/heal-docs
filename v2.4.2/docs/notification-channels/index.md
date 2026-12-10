---
title: "Notification Channels"
description: "Set up Email and SMS notifications and review WhatsApp availability limits."
heal_count: 4
---

**Notification Channels** covers reader-facing guidance for HEAL Email and SMS notifications and a qualified availability note for WhatsApp. Delivery depends on the installed release, administrative service configuration, eligible signals, user access and preferences, and the selected message templates.

| Channel | Documented scope | Guidance |
| --- | --- | --- |
| **Email** | SMTP-based delivery for configured signal and forensic notification scenarios. | [Email Notifications](../email-notifications.md) |
| **SMS** | Delivery through an administrator-configured SMS gateway for eligible signal scenarios. | [SMS Notifications](../sms-notifications.md) |
| **WhatsApp** | Optional only when the required integration is enabled and licensed; no setup procedure is currently published. | [WhatsApp Notification Availability](../whatsapp-notifications.md) |

## Where configuration belongs {#where-configuration-belongs}

| Task | Canonical guidance |
| --- | --- |
| Configure the mail server or SMS gateway | [Administration &gt; Account Settings](../account-settings.md) |
| Select channels, recipients, applications, signal types, severities, and timing | [Administration &gt; Signal Notifications](../signal-notifications.md) |
| Review message variables, conditions, and examples | [Signal Notifications Templates](../signal-notifications-templates/index.md) |
| Investigate delivery problems | [Email troubleshooting](../alerts-and-anomaly-issues-email.md) or [SMS troubleshooting](../sms/index.md) |

Notification channels deliver messages to recipients. They are separate from [UTP](../unified-ticketing-plugin/index.md), which hands eligible signal context to supported external ticket or incident workflows.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>4 articles</span></div><div class="heal-category-links"><a href="../email-notifications/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Email Notifications</span></a><a href="../sms-notifications/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>SMS Notifications</span></a><a href="../sms-notifications-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>SMS Notifications: Prerequisites</span></a><a href="../whatsapp-notifications/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>WhatsApp Notification Availability</span></a></div></section></nav>
