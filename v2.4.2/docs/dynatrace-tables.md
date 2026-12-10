---
title: "Dynatrace Tables"
description: "Database tables used by the Dynatrace connector."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.623Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bb8ae05c-d545-4574-9ad2-7aeb816a1d77"
---

The Dynatrace connector has the following tables:

| Table | Description |
| --- | --- |
| account | Account-level information, including credentials and identifiers. |
| mst\_connector\_details | Lists available connectors. Each connector is linked to an account. |
| mst\_connector\_instance\_details | Contains connector instances. Instance names include the chain (e.g., DT-1\_KPI). |
| mst\_connector\_chains | Master list of all supported chains. |
| mst\_connector\_workers | Master list of workers who perform specific tasks in a chain. |
| mst\_connector\_worker\_parameters | Common parameters required by workers. |
| mst\_connector\_chain\_worker\_mapping | Maps chains to their relevant workers. Includes execution order and reinitialization flags. |
| mst\_connector\_instance\_worker\_paramet ers\_mapping | New table – Contains only instance- specific overrides for worker parameters. |
