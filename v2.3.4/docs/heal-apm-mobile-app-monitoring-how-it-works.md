---
title: "Mobile App Monitoring Overview"
description: "How mobile request spans are captured and correlated with backend services."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.379Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b5736153-c16a-4301-aad9-4f329b64072f"
---

HEAL Mobile App Monitoring captures eligible outbound-request spans from supported mobile applications and correlates them with instrumented backend services. Available coverage depends on the SDK, application framework, sampling policy, exclusions, and backend instrumentation configured for the deployment.

## What It Captures {#what-it-captures}

-   Supported outbound request timing and result information.
-   W3C trace context used to correlate a mobile request with instrumented backend services.
-   Only the approved non-sensitive application and device attributes configured for the integration.

## How Data Reaches HEAL {#how-data-reaches-heal}

The mobile SDK creates or propagates trace context and exports sampled spans over HTTPS to the configured OpenTelemetry collector. HEAL associates the resulting traces with the configured service and the available backend spans.

## Privacy and Security Boundary {#privacy-and-security-boundary}

Do not export credentials, authorization headers, cookies, payment data, request or response bodies, mobile numbers, customer identifiers, precise location, or other personal data unless a documented purpose and the required notice, consent, retention, and access controls are in place.

## Where Data Appears {#where-data-appears}

Supported mobile trace data appears in the configured EUM and trace views. Missing data can reflect sampling, exclusions, collector reachability, backend instrumentation, or an unsupported request path.

To instrument an application, use [Mobile SDK Integration Guides](mobile-sdk-integration-guides/index.md).
