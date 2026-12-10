---
title: "Cloudera CORE SETTINGS KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera CORE_SETTINGS in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.704Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "32d8fc4b-67c0-4489-b21e-c3e0a51c97cb"
---

Component key: `Cloudera CORE_SETTINGS`. Inventory type: Services.

## CORE\_SETTINGS - Health &amp; Availability {#core-settings-health-availability}

Category identifier: `CORE_SETTINGS_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Service Health Bad Rate | `CORE_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the CORE SETTINGS service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `CORE_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the CORE SETTINGS service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
