---
title: "URL & API Monitoring"
description: "How HEAL probes web endpoints for availability, response time, and expected status."
reading_time: 2
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.004Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "60823319-9d24-4cbe-b0a2-b282c17e5947"
---

URL &amp; API monitoring watches your web endpoints from the outside in. HEAL probes each configured URL or API endpoint from the platform side at a regular interval, records whether it answered, how fast, and with what status — and raises an alert once an endpoint's readings persistently breach a configured threshold level. Because the check runs from HEAL itself rather than inside your application, it catches outages even when there is no user traffic to observe.

This makes URL/API checks the natural complement to agent-based monitoring: agents show how the application behaves on the inside, while synthetic probes confirm it is reachable and responsive from the outside.

## How URL &amp; API Checks Work {#how-url-api-checks-work}

1.  You register the endpoints to monitor — a login page, a health-check URL, a REST API — along with a probe interval.
2.  At each interval, HEAL issues a request to the endpoint and evaluates the result: did it respond, how long did it take, and did it return the expected status?
3.  The outcome is recorded as KPI data, so availability and response time trend over time like any other metric in HEAL.
4.  A failed or degraded check records a violation of the threshold level it breaches. Once that level's persistence count is met, HEAL opens an anomaly and notifies the teams mapped to that service — see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## What You Can Monitor {#what-you-can-monitor}

-   **URL availability** — is the endpoint reachable and responding at all?
-   **Response time** — how long the endpoint takes to answer, probe over probe.
-   **Expected status** — whether the response matches what a healthy endpoint should return, so a page that answers quickly with an error still counts as a failure.

Checks work for both plain web URLs and API endpoints — anything that speaks HTTP(S) and should answer predictably.

## Configuration {#configuration}

Authorized administrators define endpoint reachability, request behavior, success criteria, validation, and alert handoff in Control Center. See [URL &amp; API Monitor Configuration](administration-url-api-monitor-configuration.md).

## KPIs Produced {#kpis-produced}

Each check contributes two core KPIs: **availability percentage** (the share of probes that succeeded over a window) and **response time**. Both behave like any other KPI in HEAL — they can carry thresholds, feed alerts, and appear in reports. For how KPIs are structured across the platform, see the KPI Reference Overview.

## Relationship to TCP/Port Checks {#relationship-to-tcp-port-checks}

URL/API monitoring validates endpoints at the HTTP layer. If you need lower-level reachability checks — whether a host answers on a given TCP port at all — those are handled as part of infrastructure monitoring rather than URL checks. See [Infrastructure Monitoring Overview](heal-apm-infrastructure-monitoring-overview.md).
