---
title: "Introduction"
description: "Why maintenance windows exist and how to set one-time or recurring windows for a service."
reading_time: 4
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.683Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d4716adc-af31-48a0-a4c7-e1cdffb5f156"
---

### Introduction {#introduction}

Applications have routine maintenance periods. The activities which are part of the maintenance cycle include code upgrades, software or hardware upgrades, patches, recycling of servers etc. There may be unplanned maintenance activities due to the issues in the environment. During this maintenance period, it is necessary to make the application unavailable to end users. You can create scheduled or ad hoc maintenance windows.

### Navigation {#navigation}

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p001-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Click on Setup tab.
2.  Select Monitoring.
3.  Click Services. Application displays Setup Services screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p002-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Click Actions for a service for which you need to set maintenance window or edit the existing maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p002-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

### Setting a Scheduled Maintenance Window {#setting-a-scheduled-maintenance-window}

Follow below steps to schedule one-time maintenance window (s) –

1.  Refer Navigation.
2.  Click Set Maintenance. If no maintenance window has been set or all windows set prior have been completed, then an appropriate message is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p003-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Otherwise, Maintenance Windows section displays following pods –

-   **Ongoing** – This displays the time period for the current active maintenance activity for the service.
-   **Non Recurring** – This displays the date and time of one time maintenance activities for the service.
-   **Recurring** – This displays the recurring maintenance window details. It displays the daily, weekly, and monthly maintenance windows set for the service. Time zone of the service is displayed in the top right corner of Set Scheduled Maintenance - &lt;service name&gt; screen.

1.  Click Schedule. Following screen is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p004-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  You can select the time zone to set the maintenance window. Maintenance window is set in the time zone set in My Profile section. Select the date and time from Start Time box you need to start the maintenance activities for the service.
2.  Select the date and time from End Time box you need to stop the maintenance activities for the service. Time interval for maintenance window is displayed in Duration box.
3.  Click Add to set the maintenance window. Service is scheduled for maintenance.
4.  Click Cancel to discard the changes.
5.  Follow the steps from #5 to #7 to set multiple maintenance windows for the same service.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p005-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

You can’t set a past date and time for scheduled maintenance. Scheduled Windows section displays date, time and duration for all the maintenance windows set for the service. If you try to add a window which is overlapping with an already existing window, then the application does not allow you to set the window. Application displays an error message - "This window overlaps with an already existing maintenance window. Please change the time and add once again." You can switch off the maintenance for a service if a service is already scheduled for maintenance or in between the maintenance. Click cross mark (X) on a specific maintenance window to remove a service from that window.

### Set Recurring Maintenance Window {#set-recurring-maintenance-window}

1.  Refer Navigation.
2.  Click Set Maintenance. Click Recurrence Pattern box in Set Scheduled Maintenance - &lt;service name&gt; screen to set recurring maintenance window for a service.

#### Creating a Daily Recurrence Window {#creating-a-daily-recurrence-window}

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p006-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Click Daily box.
2.  In Range of Recurrence, select Start and End date for the daily recurring window. This is the time duration in which maintenance windows recur.
3.  Specify the day(s) in Every day(s) box. Maintenance window recurs after every ‘x’ day(s) in the specified time duration. Say, you enter “1”, then the recurrence is every day. Follow above steps for adding more than one daily recurrence windows.

#### Creating a Weekly Recurrence Window {#creating-a-weekly-recurrence-window}

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p006-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Click Weekly box.
2.  In Range of Recurrence, select Start and End date for the weekly recurring window. This is the time duration in which maintenance windows recur.
3.  Specify the day(s) in every week(s) box. Maintenance window recurs after every ‘x’ week(s) in the specified time duration. Say, you enter “1”, then the recurrence is every week.
4.  Select the day(s) of the specified week. Maintenance window recurs on those days. Follow above steps for adding more than one weekly recurrence windows.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p007-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

#### Creating a Monthly Recurrence Window {#creating-a-monthly-recurrence-window}

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p007-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Click Monthly box.
2.  In Range of Recurrence, select Start and End date for the monthly recurring window. This is the time duration in which maintenance windows recur.
3.  As per the start and end time stamp you select, application displays the period of maintenance in Duration box.
4.  Specify the day and month in Day and every month(s) boxes respectively. Maintenance window recurs after every ‘x’ month(s) in the specified time duration on ‘y’ Day. Say, you enter “2” for month and “14” for day, then the recurrence is on 14th day after every 2 months. Enter only positive number in the Day box. Default value of day is 1. Some months have fewer days than the entered. If you enter 29, 30, or 31, then a message is displayed. HEAL applies the maintenance for the last date of the month. Follow above steps for adding more than one monthly recurrence windows.
