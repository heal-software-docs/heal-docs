---
title: "End User Monitoring (EUM)"
description: "Measure real page loads, errors, and response times from the user's browser."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.441Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5f019615-ff1b-4153-a62f-ce7a05f6552a"
---

End User Monitoring (EUM) captures what your users actually experience — real page loads, errors, and response times measured in the browser itself, not inferred from the server side. A lightweight JavaScript SDK embedded in your web application reports eligible monitoring events to HEAL according to the deployed configuration, powering the EUM dashboard and browser-to-backend transaction traces.

This page explains what EUM measures, how supported browser telemetry reaches HEAL, and where operators analyze the results. For prerequisites and setup, use the [EUM Installation &amp; Integration Guide](eum-installation-and-integration-guide/index.md).

## What EUM Measures {#what-eum-measures}

-   **Page loads** — load events for eligible monitored pages visited by users
-   **JavaScript errors** — script errors thrown in the user's browser
-   **HTTP and AJAX errors** — failed requests and error status codes from XHR/AJAX calls
-   **Response times** — per-transaction timings, classified as success, failure, or slow
-   **Transaction traces** — browser-initiated traces correlated with server-side spans, when tracing is enabled

## How Data Reaches HEAL {#how-data-reaches-heal}

The approved browser SDK records eligible browser-side monitoring events according to the deployed configuration. EUM events pass through the configured application and log-ingestion path, while sampled trace spans use the approved OpenTelemetry ingestion path. HEAL and the configured dashboards correlate the resulting browser observations with available backend telemetry.

Collection scope, fields, sampling, retention, and dashboard availability depend on the installed HEAL release and deployment configuration. For prerequisites and setup, use the [EUM Installation &amp; Integration Guide](eum-installation-and-integration-guide/index.md).

## Security, Privacy, and CSP {#security-privacy-and-csp}

-   Allow the approved SDK origin in `script-src` and the approved ingest endpoint in `connect-src`. Preserve nonce or hash controls where used; do not weaken the policy with broad origins or `unsafe-inline`.
-   Capture only the fields required for an approved monitoring purpose. Do not collect passwords, authentication tokens, payment data, full request or response bodies, or direct personal identifiers.
-   Redact sensitive URL parameters and headers, document retention and access controls, and complete any required notice or consent process before production rollout.
-   Test SDK integrity, page behavior, CSP reports, sampling, network failure behavior, and telemetry volume in a representative non-production environment.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Installation checklist:</strong> Review artifacts, privileges, ports, web-server modules, logging, and deployment validation in the <a href="../eum-installation-and-integration-guide/">EUM Installation &amp; Integration Guide</a>.</p></div>

## What You'll See {#what-you-ll-see}

The EUM dashboard summarizes real-user experience at a glance:

-   **Total / Success / Failure / Slow** transaction counts
-   **Count vs Avg Response Time** graphs per platform
-   **Transaction Breakup — Top 5** donut charts for success, failure, and slow transactions
-   **Transaction Details** table — URL, total, success%, failure%, slow%
-   **Trace** table — trace ID, timestamp, URL, status code, response time
