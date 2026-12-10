---
title: "ConfigWatch Configuration"
description: "Enable Property Watch and choose which configuration files and values to track."
reading_time: 4
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:17:16.425Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0a5f8d3d-24ae-44e9-bb4d-e592173cb5ba"
---

This guide covers how to configure Configuration Watch through the HEAL Control Center — enabling Property Watch, choosing which files and values to track, and the collection intervals involved.

For how ConfigWatch and FileWatch work and what they detect, see [Configuration Watch Concepts](heal-apm-configwatch-filewatch-configwatch-filewatch.md).

---

## Configuring Property Watch via Control Center {#configuring-property-watch-via-control-center}

Property Watch parses configuration files and tracks key-value pairs inside them. You configure it through **Group Values** in Control Center.

### Step 1: Navigate to Group Values {#step-1-navigate-to-group-values}

1.  Open the **classic Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
2.  Ensure your **account** is selected in the top-right dropdown (e.g., `MyCompany`)
3.  Click **Setup** in the top navigation bar
4.  Click **Monitoring** — you will see a dashboard showing the number of Applications and Services
5.  Click the **Services** card
6.  Click your **service name** (e.g., `PetclinicService`) to open the **Manage Service** page
7.  On the left sidebar, under **Configuration**, click **Instances**
8.  On the instance row, click the **three-dot menu** (⋮) on the far right under the **Actions** column

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p226-02.png" alt="Manage Service page with Instances selected under Configuration in the left sidebar, listing component and host instances with a three-dot Actions menu at the far right of each row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

A dropdown menu appears with two sections:

| Section | Use For |
| --- | --- |
| **Edit Component** → Group Values | Application-level monitoring (Tomcat config files, WAR files, application-specific settings) |
| **Edit Host** → Group Values | Host-level monitoring (system config files, OS-level files, kernel settings) |

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p227-01.png" alt="Actions dropdown opened on an instance row, showing an Edit Host section and an Edit Component section, each listing Attributes, Metric Details, and Group Values options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Step 2: Add Configuration Properties {#step-2-add-configuration-properties}

1.  Click **Group Values** under either **Edit Component** or **Edit Host**
2.  On the left sidebar, click **Configuration Properties**
3.  You will see three columns — **Attributes**, **Display Name**, and **Data Collection** (ON/OFF toggle)
4.  For each property file to monitor:
    -   In **Attributes**, enter the full path to the configuration file
    -   In **Display Name**, enter a friendly label (e.g., `Tomcat Server Config`)
    -   Toggle **Data Collection** to **ON**
    -   Click the **+** (plus) button to add another entry if needed
5.  Click **Save**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p241-02-r1.png" alt="Edit Component Group Values page with Configuration Properties selected in the Metric Group sidebar, listing configuration file paths under Attributes with ON/OFF Data Collection toggles, a plus button to add another entry, and Save and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

#### Component-Level Examples (Edit Component → Group Values) {#component-level-examples-edit-component-group-values}

| Attributes (File Path) | Display Name |
| --- | --- |
| `/opt/Components/Tomcat/apache-tomcat-8.5.27/conf/server.xml` | Tomcat Server Config |
| `/opt/Components/Tomcat/apache-tomcat-8.5.27/conf/context.xml` | Tomcat Context Config |
| `/opt/Components/Tomcat/apache-tomcat-8.5.27/conf/tomcat-users.xml` | Tomcat Users |

#### Host-Level Examples (Edit Host → Group Values) {#host-level-examples-edit-host-group-values}

| Attributes (File Path) | Display Name |
| --- | --- |
| `/etc/sysctl.conf` | Kernel Parameters |

<div class="admonition info"><p class="admonition-title"><strong>What Happens Next</strong></p><p>Every collection cycle (default: <strong>6 hours</strong>), the Component Agent reads each configured file, extracts its key-value properties, and sends them to HEAL. Any change to the file is detected on the next cycle. For how ConfigWatch and FileWatch work and what they detect, see <a href="../heal-apm-configwatch-filewatch-configwatch-filewatch/">Configuration Watch Concepts</a>.</p></div>

---

## Configuring File Watch {#configuring-file-watch}

File Watch configuration is covered in a separate guide. See [FileWatch Configuration](administration-filewatch-configuration.md) for step-by-step instructions.

---

## Configuring Query Watch (Advanced) {#configuring-query-watch-advanced}

Query Watch monitors configuration values stored in a database. This is configured through **KPI configuration** in Control Center (not through Group Values).

Use Query Watch when application configuration is stored in the database rather than in files.

---

## Applying Configuration Changes {#applying-configuration-changes}

After saving Group Values, the Component Agent needs to pick up the new configuration.

**Restart the agent for immediate effect:**

1.  In Control Center, go to **Health** in the top navigation
2.  Click **Monitoring**, then **Agents**
3.  Find the agent for your target server
4.  Click **Agent Actions** → **Restart**
5.  Wait for the agent status to show **Running**

Once the agent restarts, it downloads the updated configuration and begins collecting data on the next cycle.

<div class="admonition warning"><p class="admonition-title"><strong>Collection Frequency</strong></p><p>The default collection frequency for Configuration Watch KPIs is <strong>6 hours</strong>. After the first collection cycle, your new entries will appear in the HEAL UI. TLS Details collects every <strong>24 minutes</strong>. File Watch collects every <strong>60 seconds</strong>.</p></div>

---

## Quick Reference: When to Use What {#quick-reference-when-to-use-what}

| Goal | Type | Where to Configure |
| --- | --- | --- |
| Track key-value pairs inside a config file | Property Watch | Configuration Properties under Edit Component or Edit Host → Group Values |
| Track whether a file changed | File Watch | File Watcher under Edit Component or Edit Host → Group Values ([FileWatch Configuration](administration-filewatch-configuration.md)) |
| Track config values stored in a database | Query Watch | KPI configuration in Control Center |
| Monitor application configs | — | Edit Component → Group Values |
| Monitor OS/system configs | — | Edit Host → Group Values |

---

## Troubleshooting {#troubleshooting}

| Problem | Cause | Fix |
| --- | --- | --- |
| "Data Not Available" for all cards | Wrong time range | Use **Last 12 hours** or **Last 24 hours** |
| TLS shows data but others don't | TLS collects every 24 min; others every 6-12 hours | Wait for the collection cycle |
| ConfigWatch section not visible | Instance not mapped or agent not configured | Verify in [Host &amp; Instance Mapping](mapping-instances-to-system.md) and [Configuring Agents](configuring-agents.md) |
| Values show but no drift detected | No config changes have occurred | This is normal — HEAL only flags changes |
| New config not appearing after save | Agent hasn't picked up new configuration | Restart the agent from Control Center → Health → Monitoring → Agents |

For detailed troubleshooting steps, see [Data Collection Issues — ConfigWatch](reference-data-collection-issues-configwatch-data-flow.md).

Next

-   [FileWatch Configuration](administration-filewatch-configuration.md) — set up file change tracking alongside Property Watch.
-   [Set your signal notification preferences](mltg-set-notification-preferences.md) — route notifications when monitored configurations change.
-   [Configuration Watch Concepts](heal-apm-configwatch-filewatch-configwatch-filewatch.md) — how detection works and where the data appears in HEAL.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Full reference:</strong> For the full reference on editing Group Values (including Config and File Watch) per instance, see <a href="../editing-kpi-metric-details/">KPI Details For Instances</a> in the Administration Guide.</p></div>
