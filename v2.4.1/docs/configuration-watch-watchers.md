---
title: "File, Query & Property Watchers"
description: "What the File, Query, and Property Watcher tiles show and how to read them."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.699Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2b9fc46e-c5bf-417a-b0fc-387e59c184e7"
---

**Classic HEAL UI** · Requires ConfigWatch/FileWatch collection; choose a time range containing a collected snapshot. First [open the instance’s ConfigWatch data](viewing-configwatch-filewatch-data.md).

## File Watcher {#file-watcher}

![File Watcher](https://docs.healsoftware.ai/v2.4.1/assets/media/id_e26ddcfbdd_7251f4cbb45d.png)

**1\. File name.** The file being monitored.

**2\. Timestamp.** When the file was added, deleted, or modified.

**3\. Last action.** File added, deleted, or changed. Does not show the exact diff. The last status stays visible until the next change.

**4\. Tile header.** Summary of configuration changes.

Click the expand icon to see the file’s history.

![File Watcher expanded](https://docs.healsoftware.ai/v2.4.1/assets/media/id_05f98cbf3d_01077a02bafd.jpg)

## Query Watcher {#query-watcher}

![Query Watcher](https://docs.healsoftware.ai/v2.4.1/assets/media/id_2eab419536_db60ae7badfd.png)

**1\. Query name.** The query that runs in Oracle DB.

**2\. Database property name.**

**3\. Database property value.**

**4\. Last action.**

-   **Added.** A property was added.
-   **Deleted.** A property was removed.
-   **Modified.** A property’s value was changed.

Click the expand icon to see the query’s history.

![Query Watcher expanded](https://docs.healsoftware.ai/v2.4.1/assets/media/id_fd8100eee2_013ab1d09d9c.jpg)

## Mount permissions, mount points, system properties {#mount-permissions-mount-points-system-properties}

![Mount permissions](https://docs.healsoftware.ai/v2.4.1/assets/media/id_038fc49996_4c89c3aebb78.png)

![Mount points](https://docs.healsoftware.ai/v2.4.1/assets/media/id_f18573ef64_9276682f354a.png)

![System properties](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ff0e10d5e4_628cf40314e4.png)

![System properties detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_72e3d08f0e_d9b05f7666bd.png)

## Crontab {#crontab}

File Watch monitors `/etc/crontab`.

![Crontab File Watch](https://docs.healsoftware.ai/v2.4.1/assets/media/id_31cf158dd7_3595d9835cec.png)

![Crontab File Watch detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_bd1a9c55b5_2d7c3cadb170.png)

![Crontab File Watch detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_ad9345b7a5_9c9a204db9b5.png)

## Component Properties {#component-properties}

Component Properties tracks the version of database components. When a version changes, you see the old and new versions side by side. Adding an Application or Web component shows the version, and upgrading it updates the value.

![Component Properties](https://docs.healsoftware.ai/v2.4.1/assets/media/id_3b88ccaee7_2fc565ab7edc.png)

![Component Properties detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_f55780fae4_fef86a4735f6.png)

![Component Properties detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_44d822bcb6_e9a8b8e91c99.png)

![Component Properties detail](https://docs.healsoftware.ai/v2.4.1/assets/media/id_8162d74313_f6237497885c.png)
