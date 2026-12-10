---
title: "Services Used by Capacity Forecasting"
description: "HEAL Services"
reading_time: 1
updated: "Jul 15, 2026"
updated_iso: "2026-07-15T07:04:37.862Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "f3ce7d64-5a3e-4a81-8b6f-070156648199"
---

Capacity Forecasting draws on a small subset of the HEAL platform services. This page notes only what each service contributes to the forecasting workflow; it does not repeat the general service descriptions.

## Services in the forecasting path {#services-in-the-forecasting-path}

-   **MLWB** — runs the analytic models that produce the capacity plans consumed elsewhere in the platform.
-   **Scheduler Service** — triggers the periodic forecast jobs on their configured schedule.
-   **Advanced Analytics DS** — keeps the baseline (NOR) status in Percona current so forecasts run against accurate reference data.
-   **OpenSearch** — supplies the historical time-series that the forecast models read from.
-   **Reporting Service** — generates and emails the resulting capacity forecast reports.

For the full HEAL services reference — purpose, Consul keys, and health metrics for every module — see [HEAL Services](heal-services/index.md).

**Next**

-   [HEAL Services](heal-services/index.md) — the canonical reference for every service listed above.
-   [Capacity Forecasting](capacity-forecasting/index.md) — how the forecasting feature uses these services.
