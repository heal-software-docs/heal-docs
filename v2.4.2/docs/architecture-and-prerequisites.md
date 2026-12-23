---
title: "Architecture and Prerequisites"
description: "EUM data flow and what to prepare before installing End User Monitoring."
reading_time: 5
updated: "Dec 23, 2026"
updated_iso: "2026-12-23T05:56:32.131Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "56b597ee-914a-4cef-925a-8a52203a5878"
---

This guide walks you through installing and integrating HEAL End User Monitoring (EUM) end to end: embedding the EUM SDK in your web application, configuring the backend for OpenTelemetry (OTEL) trace ingestion, installing the LogScan agent on target servers, and deploying the Grafana dashboards where the data lands. For what EUM measures and how it fits into HEAL's digital experience story, start with [Digital Experience Monitoring](digital-experience-monitoring/index.md) and [End User Monitoring (EUM)](heal-apm-end-user-monitoring-eum.md).

EUM captures transaction-wise response times as perceived by real users — along with JavaScript errors, network and AJAX issues, HTTP errors (404, 500), and end-user metadata such as browser, operating system, device type, geographic region, user ID, and session identifiers. Its user-agent-independent architecture works across traditional browser-based applications and modern HTML5 web apps without per-browser adjustments. Mobile applications are covered by the companion [Mobile App Monitoring](heal-apm-mobile-app-monitoring-how-it-works.md) SDKs.

## Supported Technologies {#supported-technologies}

HEAL End User Monitoring (EUM) supports the following web servers, application technologies, and mobile platforms.

| Category | Supported technology |
| --- | --- |
| Web servers | Apache HTTP Server (HTTPD), IBM HTTP Server (IHS), Oracle HTTP Server (OHS), NGINX |
| Application runtime | Node.js |
| Web framework | Next.js |
| Mobile platforms | Android (native), iOS (native), Flutter, React Native |

## Architecture {#architecture}

The HEAL EUM SDK is a JavaScript file that measures page load times as experienced by real users. To monitor a target application, the SDK is embedded in the web pages you want to observe — either in every page, or only in specific pages that require monitoring. Integration can also be done at the web server level using substitution modules such as `mod_substitute` and `mod_sed` (the HTTPD approach) or the `sub_filter` directive (NGINX), which avoids touching application code.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/eum-architecture-v242.png" alt="EUM architecture. The web browser sends EUM events to the web server, which writes them to the access log. The LogScan agent forwards them to OpenSearch. Traces from the browser and from mobile apps go to the OTEL Collector and then to OpenSearch. HEAL users see the data in the EUM dashboards in Grafana." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption>EUM architecture and data flow</figcaption></figure>

The numbers in the diagram match these steps:

1.  **Web page** — The browser opens a page of your application. The page loads the HEAL EUM SDK script.
2.  **EUM events** — The SDK records the end-user events and sends them to the web server, which writes them to the application's access log as part of the query string.
3.  **LogScan agent** — The LogScan agent, built on Rsyslog and Filebeat, filters the access log and forwards only the EUM events to the OpenSearch ingest node.
4.  **Traces** — If tracing is enabled, the SDK also sends traces, and the web server forwards them to the OTEL Collector. The mobile SDKs send their traces to the same collector.
5.  **OpenSearch** — An ingest pipeline (powered by Logstash) parses and processes the EUM events. OpenSearch then stores the events and the traces.
6.  **Grafana** — HEAL users open the EUM dashboards in Grafana, which queries OpenSearch. Grafana is integrated with HEAL Keycloak for secure access to the dashboards.

## Prerequisites {#prerequisites}

Before configuring and deploying EUM, confirm the following requirements for each component in the pipeline.

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>The EUM SDK files (<code>heal-eum-sdk.js</code> / <code>healeum-1.0.0.min.js</code>), the LogScan agent installer, and the Grafana dashboard JSON files are delivered with the HEAL release package. Contact HEAL Support at <a href="mailto:support@healsoftware.ai">support@healsoftware.ai</a> if you do not have them.</p></div>

### Target Application {#target-application}

-   Authorization to embed JavaScript files and snippets into the application.
-   Availability of `healeum-1.0.0.min.js` within the application environment.

### Target Server {#target-server}

1.  **Access to logs** — Read-only access to the target application's access logs, which must contain:
    -   URL with query string
    -   Response time
    -   Response size
    -   User ID
2.  **Installation privileges and communication**
    -   Root or sudo permissions for installing tools such as LogScan, Filebeat, and Rsyslog.
    -   Network access through the HEAL LogScan ports (**12791** and **4318**) as detailed in the HEAL Firewall and Access Requirements (FAR) document.
    -   An established communication link with the OpenSearch instance.
3.  **Web server configuration**
    -   Verify that redirection modules such as `mod_substitute`, `mod_filter`, and `mod_sed` are available in the web server's distribution. Module availability differs by web server version and operating system. For NGINX, the `http_sub` module is required.
    -   Back up configuration files before implementing any modifications.

### HEAL Server {#heal-server}

1.  Ensure HEAL is installed.
2.  Enable the access log on the application or web server with the recommended log format for Logstash pipeline ingestion (contact [support@healsoftware.ai](mailto:support@healsoftware.ai) for deviations):
    
    ```
    LogFormat "%{X-Forwarded-For}i %h %a %A %p %b %l %u %t \"%r\" %>s %D \"%{Referer}i\" \"%{User-Agent}i\" %{JSESSIONID}C %{was}e TIME: %T" a1logFormat
    ```
    
    This format is for Apache HTTPD and IHS. Contact HEAL Support for the log format to use with NGINX.
    
3.  Ensure the following pipeline and policy are present in OpenSearch:
    -   `heal-dem-ingest-pipeline`
    -   `heal-dem-ism-policy`

### Mobile Application Monitoring {#mobile-application-monitoring}

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>HEAL provides native SDKs for Android (Kotlin, minSdk 26) and iOS (HealEUMKit, iOS 13+), in addition to Flutter and React Native support. Integration steps for supported platforms are in <a href="../mobile-sdk-integration-guides/">Mobile SDK Integration Guides</a>.</p></div>

If you plan to monitor mobile applications, also ensure the following:

1.  HEAL is installed.
2.  The mobile application is built on a supported platform: native Android (8.0 and above), native iOS (13.0 and above), Flutter, or React Native.
3.  Network access to the HEAL OTEL Collector on port **4318** is available, as specified in the FAR document.
4.  The JIM agent is installed on the mobile app's backend and any intermediate services for effective trace collection and propagation.

### Integration Readiness Checklist {#integration-readiness-checklist}

Work through this checklist before starting — each item maps to a step later in this guide.

-   **Application type** — Confirm whether the application is a web application, a hybrid app, or a mobile application. This determines which integration sections apply.
-   **Technology stack** — Identify the frontend and backend frameworks and technologies used by the application.
-   **Web server** — Identify which web server serves the application. The injection steps in this guide cover Apache HTTPD, IBM HTTP Server (IHS), and NGINX; other web servers require equivalent substitution and redirection rules from your web administrator.
-   **Target server OS** — Note the operating system of the server hosting the application; configuration syntax differs (for example, RHEL/CentOS vs. Solaris).
-   **Injection point** — Identify a common web page or base template file where the SDK script can be injected once. If none exists, plan for per-page injection and coordinate with the application development team to modify the relevant JSP/HTML/JS files.
-   **Access logs** — Confirm the web server generates access logs, or that access logging can be enabled in the recommended format.
-   **LogScan agent access** — Confirm that read-only access to the application's access logs can be granted on each target host where the LogScan agent will run.
