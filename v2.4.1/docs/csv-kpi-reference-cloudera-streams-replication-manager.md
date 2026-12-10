---
title: "Cloudera STREAMS REPLICATION MANAGER KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera STREAMS_REPLICATION_MANAGER in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.625Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "14d1bab4-453d-4d4e-af59-ce10d08bb96a"
---

Component key: `Cloudera STREAMS_REPLICATION_MANAGER`. Inventory type: Services.

## STREAMS\_REPLICATION\_MANAGER - Health &amp; Availability {#streams-replication-manager-health-availability}

Category identifier: `STREAMS_REPLICATION_MANAGER_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `SRM_STREAMS_REPLICATION_MANAGER_DRIVER_ROLE_STATE` | State/Status | Role State of the Streams replication manager driver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SRM_STREAMS_REPLICATION_MANAGER_DRIVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Streams replication manager driver role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SRM_STREAMS_REPLICATION_MANAGER_DRIVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Streams replication manager driver role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `SRM_STREAMS_REPLICATION_MANAGER_SERVICE_ROLE_STATE` | State/Status | Role State of the Streams replication manager service role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `SRM_STREAMS_REPLICATION_MANAGER_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Streams replication manager service role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `SRM_STREAMS_REPLICATION_MANAGER_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Streams replication manager service role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `SRM_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the STREAMS REPLICATION MANAGER service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `SRM_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the STREAMS REPLICATION MANAGER service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
