---
title: "URL & API Monitor Configuration"
description: "Plan and configure URL and API monitors in Control Center."
reading_time: 2
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.425Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c395689b-6b82-4974-ad73-9dfcf692bb19"
---

Use the URL/API monitor entry point and supported probe/authentication options supplied for your installed build.

Use this guide to plan an authorized URL or API monitor in HEAL Control Center. Available fields, authentication methods, and probe locations vary by HEAL release and deployment; confirm the labels and supported options in the installed version.

For the capability scope, observations, and KPIs produced by a configured check, see [URL &amp; API Monitoring](heal-apm-url-api-monitoring.md).

## Before You Configure a Monitor {#before-you-configure-a-monitor}

-   Choose an approved probe location that can reach the target endpoint.
-   Use an HTTPS endpoint and confirm the required egress, DNS, proxy, and certificate-validation path.
-   Define an owner, purpose, expected response, interval, timeout, retry policy, and safe test window.
-   Use a non-destructive request unless the endpoint and change process explicitly permit otherwise.

## Define the Check Safely {#define-the-check-safely}

1.  Enter the approved endpoint and select the required HTTP method.
2.  Configure timeout, interval, and retry behavior appropriate for the service.
3.  Add only required headers and body fields. Store credentials or tokens through the deployment's approved secret mechanism; never place secrets in names, examples, or logs.
4.  Define success with the expected status code and, where supported, response-content validation. A TCP connection alone does not prove the API response is correct.
5.  Review certificate validation and redirects, save the check, and run a controlled validation before attaching alert thresholds.

## Validate and Hand Off to Alerting {#validate-and-hand-off-to-alerting}

Confirm that the probe reaches the intended endpoint, a healthy response succeeds, a controlled failure is detected, sensitive values are not exposed, and the configured frequency will not overload the service. Configure thresholds through [Set KPI thresholds for a service](mltg-set-service-thresholds.md) and notifications through [Set your signal notification preferences](mltg-set-notification-preferences.md).

<div class="admonition note"><p class="admonition-title"><strong>Reachability boundary</strong></p><p>A check reports what the selected probe can observe. Firewall, routing, DNS, proxy, or TLS policy between that probe and the target can affect the result.</p></div>
