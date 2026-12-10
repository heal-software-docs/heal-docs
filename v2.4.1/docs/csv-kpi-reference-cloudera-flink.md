---
title: "Cloudera FLINK KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera FLINK in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.149Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f98e76ea-aeed-4336-94a5-18f46ff3c44b"
---

Component key: `Cloudera FLINK`. Inventory type: Services.

## FLINK - Health &amp; Availability {#flink-health-availability}

Category identifier: `FLINK_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `FLINK_HISTORY_SERVER_ROLE_STATE` | State/Status | Role State of the Flink history server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `FLINK_HISTORY_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Flink history server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `FLINK_HISTORY_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Flink history server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `FLINK_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the FLINK service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `FLINK_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the FLINK service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
