---
title: "Viewing ConfigWatch and FileWatch Data"
description: "Review configuration and file-change snapshots as investigation evidence."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.639Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cdaba01c-97bb-46ff-bb86-4cd13202b0ca"
---

**Classic HEAL UI** · Requires ConfigWatch/FileWatch collection; choose a time range containing a collected snapshot.

**ConfigWatch** and **FileWatch** show values or files observed at collection snapshots. Use differences as investigation evidence; do not treat them as proof of a cause or as an exact change timestamp.

For what ConfigWatch and FileWatch capture and why it matters, see [Configuration Watch Concepts](heal-apm-configwatch-filewatch-configwatch-filewatch.md). This page covers only the viewing side.

## Open the ConfigWatch data {#open-the-configwatch-data}

ConfigWatch and FileWatch data live on the instance you want to inspect:

1.  Open the **Services** tab and click through to the service's **Health Summary**.
2.  Select the **instance** (host or component) you want to inspect from the instance list.
3.  Open the **Behaviour** tab for that instance — **Behaviour – VM/Host** for host-level changes, **Behaviour – Component** for application-level changes.
4.  Select **ConfigWatch** (or **FileWatch**) in the sidebar. HEAL displays the change data as key-value cards.

**Yellow means a change.** On the service's Health Summary, an instance block turns **yellow** when Configuration Watch has detected a configuration change in the selected period — click the yellow block to drill into the details.

**Set a wide enough time range.** Collection intervals vary by data type and configuration. System Properties, Mount Points, and Mount Permissions default to 12 hours; other ConfigWatch properties are typically configured at 6–12 hours; TLS Details defaults to 24 minutes; FileWatch defaults to 60 seconds. Include at least one collection cycle.

## What the pods show {#what-the-pods-show}

The ConfigWatch view groups its cards ("pods") by KPI group. What you see depends on the Behaviour tab you opened:

### Host-level pods (Behaviour – VM/Host) {#host-level-pods-behaviour-ndash-vm-host}

| Pod | What it shows |
| --- | --- |
| **Mount Permissions** | Every mounted filesystem and its permission mode (read-only or read-write). If a mount changes from read-only to read-write, HEAL flags it. |
| **Mount Points** | Where each filesystem is mounted (for example, `proc` at `/proc`, `/dev/sda1` at `/boot`). |
| **Config Security Details** | TLS\_ENABLED\_PORTS and TLS\_DISABLED\_PORTS — which ports are running without TLS encryption. |
| **System Properties** | System-level key-value properties extracted from the OS. |
| Custom entries | Any host-level Configuration Properties or File Watcher entries you configured (for example, Kernel Parameters, Hosts File). |

### Component-level pods (Behaviour – Component) {#component-level-pods-behaviour-ndash-component}

| Pod | What it shows |
| --- | --- |
| **Configuration Properties** | Key-value pairs extracted from monitored property files (for example, `catalina.sh`), with status badges and values. |
| **File Watcher** | One pod per watched file: existence, timestamp, and status badge. |
| **Component Properties** | The component version. Upgrading the component (for example, Tomcat 8.5.27 → 8.5.99) shows the new version here. |

## Read the change cards {#read-the-change-cards}

Each card represents one watched item — a configuration parameter for ConfigWatch, or a watched file for FileWatch. On a card you can read:

-   The **name** of the parameter or file being tracked.
-   Its **latest collected value** (for files, the collected checksum). Check the collection timestamp; this is a snapshot, not a live read of the file or property.
-   A **drift indicator** that flags cards whose value has changed from the previous collection — the fastest way to spot what moved.

FileWatch cards track files rather than parameters and use a **checksum** to detect change: when a watched file's checksum differs from the last collection, the file is flagged as changed. For the full list of what FileWatch reports, see FileWatch KPIs.

Inside a pod, each row shows:

| Column | Meaning |
| --- | --- |
| **Property Name** | The configuration parameter or file name |
| **Current Value** | The latest collected value |
| **Action / Status** | `Added` (green), `Modified` (yellow), or `Deleted` (red) |
| **Previous Value** | The value before the change (empty for `Added`) |
| **Timestamp** | When this value was last collected |

## Follow the Drift Timeline {#follow-the-drift-timeline}

A displayed difference is investigation evidence, not a root-cause finding. The timestamp is when the value was collected and may not be the exact change time.

1.  Note the signal time window.
2.  Review ConfigWatch or FileWatch across a range that includes at least one collection cycle.
3.  Compare before and after values, then correlate the difference with topology, forensics, logs, signal timing, and the approved change record.
4.  Modify or roll back production only through the validated change process, with authorization, scope, safeguards, and rollback behavior confirmed.

Next

-   [Configuration Watch Concepts](heal-apm-configwatch-filewatch-configwatch-filewatch.md) — what the capability captures and why.
-   [ConfigWatch Configuration](administration-configwatch-configuration.md) — choose which parameters are watched.
-   [FileWatch Configuration](administration-filewatch-configuration.md) — choose which files are watched.
-   [Searching and Exporting Configuration Data](heal-apm-configwatch-filewatch-searching-for-specific-metrics.md) — filter pods, expand history, export CSV.
