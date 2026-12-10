---
title: "Stonebranch UDMG KPI reference"
description: "KPI names, identifiers, units and descriptions for Stonebranch UDMG in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.622Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d287f131-7254-405c-ad9a-375ef64a14a7"
---

Component key: `Stonebranch UDMG`. Inventory type: Services.

## Universal Controller {#universal-controller}

Category identifier: `sb_udmg_UC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Status | `sb_udmg_NodeStatus` | Number | Cluster node status (clusterNode.nodeMode) translated to numeric codes: 1=Active, 2=Passive, any unmatched value falls back to the default 3. |
| Db Status | `sb_udmg_NodeDBStatus` | Number | Cluster node DB Status (clusterNode.nodeMode) translated to numeric codes: 1=Running, 2=Not Running, any unmatched value falls back to the default 3. |
