---
title: "Cloudera OOZIE KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera OOZIE in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.007Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b31f88e0-499b-4393-be3a-90b3d9499609"
---

Component key: `Cloudera OOZIE`. Inventory type: Services.

## OOZIE - Health &amp; Availability {#oozie-health-availability}

Category identifier: `OOZIE_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `OOZIE_SERVER_ROLE_STATE` | State/Status | Role State of the Oozie server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `OOZIE_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Oozie server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `OOZIE_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Oozie server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `OOZIE_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the OOZIE service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `OOZIE_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the OOZIE service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |
