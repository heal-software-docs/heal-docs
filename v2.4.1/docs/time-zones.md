---
title: "Time Zones"
description: "Pick the time zone HEAL uses to display metrics, signals, and summaries."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.361Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c22c4803-be53-4c59-b553-4a1be4d13d6a"
---

**Classic HEAL UI**

A HEAL application can include services running in different time zones. You can pick which time zone HEAL uses to show metrics, signals, and summaries.

## Set your preferred time zone {#set-your-preferred-time-zone}

**1\. Click the profile icon** in the top-right corner and select **My Profile**.

![My Profile menu](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b820f12a71_e704bf57f1cc.png)

**2\. Open the Time Zone section.** The **My Preferred Time Zone** dropdown lists every time zone. The first entry is the account default and applies to every new user.

![Time Zone settings](https://docs.healsoftware.ai/v2.4.1/assets/media/id_1611fcd80c_bd9956ad6af5.png)

**3\. Pick your preferred time zone.** It applies to every screen with time-series data.

-   Service Details
-   Signal Report (Problem and Early Warning reports)
-   CXO Dashboard
-   Application Summary
-   Signals List

## Auto-switch time zone {#auto-switch-time-zone}

Turn on **Auto switch time zone** in the Time Zone pane. It is off by default.

When it is on, the screen switches to the service’s custom time zone in these cases:

-   Loading Service Details for a service with a custom time zone.
-   Opening a Warning whose root cause service has a custom time zone.
-   Opening a Problem whose entry-point service has a custom time zone.

## Switch time zone manually {#switch-time-zone-manually}

You can change the time zone on the fly. The screen reloads with the new time zone, and the change holds for the current session. Your preferred time zone returns the next time you log in.

![Time zone switcher](https://docs.healsoftware.ai/v2.4.1/assets/media/id_f26ffca5cf_a424fdf3fe68.png)

If a service has its own time zone in the database, switch to it from **Quick Switch to** or pick any zone from **All Time Zones**. Both options last for the current session.

![Quick Switch and All Time Zones](https://docs.healsoftware.ai/v2.4.1/assets/media/id_7b163aab41_9c9958756bdc.png)

The active time zone shows in the top-right corner of any Signal report screen.

![Time zone in Signal report](https://docs.healsoftware.ai/v2.4.1/assets/media/id_4a0703603e_1f31650e572c.png)

If a Signal spans multiple services and three of them have custom time zones, all three appear in **Quick Switch to**. Pick any one.

![Quick Switch with multiple service time zones](https://docs.healsoftware.ai/v2.4.1/assets/media/id_48f5aa8043_b937ea7f68c1.png)

## Auto-switch time zone in notifications {#auto-switch-time-zone-in-notifications}

![Auto switch time zone in notifications](https://docs.healsoftware.ai/v2.4.1/assets/media/id_082b51e87d_64f75f0f7a81.png)

Turn on **Auto switch time zone in notifications** in the Time Zone pane. It is off by default.

When it is on:

-   Problem notifications use the time zone of the entry-point service.
-   Warning notifications use the time zone of the first service that began behaving abnormally.

Next

-   [Setting Date and Time](setting-date-and-time.md) — change the time range used by every screen.
-   [Navigating to the HEAL UI](navigating-to-the-heal-ui.md) — main dashboard tour.
