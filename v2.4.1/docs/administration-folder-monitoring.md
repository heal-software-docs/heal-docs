---
title: "Folder Monitoring"
description: "Track file update activity in directories and alert when writing stops."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.656Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ce35c11c-9864-4bdd-a079-ce67a24fc9e4"
---

## Folder Monitoring Configuration {#folder-monitoring-configuration}

Folder Monitoring tracks **file update activity** within directories. It detects whether files in a directory are being updated (e.g., log files being written to) and alerts if activity stops — which could indicate a hung process or full disk.

---

## Step-by-Step: Configure Folder Monitoring {#step-by-step-configure-folder-monitoring}

1.  Open the **classic Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
2.  Ensure your **account** is selected in the top-right dropdown
3.  Click **Setup** in the top menu bar
4.  Click the **Monitoring** tab
5.  Click the **Services** card

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-01.png" alt="Setup Services screen listing all monitored services by name — click your service name in the Name column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

7.  Click your **service name** (e.g., `PetclinicService`)
8.  On the left sidebar, under **Configuration**, click **Instances**
9.  Select the **checkbox** next to your instance

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-02.png" alt="Manage Service screen with Instances selected under Configuration in the left sidebar and instance checkboxes ticked in the list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

11.  Click **Bulk Actions** → **Edit Host** → **Group Values**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p228-01.png" alt="Bulk Actions dropdown open on the Instances screen, showing Group Values under the Edit Host section" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

13.  On the left sidebar, click **File-Folder Exists**
14.  For each folder to monitor:
     -   Click the **+** (plus) button to add a new row
     -   **Attributes**: Enter the full folder path
     -   **Display Name**: Enter a friendly label
     -   **Data Collection**: Toggle to **ON**
15.  Click **Save**

---

## Example Folders to Monitor {#example-folders-to-monitor}

| Folder Path | Why Monitor It |
| --- | --- |
| `/var/log` | Detect if system logging stops (disk full or hung process) |
| `/opt/Components/Tomcat/apache-tomcat-8.5.27/logs` | Detect if the application stops writing logs |
| `/data/incoming` | Monitor for incoming file processing activity |

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing in HEAL UI</strong></p><p>After configuring, wait for the deployment's policy-refresh interval, or use the approved agent restart procedure when immediate application is required. Folder monitoring data appears under Behaviour - VM/Host in the instance view. See the <a href="../viewing-service-details-what-you-can-do-here/">User Guide — Service Details Overview</a> for navigating to instance metrics.</p></div>

---

## Troubleshooting {#troubleshooting}

| Problem | Cause | Fix |
| --- | --- | --- |
| Folder not appearing | Agent hasn't polled yet | Wait for the configured policy-refresh interval |
| No data showing | Wrong time range | Use **Last 1 hour** or wider |
| Permission errors in agent log | `heal` user can't read the folder | Grant the dedicated agent identity only the required read and traverse access through an approved group or narrowly scoped ACL; do not grant world access |
| Folder path not found | Typo in path | Verify on target server: `ls -la /path/to/folder` |

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Full reference:</strong> For the full reference on editing Group Values per instance, see <a href="../editing-kpi-metric-details/">KPI Details For Instances</a> in the Administration Guide.</p></div>
