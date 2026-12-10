---
title: "Alert Configuration"
description: "Set Warning and Critical KPI thresholds to generate alerts from the Control Center."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.878Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "af94e9b2-c297-4107-aa8e-49975abc1055"
---

## Alert Configuration {#alert-configuration}

HEAL can generate alerts when KPI values cross defined thresholds. You configure alert rules in the Control Center by setting **Warning** and **Critical** thresholds for any KPI.

---

## Step-by-Step: Configure Alert Thresholds {#step-by-step-configure-alert-thresholds}

1.  Open **Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
    
2.  Ensure your **account** is selected in the top-right dropdown
    
3.  Click **Setup** in the top menu bar
    
4.  Click the **Monitoring** tab
    
5.  Click the **Services** card
    
6.  Click your **service name** (e.g., `PetclinicService`)
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p226-01.png" alt="Setup Services screen listing all configured services; click your service's link in the Name column to open it" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
7.  On the left sidebar, under **Configuration**, click **Instances**
    
8.  Select the **checkbox** next to your instance
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p249-02.png" alt="Manage Service screen with Instances selected under Configuration in the left sidebar and the checkbox ticked next to one instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
9.  Click **Bulk Actions** → **Edit Host** (for host KPIs) or **Edit Component** (for component KPIs)
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p228-01.png" alt="Instances screen with the Bulk Actions dropdown expanded, showing Edit Component and Edit Host sections for the selected instance" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
10.  Click **Threshold Values**
     
11.  You will see a list of KPIs with threshold columns:
     
     | Column | Meaning |
     | --- | --- |
     | **Metric Group** | KPI category (CPU, Memory, Disk, etc.) |
     | **Warning** | Threshold for warning-level alert |
     | **Critical** | Threshold for critical-level alert |
     | **Data Collection** | ON/OFF toggle for the KPI |
     
     <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p251-02.png" alt="Edit Metric Details screen listing the instance's KPIs by metric group, with a KPI's Actions menu open showing the Set Threshold option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
     
12.  Set your thresholds. Example:
     
     | Metric | Warning | Critical |
     | --- | --- | --- |
     | CPU Utilization | `80` | `95` |
     | Memory Utilization | `85` | `95` |
     | Disk Space Used % | `80` | `90` |
     | JVM Heap Used % | `75` | `90` |
     
     <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p259-02.png" alt="Set Threshold dialog for a CPU KPI with Generate Events and Mark as Severe enabled, a greater-than operation selected, and a threshold value of 50 percent entered" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
     
13.  Click **Save**
     

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing Alerts in HEAL UI</strong></p><p>When a threshold is breached, alerts appear in the HEAL UI with color-coded indicators. See User Guide — Signals &amp; Events for how to view and manage alerts, and User Guide — Alert History for historical alert analysis.</p></div>

---

## Troubleshooting {#troubleshooting}

| Problem | Cause | Fix |
| --- | --- | --- |
| No alerts even when threshold is breached | Thresholds not saved or agent not sending data | Verify thresholds in Control Center and check agent logs |
| Alerts for wrong KPIs | Thresholds set on wrong metric group | Review all threshold values in Edit Host/Component → Threshold Values |
| Too many alerts | Thresholds too low | Adjust warning/critical values to appropriate levels |

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Full reference:</strong> For the full reference on availability- and threshold-based event rules (including bulk actions and filters), see <a href="../availability-based-event-rules/">Event Rules Configuration</a> in the Control Center Administration Guide.</p></div>
