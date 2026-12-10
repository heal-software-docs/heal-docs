---
title: "Viewing ConfigWatch Data"
description: "View ConfigWatch results in the UI and interpret current, previous, and status values."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.926Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "fc9bd5ca-15b6-5ce4-9cac-a2706a480e72"
---

## How to View ConfigWatch Data in the UI {#how-to-view-configwatch-data-in-the-ui}

### Step 1: Navigate to the Instance {#step-1-navigate-to-the-instance}

1.  Open the HEAL UI: `https://<HEAL_IP>:9998/heal-ui-service/`
2.  Make sure you are in the correct account (top-right dropdown)
3.  Click the **Applications** tab
4.  Click on your **application** (e.g., `Petclinic`)
5.  On the **Application Summary** page, click on your **service** (e.g., `PetclinicService`)
6.  In the **Health Summary**, look at the colored blocks for each instance

<div class="admonition tip"><p class="admonition-title"><strong>Yellow Indicator</strong></p><p>If there is any configuration change for an instance, the corresponding block in the Health Summary is displayed in <strong>yellow</strong>. This tells you at a glance that Configuration Watch has identified a change. Click on the yellow block to drill into the details.</p></div>

7.  Click on the **instance row** to open the Instance Detail page

### Step 2: Select the Right Tab {#step-2-select-the-right-tab}

The Instance Detail page has three tabs: **Workload**, **Behaviour - VM / Host**, and **Behaviour - Component**.

-   For **host-level** ConfigWatch (system properties, mounts, TLS, host-level FileWatch):
    -   Click the **Behaviour - VM/Host** tab
-   For **component-level** ConfigWatch (application properties, component FileWatch, version):
    -   Click the **Behaviour - Component** tab

### Step 3: Click ConfigWatch {#step-3-click-configwatch}

1.  In the **Metric Categories** sidebar on the left, click **ConfigWatch**
2.  You will see cards (called **pods**) for each KPI group that has data

#### Host-Level Pods (Behaviour - VM / Host) {#host-level-pods-behaviour-vm-host}

| Pod | What It Shows |
| --- | --- |
| **Mount Permissions** | Every mounted filesystem and its permission mode (read-only or read-write). Critical for security auditing — if someone changes a mount from read-only to read-write, HEAL flags it. |
| **Mount Points** | Where each filesystem is mounted (e.g., `proc` at `/proc`, `/dev/sda1` at `/boot`). |
| **Config Security Details** | TLS\_ENABLED\_PORTS and TLS\_DISABLED\_PORTS — shows which ports are running without TLS encryption. Useful for security compliance. |
| **System Properties** | System-level key-value properties extracted from the OS. |
| Custom entries | Any host-level Configuration Properties or File Watcher entries you configured (e.g., Kernel Parameters, Hosts File). |

#### Component-Level Pods (Behaviour - Component) {#component-level-pods-behaviour-component}

| Pod | What It Shows |
| --- | --- |
| **Configuration Properties** | Key-value pairs extracted from monitored property files (e.g., `catalina.sh`). Shows properties with status badges and values. |
| **File Watcher** | One pod per file being watched. Shows file existence, timestamp, and status badge. |
| **Component Properties** | Component version. If you upgrade the component (e.g., Tomcat 8.5.27 → 8.5.99), the new version appears here. |

### Step 4: Read the Data {#step-4-read-the-data}

Each pod displays:

| Column | Meaning |
| --- | --- |
| **Property Name** | The configuration parameter or file name |
| **Current Value** | The latest collected value |
| **Action / Status** | `Added` (green), `Modified` (yellow), or `Deleted` (red) |
| **Previous Value** | The value before the change (empty for `Added`) |
| **Timestamp** | When this value was last collected |

<div class="admonition warning"><p class="admonition-title"><strong>Time Range Matters</strong></p><p>ConfigWatch data is collected at the <strong>configured snapshot interval</strong> (with separate configured intervals for TLS and FileWatch). If you select a short time range like "Last 30 mins", you will likely see "Data Not Available". Use:</p><ul><li><strong>Last 24 hours</strong> for System Properties, Mount Points, Mount Permissions, Configuration Properties</li><li><strong>Last 1 hour</strong> for TLS Details and File Watch</li></ul></div>
