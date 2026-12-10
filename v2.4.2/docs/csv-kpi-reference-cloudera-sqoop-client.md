---
title: "Cloudera SQOOP CLIENT KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera SQOOP_CLIENT in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.066Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4b99a05c-bde4-4451-9424-2d64e428f97b"
---

Component key: `Cloudera SQOOP_CLIENT`. Inventory type: Services.

## SQOOP\_CLIENT - Health &amp; Availability {#sqoop-client-health-availability}

Category identifier: `SQOOP_CLIENT_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Service Health Bad Rate | `SQOOP_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the SQOOP CLIENT service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SQOOP_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the SQOOP CLIENT service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
