---
title: "Configuring Forensic Action Instance Wise"
description: "Enable forensic actions per instance so HEAL triggers them only for chosen KPI categories."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.589Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "c7bd8d06-4fdb-4d62-84a8-9b567428035f"
---

**Classic Control Center**

### Introduction {#introduction}

You can configure forensic actions for host and component instances using Control Center. HEAL triggers forensics only for those KPI categories which you mark as Yes.

### Navigation {#navigation}

**1.** Click on the **Setup** tab and select **Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p312-01.png" alt="Setup Monitoring screen with Manage section showing 10 Applications and 39 Services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Services**.

Application displays **Setup Services** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p313-01-r1.png" alt="Setup Services screen listing services" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Select a service. Application displays Manage Service - &lt;service name&gt; screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p313-02-r1.png" alt="Manage Service - service name screen showing component instances configuration" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Actions** for an instance.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p314-01-r1.png" alt="Manage Service screen with Actions menu options for an instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Forensics** in **Edit Component** or **Edit Host** section.

Application displays following screen. This screen displays KPI category, name of the forensic, forensic script name which HEAL executes, time interval in minutes between two email notifications which the user receives for the same KPI category, and whether HEAL should trigger forensics. You can edit forensics for same KPI category for multiple component instances and also you can edit the forensic details for various KPI categories for multiple component instances at a time.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p314-02-r1.png" alt="Edit Forensics screen showing Category, Forensic Name, Script Name, Suppression Interval and Trigger Forensic columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p315-01-r1.png" alt="Edit Component Forensics screen for a component instance listing two Network Utilization forensics (Total 2) with the Actions menu open showing Edit option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p315-02-r1.png" alt="Edit Host Forensics - SAMPLE_HOST_01_Inst_1-DC screen listing nine forensic categories (Total 9) with Trigger Forensic values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p316-01.png" alt="Edit Forensic Details For Category - CPU dialog with Suppression Interval and Trigger Forensic set to No" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p316-02.png" alt="Edit Forensic Details For Category - Disk IO dialog with Suppression Interval and Trigger Forensic set to Yes" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p317-01.png" alt="Edit Forensic Details For Category - Disk IO dialog with Trigger Forensic set to Yes and Reset to default disabled" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p317-02-r1.png" alt="Edit Host Forensics screen showing Forensic category updated successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

For a KPI category for a host instance, set the value for Trigger Forensic attribute as Yes. For the same KPI category and other host instance, set the value for Trigger Forensic attribute as No. Select these two host instances and select Forensics in Edit Host details. You can view \* in Suppression Interval column.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p318-01-r1.png" alt="Edit Component Forensics with both Network Utilization forensics selected, Trigger Forensic values Yes and No, and the * note about selected instances having different values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p318-02-r1.png" alt="Edit Component Forensics screen with Bulk Actions dropdown open showing Edit option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p319-01.png" alt="Edit Forensic Details For Category - Network Utilization, Network Utilization dialog with Suppression Interval in minutes, Reset to default option and Trigger Forensic toggle marked with *" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p319-02.png" alt="Edit Component Forensics screen for two component instances showing Category, Forensic Name, Script Name, Suppression Interval and Trigger Forensic columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p320-01.png" alt="Edit Host Forensics - SAMPLE_HOST_01_Inst_1-DC with Edit Forensic Details For Category - CPU, Process dialog and forensics list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can apply filters and view the forensics as per your criteria.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p320-02-r1.png" alt="Edit Host Forensics - SAMPLE_HOST_01_Inst_1-DC screen with Filters panel showing Category, Forensic Name and Trigger Forensic filter options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p321-01-r1.png" alt="Edit Host Forensics - SAMPLE_HOST_01_Inst_1-DC with Filters panel and Select Category dropdown open showing CPU, Memory, Disk IO, Process, Network Utilization" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p321-02-r1.png" alt="Edit Host Forensics - SAMPLE_HOST_01_Inst_1-DC with Filters panel and Forensic Name dropdown open showing CPU, Memory, Disk IO, Process, Log-Forensics, Network, Network Utilization, Log-Forensics1, Log-Forensics2" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
