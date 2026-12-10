---
title: "Cloudera SQOOP CLIENT KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera SQOOP_CLIENT in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.066Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d36a1cc9-1311-40d9-89bf-f84ee3398d68"
---

Component key: `Cloudera SQOOP_CLIENT`. Inventory type: Services.

## SQOOP\_CLIENT - Health &amp; Availability {#sqoop-client-health-availability}

Category identifier: `SQOOP_CLIENT_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Service Health Bad Rate | `SQOOP_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the SQOOP CLIENT service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SQOOP_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the SQOOP CLIENT service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
