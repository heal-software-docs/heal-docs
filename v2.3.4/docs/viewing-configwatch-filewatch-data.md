---
title: "Viewing ConfigWatch and FileWatch Data"
description: "Review configuration and file-change snapshots as investigation evidence."
reading_time: 2
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T12:43:51.455Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d4cffd23-8e22-410f-8504-126a0cc779ad"
---

**ConfigWatch** and **FileWatch** show values or files observed at collection snapshots. Use differences as investigation evidence; do not treat them as proof of a cause or as an exact change timestamp.

For what ConfigWatch and FileWatch capture and why it matters, see [ConfigWatch and FileWatch](configuration-and-file-change-monitoring/index.md). This page covers only the viewing side.

## Open the ConfigWatch data {#open-the-configwatch-data}

ConfigWatch and FileWatch data live on the instance you want to inspect:

1.  Open the **Services** tab and click through to the service's **Health Summary**.
2.  Select the **instance** (host or component) you want to inspect from the instance list.
3.  Open the **Behaviour** tab for that instance — **Behaviour – VM/Host** for host-level changes, **Behaviour – Component** for application-level changes.
4.  Select **ConfigWatch** (or **FileWatch**) in the sidebar. HEAL displays the change data as key-value cards.

**Set a wide enough time range.** Collection intervals vary by data type and configuration. System Properties, Mount Points, and Mount Permissions default to 12 hours; other ConfigWatch properties are typically configured at 6–12 hours; TLS Details defaults to 24 minutes; FileWatch defaults to 60 seconds. Include at least one collection cycle.

## Read the change cards {#read-the-change-cards}

Each card represents one watched item — a configuration parameter for ConfigWatch, or a watched file for FileWatch. On a card you can read:

-   The **name** of the parameter or file being tracked.
-   Its **current value** (for files, the current checksum), so you can confirm what is in effect right now.
-   A **drift indicator** that flags cards whose value has changed from the previous collection — the fastest way to spot what moved.

FileWatch cards track files rather than parameters and use a **checksum** to detect change: when a watched file's checksum differs from the last collection, the file is flagged as changed. For the full list of what FileWatch reports, see FileWatch KPIs.

## Follow the Drift Timeline {#follow-the-drift-timeline}

A displayed difference is investigation evidence, not a root-cause finding. The timestamp is when the value was collected and may not be the exact change time.

1.  Note the signal time window.
2.  Review ConfigWatch or FileWatch across a range that includes at least one collection cycle.
3.  Compare before and after values, then correlate the difference with topology, forensics, logs, signal timing, and the approved change record.
4.  Modify or roll back production only through the validated change process, with authorization, scope, safeguards, and rollback behavior confirmed.

Next

-   [ConfigWatch and FileWatch](configuration-and-file-change-monitoring/index.md) — what the capability captures and why.
-   [ConfigWatch Configuration](administration-configwatch-configuration.md) — choose which parameters are watched.
-   [FileWatch Configuration](administration-filewatch-configuration.md) — choose which files are watched.
