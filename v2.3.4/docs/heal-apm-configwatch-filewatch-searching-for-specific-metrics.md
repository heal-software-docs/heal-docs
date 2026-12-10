---
title: "Searching for Specific Metrics"
description: "Search, expand, export, and compare ConfigWatch and FileWatch results in the HEAL UI."
reading_time: 4
updated: "Jul 15, 2026"
updated_iso: "2026-07-15T02:43:31.138Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a6ccbe7f-a4bc-4379-bece-61f06774b0a7"
---

When you have many ConfigWatch pods and need to find a specific one:

1.  Click on the **Search for metrics** box at the top of the pods area
2.  Type the name of the metric you are looking for (e.g., `Mount` or `server.xml`)
3.  Select the metric from the search results

Only the selected metric pods are displayed. Non-matching pods are hidden. Select or deselect metrics to filter what is shown.

---

## Expanding a Pod for Full History {#expanding-a-pod-for-full-history}

1.  Click the **expand icon** (two diagonal arrows) in the top-right corner of any pod
2.  The expanded view shows the **full history of changes**, not just the current state
3.  For a monitored property file, you can view all changes made to individual properties over time
4.  The header of the expanded view displays a summary — how many properties were added, modified, or deleted
5.  Click the expand icon again or press **Escape** to collapse back to the normal view

---

## Downloading Configuration Data as CSV {#downloading-configuration-data-as-csv}

1.  Click the **download icon** (downward arrow) in the top-right corner of any pod
2.  HEAL exports all configuration changes for that pod in **CSV format**

The CSV includes:

-   Property name
-   Timestamp
-   Action (Added, Modified, or Deleted)
-   Value

This is useful for:

-   Sharing config drift reports with your team
-   Feeding data into external audit or compliance tools
-   Keeping an offline record of changes

---

## Comparing Configurations {#comparing-configurations}

One of the most powerful features of Configuration Watch is the ability to compare configurations in two ways.

### Across Instances {#across-instances}

Compare one instance with up to **three other instances**. This answers: *Is my production server configured the same as my staging server?*

1.  Open the ConfigWatch view for any instance
2.  Click the **Compare** button in the top-right corner
3.  Click the **Operation** dropdown and select **Across Instances**
4.  Your current instance is the **base instance** (highlighted in blue)
5.  Select the **Application** from the Application dropdown
6.  Select up to **3 instances** to compare with from the Instances dropdown
7.  Select the **date** on which you want to compare
8.  Select the **timezone** — data will be displayed in that timezone
9.  Click **Apply**

### Across Timeline {#across-timeline}

Compare the same instance at different points in time. This answers: *What changed on this server between last Monday and today?*

1.  Open the ConfigWatch view for any instance
2.  Click the **Compare** button
3.  Click the **Operation** dropdown and select **Across Timeline**
4.  The **base date** (from the global date picker) is added automatically and cannot be deselected
5.  Select up to **3 additional dates** to compare
6.  To remove a date, deselect it from the Calendar box
7.  Click **Apply**

### Reading Comparison Results {#reading-comparison-results}

| Result | Meaning |
| --- | --- |
| **Similar** | The KPI value at the base instance/date matches the compared instance/date. Everything is in sync. |
| **Dissimilar** | The values do not match. This is your configuration drift — investigate these. |
| **No Values** | A KPI is configured but there is no value assigned to it, or data was not collected. |

<div class="admonition info"><p class="admonition-title"><strong>How Comparison Works</strong></p><p>Configuration Watch compares on commonalities. For example, if the base instance has 50 KPIs and the comparison instance has 25, you will see all 50 KPIs from the base instance, but only the 25 common KPIs are compared. The remaining properties are displayed as "Deleted" or "Not Collected".</p></div>

-   The base instance/date column is highlighted in **blue**
-   You can expand or collapse all configuration properties using the expand/collapse icons
-   Hover on a column name to see a comma-separated list of services that the instance belongs to
-   If there are no configuration differences, HEAL displays a message saying no differences were found

---

## ConfigWatch vs FileWatch Summary {#configwatch-vs-filewatch-summary}

| Feature | Property Watch (ConfigWatch) | File Watch (FileWatch) |
| --- | --- | --- |
| What it monitors | Key-value pairs inside config files | File existence and modification (checksum) |
| Shows content changes | **Yes** — old and new values | **No** — only that the file changed |
| Collection interval | 6-12 hours (configurable) | 60 seconds |
| Best for | Detecting specific setting changes | Detecting unauthorized file modifications |
| Where to see | Behaviour - Component or VM/Host → ConfigWatch | Behaviour - Component or VM/Host → ConfigWatch |

---

## Key Defaults {#key-defaults}

| Setting | Default Value |
| --- | --- |
| Collection frequency (ConfigWatch) | 6-12 hours (configurable) |
| Collection frequency (FileWatch) | 60 seconds |
| Collection frequency (TLS) | 24 minutes |
| Max compare instances | 3 (plus base instance) |
| Max compare dates | 3 (plus base date) |
| Export format | CSV |

---

## Troubleshooting {#troubleshooting}

| Problem | Cause | Fix |
| --- | --- | --- |
| "Data Not Available" for ConfigWatch | Wrong time range | Use **Last 12 hours** or **Last 24 hours** |
| "Data Not Available" for FileWatch | Wrong time range or not configured | Use **Last 1 hour**; verify file paths are configured |
| Yellow block in Health Summary | Configuration change detected | Click to view details — this is expected behavior |
| No drift shown despite changes | Change happened outside collection window | Wait for next collection cycle |
| Pods not appearing after configuration | Agent hasn't picked up new config | Restart agent from Control Center |

See [ConfigWatch Troubleshooting](reference-data-collection-issues-data-collection-issues.md#configwatch-data-not-appearing) for detailed troubleshooting steps.
