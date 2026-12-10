---
title: "Cloudera TEZ KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera TEZ in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.667Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2815303f-8d02-488f-8bff-afd36678c329"
---

Component key: `Cloudera TEZ`. Inventory type: Services.

## TEZ - Health &amp; Availability {#tez-health-availability}

Category identifier: `TEZ_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Service Health Bad Rate | `TEZ_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the TEZ service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `TEZ_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the TEZ service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
