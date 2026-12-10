---
title: "Setting an Ad hoc Maintenance Window"
description: "Put service instances under immediate one-time maintenance."
reading_time: 3
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T09:42:27.702Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "5002ac3b-1780-4b8e-ab57-0afffce13c06"
---

### Setting an Ad hoc Maintenance Window {#setting-an-ad-hoc-maintenance-window}

Ad hoc maintenance is designed to put instances in a service under maintenance. It could help in situations where service instances need to be put in immediate maintenance due to an emergency. Follow below steps to schedule one-time maintenance window (s) –

1.  Refer Navigation.
2.  Click Set Adhoc Maintenance. If no maintenance window has been set or all windows set prior have been completed, then an appropriate message is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p008-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Otherwise, Maintenance Windows section displays following pods –

-   **Ongoing** – This displays the time period for the current active maintenance activity for the service.

1.  Click Schedule. Following screen is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p009-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  You can add one or more host or component instances. Select the required instances. If there is an ongoing maintenance for an instance, that instance does not appear in the drop box.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p009-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p010-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Select duration for the maintenance. It can be from minimum 15 mins to maximum 24 hours as displayed in following screen. Ad hoc maintenance window always starts with the current time stamp.
2.  Click Add. You can see the added window in the Ongoing Maintenance Windows section. You can add multiple windows.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p010-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  There can be maintenance windows scheduled for a service. If you try to add an Ad hoc window for a host or a component instance which overlaps with an ongoing scheduled window for the service, warning message is shown as displayed in following screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p011-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  You can delete a maintenance window set for one or more instances. Click ‘x’ mark on maintenance window in Scheduled Windows section to delete the respective window. In this case, the instance(s) re- appear in the instance selection drop box.

### Setting Past Maintenance {#setting-past-maintenance}

It may happen that you miss putting a service under maintenance. In this case, you can mark a past period under maintenance. HEAL drops baselines for this period. You cannot delete Past Maintenance windows. Recurrence pattern is disabled for a post facto mark.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p012-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

In Scheduled Maintenance window, select Set Past Maintenance box.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p012-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p013-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Select past Start and End date for the Past Maintenance window. You can choose maximum up to current date and time from End Time box. Click Add. Following screen is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p013-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

### Viewing Maintenance Details {#viewing-maintenance-details}

When a service is currently under maintenance, an indicator is displayed ( ) in Setup Services screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p014-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click on a service in maintenance. Manage Service - &lt;Service Name&gt; screen is displayed. You can see a message in the top of the screen stating that the service is under maintenance. It shows the duration for which the service is under maintenance.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p014-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

If there is an upcoming maintenance scheduled for the service, then the date and time for the next maintenance is displayed on top of the screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p015-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

### Editing Maintenance Windows {#editing-maintenance-windows}

Once you schedule the maintenance window, you can edit the time interval of these windows. You can not update the time interval of the past maintenance windows.

#### Editing Non-Recurring Maintenance Window {#editing-non-recurring-maintenance-window}

If the maintenance window is on going, then you can not change the start time but you can change the end time of the window. If the maintenance window is yet to start, then you can change both the start and end time of the window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p016-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p016-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p017-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

#### Editing Recurring Maintenance Window {#editing-recurring-maintenance-window}

If the maintenance window is on going, then you can not change the start time but you can change the end time of the window. If the maintenance window is yet to start, then you can change both the start and end time of the window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p017-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p018-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p018-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

#### Editing Adhoc Maintenance Window {#editing-adhoc-maintenance-window}

You can change the end time of the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p019-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p019-02.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/maint-p020-01.png" alt="" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>
