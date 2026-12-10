---
title: "January 2026 Release Notes"
description: "HEAL module releases for January 2026."
reading_time: 1
updated: "Nov 23, 2026"
updated_iso: "2026-11-23T10:28:59.409Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7a2071a1-1e33-46f3-8eab-22477d6250c4"
---

HEAL delivered one module release in January 2026. This page describes the release — what changed, the issues addressed, and the supported HEAL version.

### Inactive User Alert Notification {#inactive-user-alert-notification}

HEAL deactivates user accounts that meet the inactivity criteria defined for the platform. This multi-module release adds alert notifications to that process, so that users are notified before and after their account is deactivated.

| Attribute | Details |
| --- | --- |
| Released | 5 January 2026 |
| Module(s) | `heal-scheduler-service` v1.2.2, `heal-redis-service` v2.1.5, `heal-job-executor` v1.3.4, `heal-controlcenter` v2.2.6 |
| Supported HEAL version | HEAL v2.3.4 (upgrade) |
| Known issues | None reported |

#### What's New {#what-s-new}

-   Inactive user alert notifications: users receive notifications before and after deactivation, in line with the defined inactivity criteria.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).
