---
title: "Cloudera KAFKA KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera KAFKA in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.094Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "97e8484b-790e-4fa4-ac86-322521da5fe5"
---

Component key: `Cloudera KAFKA`. Inventory type: Services.

## KAFKA - Health &amp; Availability {#kafka-health-availability}

Category identifier: `KAFKA_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Service Health Bad Rate | `KAFKA_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the KAFKA service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `KAFKA_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the KAFKA service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
