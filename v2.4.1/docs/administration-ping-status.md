---
title: "Ping Status"
description: "Configure ping checks from an agent host to target IPs to detect network outages."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.151Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "19617ac9-d1a3-46c9-9f60-355aa359c06f"
---

## Ping Status Configuration {#ping-status-configuration}

Ping Status monitors **network connectivity** from the agent host to specific target IP addresses. It runs a ping check at regular intervals and reports whether the target is reachable, helping you detect network outages between servers.

---

## Step-by-Step: Configure Ping Status {#step-by-step-configure-ping-status}

1.  Open the **classic Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
2.  Ensure your **account** is selected in the top-right dropdown
3.  Click **Setup** in the top menu bar
4.  Click the **Monitoring** tab
5.  Click the **Services** card

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-01.png" alt="Setup Services screen listing all configured services in the Name column, with a search box and Bulk Actions dropdown at the top — click your service name in this list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

7.  Click your **service name** (e.g., `PetclinicService`)
8.  On the left sidebar, under **Configuration**, click **Instances**
9.  Select the **checkbox** next to your instance

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-02.png" alt="Manage Service screen with Instances selected under Configuration in the left sidebar and checkboxes ticked next to two instances in the list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

11.  Click **Bulk Actions** → **Edit Host** → **Group Values**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p228-01.png" alt="Bulk Actions dropdown expanded on the Instances screen, showing Metric Details and Group Values under Edit Component and Edit Host — choose Group Values under Edit Host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

13.  On the left sidebar, click **Ping Status**
14.  For each target IP to monitor:
     -   Click the **+** (plus) button to add a new row
     -   **Attributes**: Enter the target IP address
     -   **Display Name**: Enter a friendly label (e.g., `Database Server`)
     -   **Data Collection**: Toggle to **ON**
15.  Click **Save**

---

## Example Targets to Monitor {#example-targets-to-monitor}

| Target IP | Display Name | Why Monitor It |
| --- | --- | --- |
| `192.0.2.69` | HEAL Primary | Connectivity to HEAL server |
| `192.0.2.70` | Database Server | App-to-DB network path |
| `192.0.2.95` | HAProxy / LB | Load balancer reachability |
| `192.0.2.96` | Gateway | Default gateway connectivity |

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing in HEAL UI</strong></p><p>After configuring, wait for the deployment's policy-refresh interval, or use the approved agent restart procedure when immediate application is required. Ping Status data appears under Behaviour - VM/Host in the instance view. See the <a href="../viewing-service-details-what-you-can-do-here/">User Guide — Service Details Overview</a> for navigating to instance metrics.</p></div>

---

## Verifying Data in the HEAL UI {#verifying-data-in-the-heal-ui}

1.  Open the configured service and select the relevant instance.
2.  Open **Behaviour - VM/Host** and select **ConfigWatch**.
3.  Confirm the expected Ping Status target appears within a time range that includes the latest collection cycle.

An unreachable result establishes only that ICMP did not succeed from the agent host. Confirm routing, target availability, and approved ICMP/firewall policy before assigning a cause.

---

## Troubleshooting {#troubleshooting}

| Problem | Cause | Fix |
| --- | --- | --- |
| Ping Status not appearing | Agent hasn't polled for config | Wait for the configured policy-refresh interval |
| Target shows unreachable | Network issue or firewall blocking ICMP | Verify manually: `ping <TARGET_IP>` from the agent host |
| All targets unreachable | ICMP blocked on agent host | Confirm ICMP policy and reachability with the network owner. Inspect approved host-firewall diagnostics without changing policy. |
| Data not showing in UI | Wrong time range | Use **Last 1 hour** |

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Full reference:</strong> For the full reference on editing Group Values per instance, see <a href="../editing-kpi-metric-details/">KPI Details For Instances</a> in the Administration Guide.</p></div>
