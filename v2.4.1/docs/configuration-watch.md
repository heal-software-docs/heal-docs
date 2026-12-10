---
title: "Configuration Watch Overview"
description: "Track configuration changes and compare snapshots across instances or time."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.508Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5b59a5fd-402b-4f25-89b1-1145b60cb391"
---

**Classic HEAL UI** · Requires ConfigWatch/FileWatch collection; choose a time range containing a collected snapshot.

Configuration Watch tracks changes to the infrastructure components your applications depend on. Property files, individual files, and database configuration values are checked on a configurable schedule, with the option to compare snapshots across instances or across time.

An OS patch upgrade, a tweaked config file, or a manual change in production can shift application behavior without any code change. Configuration Watch keeps a history of those changes so you can find what changed and roll it back.

## Watch types {#watch-types}

-   **Property Watch.** Monitors property files (.prop, .conf). Captures every key-value change with the timestamp it was detected.
-   **File Watch.** Monitors files in the system. Reports any file change with its file timestamp and detection time.
-   **Query Watch.** Monitors configuration values stored in the database, captured by running queries against config tables.

## Config Watch KPI {#config-watch-kpi}

![Config Watch KPI](https://docs.healsoftware.ai/v2.4.1/assets/media/id_9c9d76a28f_67bf88e2492b.png)

The Config Watch KPI is at the instance level. When a configuration changes, the corresponding block goes yellow. The color stays yellow regardless of how many changes happened in the selected period. Detection runs at the KPI collection interval, which you can adjust. Click any yellow block to see the changes.

## View configuration properties {#view-configuration-properties}

![Configuration properties view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_aaa5a628b2_89b239be3205.png)

**1\. Property file.** File containing key-value pairs.

**2\. Key name.**

**3\. Timestamp.** When the key was added, deleted, or modified.

**4\. Last action.**

-   **Added.** A new property was added.
-   **Deleted.** A property was removed.
-   **Modified.** A property’s value was updated.

The last action stays visible until the next change.

**5\. Current value.** The property’s current value.

Click **Data Not Available** to see metric pods with no data.

![Data not available](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ff4495cc3a_21dbc1b80bc4.png)

## Search a metric {#search-a-metric}

Click the **Search for metrics** box and pick the metrics you want.

![Search for metrics](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2c509318f9_9a6e551df81c.png)

![Pick metrics](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ca5d8336e6_aba019394396.png)

Only the selected metric pods stay on screen.

![Selected metric pods](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3e881e3432_e09ff883cf9a.png)

## Expand a pod {#expand-a-pod}

Click the expand icon in the top-right of any pod to see the change history. The header shows a summary of changes for that file.

![Expanded pod with change history](https://docs.healsoftware.ai/v2.4.1/assets/media/id_74c08601e6_949774241c83.jpg)

## Download configuration changes {#download-configuration-changes}

Click the download icon in the top-right of a pod to export the changes as CSV.
