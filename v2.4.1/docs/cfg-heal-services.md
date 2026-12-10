---
title: "Services Used by Capacity Forecasting"
description: "HEAL Services"
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.786Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "0ac61d38-1086-47bc-9fea-f5a31920220b"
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
