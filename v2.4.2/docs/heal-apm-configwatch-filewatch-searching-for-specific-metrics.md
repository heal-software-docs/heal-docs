---
title: "Searching and Exporting Configuration Data"
description: "Filter pods, expand change history, and export ConfigWatch data as CSV."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.479Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a5aafa7b-520e-4a75-9e4c-17f8f5c781e3"
---

**Classic HEAL UI** · Requires ConfigWatch/FileWatch collection; choose a time range containing a collected snapshot.

First open the intended host or component instance and its ConfigWatch or FileWatch category using [Viewing ConfigWatch and FileWatch Data](viewing-configwatch-filewatch-data.md). Confirm the instance and choose a time range containing collected snapshots.

When you have many ConfigWatch pods and need to find a specific one:

1.  Click on the **Search for metrics** box at the top of the pods area
2.  Type the name of the metric you are looking for (e.g., `Mount` or `server.xml`)
3.  Select the metric from the search results

Only the selected metric pods are displayed. Non-matching pods are hidden. Select or deselect metrics to filter what is shown.

---

## Expanding a Pod for Full History {#expanding-a-pod-for-full-history}

1.  Click the **expand icon** (two diagonal arrows) in the top-right corner of any pod
2.  The expanded view shows the **collected change history**, not just the latest displayed state
3.  For a monitored property file, review the changes captured for individual properties over time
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

To compare configurations across instances or across points in time — including how to read the Similar / Dissimilar / No Values results — see [Comparing Configuration Changes](configuration-watch-compare-changes.md).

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
| Pods not appearing after configuration | Check the selected instance, watcher configuration and collection status | Confirm the saved host/component scope and widen the time range to include a collection cycle. If data is still missing, ask an administrator to follow [ConfigWatch Data Flow](reference-data-collection-issues-configwatch-data-flow.md) before taking agent actions. |

See [ConfigWatch Troubleshooting](reference-data-collection-issues-data-collection-issues.md#configwatch-data-not-appearing) for detailed troubleshooting steps.
