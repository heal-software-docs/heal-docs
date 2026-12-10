---
title: "Setting an Ad Hoc Maintenance Window"
description: "Put service instances under immediate one-time maintenance."
reading_time: 4
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.338Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "8593cf99-d8da-43c6-b538-80c77c3aa237"
---

**Classic Control Center**

### Setting an Ad Hoc Maintenance Window {#setting-an-ad-hoc-maintenance-window}

Ad hoc maintenance is designed to put instances in a service under maintenance. It could help in situations where service instances need to be put in immediate maintenance due to an emergency. While an instance is under maintenance, HEAL does not evaluate its KPI readings against the Low, Warning and Critical threshold levels at all — no violation is recorded, no persistence count advances and no anomaly opens, however far a KPI moves. A breach that starts and ends inside the window therefore leaves no record behind to review afterwards. For the full effect on anomalies, see [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md). Follow below steps to schedule one-time maintenance window (s) –

1.  Refer Navigation.
2.  Click Set Adhoc Maintenance. If no maintenance window has been set or all windows set prior have been completed, then an appropriate message is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p008-01.png" alt="Set Adhoc Maintenance dialog showing no maintenance windows and a Schedule button." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Otherwise, Maintenance Windows section displays following pods –

-   **Ongoing** – This displays the time period for the current active maintenance activity for the service.

1.  Click Schedule. Following screen is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p009-01.png" alt="Ad hoc maintenance form with Select Instances, hours and minutes inputs, Add, and an empty Ongoing Maintenance Windows list." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  You can add one or more host or component instances. Select the required instances. If there is an ongoing maintenance for an instance, that instance does not appear in the drop box.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p009-02.png" alt="Select Instances menu expanded with one WebLogic instance checked and a Solaris host instance available below it." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p010-01.png" alt="Ad hoc maintenance example with a WebLogic instance selected, a duration of 5 hours 20 minutes and the Add button." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  Select duration for the maintenance. It can be from minimum 15 mins to maximum 24 hours as displayed in following screen. Ad hoc maintenance window always starts with the current time stamp.
2.  Click Add. You can see the added window in the Ongoing Maintenance Windows section. You can add multiple windows.

Because an ad hoc window starts immediately, any anomaly already open on the selected instances closes as soon as the window begins. The maintenance window is recorded as the closure reason and a close alert is sent, whether or not the underlying condition has been resolved. A close alert at the start of a window is evidence that maintenance began, not that the problem is fixed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p010-02.png" alt="Adhoc Maintenance added successfully message with the selected instance and its start and end times listed under Ongoing Maintenance Windows." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  There can be maintenance windows scheduled for a service. If you try to add an Ad hoc window for a host or a component instance which overlaps with an ongoing scheduled window for the service, warning message is shown as displayed in following screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p011-01.png" alt="Ad hoc maintenance for two Booking instances showing an overlap warning and a tooltip with the existing scheduled maintenance period." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

1.  You can delete a maintenance window set for one or more instances. Click ‘x’ mark on maintenance window in Scheduled Windows section to delete the respective window. In this case, the instance(s) re- appear in the instance selection drop box.

When a maintenance window ends, or is deleted while it is ongoing, counting restarts from zero. A KPI that is still in breach must satisfy its threshold level’s persistence count again, from the first reading after the window, before a new anomaly opens. The anomaly’s start time is that first reading after the window, not the reading where the breach began.

### Setting Past Maintenance {#setting-past-maintenance}

It may happen that you miss putting a service under maintenance. In this case, you can mark a past period under maintenance. HEAL drops baselines for this period. You cannot delete Past Maintenance windows. Recurrence pattern is disabled for a post facto mark.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p012-01.png" alt="Set Scheduled Maintenance form with Set Past Maintenance unchecked, start and end times, and an empty Scheduled Windows list." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

In Scheduled Maintenance window, select Set Past Maintenance box.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p012-02.png" alt="Set Past Maintenance selected, with past start and end times and guidance that the added past period cannot be deleted." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p013-01.png" alt="Past maintenance start-time picker open with date and time fields and Apply and Cancel buttons." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Select past Start and End date for the Past Maintenance window. You can choose maximum up to current date and time from End Time box. Click Add. Following screen is displayed.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p013-02.png" alt="Service Maintenance added successfully message above the past-maintenance form, with existing scheduled windows listed below." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

### Viewing Maintenance Details {#viewing-maintenance-details}

When a service is currently under maintenance, an indicator is displayed ( ) in Setup Services screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p014-01.png" alt="Setup Services table with a UM maintenance badge beside a database service." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click on a service in maintenance. Manage Service - &lt;Service Name&gt; screen is displayed. You can see a message in the top of the screen stating that the service is under maintenance. It shows the duration for which the service is under maintenance.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p014-02.png" alt="Manage Services for Booking showing a UM badge and an Under Maintenance date-range banner above the threshold rules." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

If there is an upcoming maintenance scheduled for the service, then the date and time for the next maintenance is displayed on top of the screen.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p015-01.png" alt="Manage Services for Booking showing a banner with the next scheduled maintenance period above the threshold rules." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

### Editing Maintenance Windows {#editing-maintenance-windows}

Once you schedule the maintenance window, you can edit the time interval of these windows. You can not update the time interval of the past maintenance windows.

#### Editing Non-Recurring Maintenance Window {#editing-non-recurring-maintenance-window}

If the maintenance window is on going, then you can not change the start time but you can change the end time of the window. If the maintenance window is yet to start, then you can change both the start and end time of the window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p016-01.png" alt="Nonrecurring maintenance window with its edit icon showing the Modify tooltip." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p016-02.png" alt="Edit Schedule form for a nonrecurring window, showing its start time, end time, duration and Save button." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p017-01.png" alt="Service Maintenance updated successfully message with the changed window highlighted in the Non Recurring column." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

#### Editing Recurring Maintenance Window {#editing-recurring-maintenance-window}

If the maintenance window is on going, then you can not change the start time but you can change the end time of the window. If the maintenance window is yet to start, then you can change both the start and end time of the window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p017-02.png" alt="Recurring maintenance window with its edit icon showing the Modify tooltip." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p018-01.png" alt="Edit Schedule form for a weekly recurring window, with weekday checkboxes, recurrence dates and a Save button." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p018-02.png" alt="Service Maintenance updated successfully message with the changed schedule highlighted in the Recurring column." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

#### Editing Adhoc Maintenance Window {#editing-adhoc-maintenance-window}

You can change the end time of the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p019-01.png" alt="Ongoing ad hoc maintenance window showing an instance, its start and end times, and the edit icon with a Modify tooltip." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

Click Modify icon to edit the maintenance window.

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p019-02.png" alt="Edit Schedule for ad hoc maintenance with a selected instance, hours and minutes, and guidance that the duration applies to all existing instances under maintenance." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>

<figure style="text-align:center;margin:18px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/maint-p020-01.png" alt="Adhoc Maintenance updated successfully message with the ongoing instance window and its revised end time highlighted." style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:6px"></figure>
