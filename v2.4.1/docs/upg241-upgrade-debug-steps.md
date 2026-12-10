---
title: "HEAL v2.4.1 Upgrade Debug Steps"
description: "Fix a database procedure error in the HEAL v2.4.1 upgrade."
reading_time: 1
updated: "Nov 18, 2026"
updated_iso: "2026-11-18T12:35:22.800Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ec43e9b6-88ea-4611-ac0d-0dc35af1a782"
---

Use these steps if the database upgrade fails while you upgrade HEAL v2.3.4 to HEAL v2.4.1. The upgrade itself is described in [Upgrade from HEAL v2.3.4 to HEAL v2.4.1](upg241-upgrade-from-heal-v2-3-4-to-heal-v2-4-1.md) and [Installation](upg241-installation.md).

For other issues seen during HEAL v2.4.1 upgrades, see [Upgrade Issues and Resolutions](upg241-upgrade-issues-and-resolutions.md).

## <span id="procedure-error"></span>To fix a procedure error during the database upgrade {#to-fix-a-procedure-error-during-the-database-upgrade}

1.  In the `appsone` database, delete the entry with the ID `-1` from the `a1_migration_schema` table:
    
    ```sql
    DELETE FROM `appsone`.`a1_migration_schema` WHERE (`id` = '-1');
    ```
    
2.  Run the upgrade again.
3.  If the same error occurs again, repeat steps 1 and 2.

## <span id="environment-specific-fixes"></span>Environment-specific database fixes {#environment-specific-database-fixes}

Some environments need additional database changes before the upgrade can complete, for example to entries in the `a1_migration_schema` table, to `mst_sub_type` IDs, or to the `forensic_configurations` table. These changes differ for each environment. Before you change any other database rows or tables, contact the HEAL Technical Support team at productsupport@healsoftware.ai.
