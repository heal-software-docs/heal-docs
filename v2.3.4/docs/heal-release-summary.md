---
title: "HEAL Release Summary"
description: "Month-wise summary of HEAL module releases: what was released and when. One line per release."
reading_time: 7
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T11:57:45.029Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "1c49b608-2536-4ad3-aff1-509a767af6a2"
---

HEAL is an AI-based Full Stack Observability (FSO) and AIOps platform. This page summarizes HEAL module releases month by month — what was released and when. 

Detailed monthly notes: [December 2026](release-notes-december-2026.md) · [October 2026](release-notes-october-2026.md) · [September 2026](release-notes-september-2026.md) · [August 2026](release-notes-august-2026.md) · [July 2026](release-notes-july-2026.md) · [June 2026](release-notes-june-2026.md) · [May 2026](release-notes-may-2026.md) · [April 2026](release-notes-april-2026.md) · [March 2026](release-notes-march-2026.md) · [February 2026](release-notes-february-2026.md) · [January 2026](release-notes-january-2026.md) · [November 2025](release-notes-november-2025.md).

### December 2026 {#december-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 29 December 2026 | Grafana v13.2.9 | Security release for HEAL v2.3.4 and above that upgrades Grafana to v13.2.9 with fixes for VAPT findings, and includes the plugins for an upgrade from Grafana 11, delivered for the intended client. |

### October 2026 {#october-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 23 October 2026 | Application Uptime Report (Node-wise) | Adds an out-of-the-box node-wise report that users can generate and download from the HEAL UI, with instance-level details including host availability for each instance, delivered for the intended client. |
| 14 October 2026 | Percona v9.7.1 | Adds support for Percona Database 9.7.1 on RHEL 8.x and 9.x; existing Percona 8.4 databases are upgraded in two steps, first to 8.4.8 and then to 9.7.1, with no application code changes. |
| 1 October 2026 | Analytics Workstation (MLE) &amp; HEAL UI v1.0.6 | Hotfix for HEAL 2.3.4 that enhances Capacity Forecasting — the Forecast page opens with MLE-identified transactions, you specify the transaction load increase to forecast, and the downloaded report is reworked with Current Actual and Projected Actual — and fixes the growth-plan colour intensity and report issues. Requires a baseline re-run for all applications. |

### September 2026 {#september-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 4 September 2026 | Keycloak v26.5.3 &amp; HEAL Control Center v2.2.13 | Remediates four security-assessment observations against Control Center — a CAPTCHA bypass, manipulation of the HTTP host header, missing security response headers, and a privilege escalation finding — delivering a CAPTCHA-protected Keycloak login form and a Consul key that sets the hosts Control Center will accept. |
| 2 September 2026 | HEAL UI Service v2.1.9, HEAL UI v1.0.5, Grafana v12.3.2 &amp; MinIO v1.0.0 | Remediates the observations raised during a Vulnerability Assessment and Penetration Testing exercise across the HEAL user interface, the Grafana dashboards, and the open-source data components used by HEAL, including an upgrade of Grafana to 12.3.2 from the 11.3.8 version reported in the assessment. |

### August 2026 {#august-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 28 August 2026 | Keycloak v26.5.3 &amp; HEAL API Service v1.0.9 | Remediates three security-assessment findings: a weak Base64-based scheme with an insufficient key length used where encryption was expected, improper handling of case sensitivity when resource properties are accessed (CWE-178), and observations raised against the LLM chat bot. |

### July 2026 {#july-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 28 July 2026 | KeyDB Component Monitoring (Out-of-the-Box) | Adds out-of-the-box monitoring support for KeyDB in both SSL and NON\_SSL modes, delivering KPI-collection scripts and a KeyDB component definition so KeyDB instances can be onboarded from SDM and monitored through a Component Agent, similar to Redis. |
| 27 July 2026 | HEAL Event Detector v2.1.7 | Fixes MLE alert persistence calculation and NOR band updates on the UI so that persistence values stay aligned between alert generation and the configured Service Level Thresholds. |
| 21 July 2026 | UTP v2.2.4 | Delivers HEAL–ITSM integration with Broadcom CA Service Management, including API integration, authentication, domain mapping, and end-to-end validation. |
| 21 July 2026 | Notification Processor v2.1.8 | Adds support for populating the applicationName and applicationIdentifier custom fields in ITSM notifications, delivered via updated notification template files for the intended client. |
| 17 July 2026 | Multi-Level Signal Escalation (UI Service v2.1.8, Control Center v2.2.12, Notification Processor v2.1.7, Redis Service v2.1.8, Signal Detector v2.2.6) | Introduces Multi-Level Signal Escalation with configurable escalation timings, enriched notification templates, automatic CC of lower-level recipients on higher-level notifications, and per-level snooze periods to reduce duplicate email and SMS alerts. |

### June 2026 {#june-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 26 June 2026 | Enable/Disable KPIs Notification (Event Detector v2.1.6, Notification Processor v2.1.6, Redis Service v2.1.7, Signal Detector v2.2.5) | Adds the option to enable or disable notifications for selected KPIs, enhances email alerts with detailed KPI breach descriptions, and fixes an issue where Signal IDs appeared empty for anomaly IDs. |
| 8 June 2026 | Component Agent v2.1.11 | Fixes an issue where AVI Load Balancer data was not displayed on dashboards by updating the HTTP JSON producer components and validating data collection. |
| 8 June 2026 | HEAL Data Emitter v2.1.7 | Fixes transaction volume drop alerting so that zero-volume transaction data is evaluated correctly and alerts are triggered instead of being treated as missing data. |
| 8 June 2026 | JIM Agent v1.3.1 | Enhances the JIM Agent with improved JVM stability and more reliable telemetry collection, including performance, scalability, and reliability improvements, better tracing, metrics, and export processing, expanded instrumentation coverage, and configuration and platform compatibility enhancements. |

### May 2026 {#may-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 28 May 2026 | Control Center v2.2.11 &amp; Redis Service v2.0.11 | Fixes alert generation for the CPU Util Percentage metric so alerts correctly follow service-level persistence and suppression settings, and ensures persistence suppression entries are removed from both Redis and MySQL when instance-level thresholds are deleted from Control Center. |
| 26 May 2026 | SQL Files &amp; CA Scripts (.NET KPI collection) | Consolidates multiple simultaneously running .NET v8 producer scripts into a single script with a one-time minutely execution, resolving a performance issue and ensuring stable KPI data collection on Windows. |
| 25 May 2026 | Supervisor Agent (Linux) v3.1.0.16 | Fixes high memory consumption in the Supervisor Agent, improves the agent upgrade flow to prevent data-collection disruption when a build download fails, and adds a forensic cache mechanism. |
| 22 May 2026 | Advanced Security Measures (HEAL application services) | Hardens the HEAL application against security-scan findings by enabling HSTS, disabling the HTTP TRACE method, adding a Permissions Policy, and remediating the host header injection vulnerability. |
| 11 May 2026 | Data Collection Alerts v2.1.2 | Makes instance-level alert validation configurable via a Consul key, so alerts are correctly generated when agent data collection is impacted even though host availability datapoints are still present. |
| 8 May 2026 | HEAL v2.3.4 Upgrade Installer (Updated Package) | Updates the HEAL v2.3.4 upgrade installer with additional upgrade scenarios, including high-availability upgrades from HEAL v2.3.3. |

### April 2026 {#april-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 23 April 2026 | Supervisor as a System Service | Lets the Supervisor run as a managed system service on Linux and AIX. |
| 20 April 2026 | Percona v8.4.8 | Moves the HEAL database to Percona v8.4.8 ahead of the April 2026 end of life of the MySQL 8.0 versions used in HEAL v2.3.2. |
| 17 April 2026 | Centralised Logs Backup Script | Adds an automated backup of the centralised logs directory, with a disk-space check and removal of backups older than seven days. |
| 10 April 2026 | HEAL Data Aggregator v1.0.5 | Groups similar URLs under a common transaction identifier using trace data, with the mappings kept in Redis. |

### March 2026 {#march-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 31 March 2026 | HEAL LLM Integration Service v1.0.5 | Keeps applications that are outside the GenAI scope, or not connected in the application topology, out of GenAI RCA output. |
| 30 March 2026 | HEAL Redis Service v2.1.6 | Restores Log-to-Trace after an upgrade from HEAL v2.3.2 to v2.3.4 by adding back the Redis keys it requires. |
| 30 March 2026 | SQL Files &amp; CA Scripts (.NET 8 KPI Collection) | Adds out-of-the-box .NET 8 metrics, collected by the Component Agent. |
| 23 March 2026 | Roll-Up: HEAL Job Executor v1.3.6 &amp; HEAL UI Service v2.1.7 | Introduces roll-up of detailed data into hourly and daily summaries to reduce storage use and processing load. |
| 23 March 2026 | CA Signature Files | Fixes starting and stopping agents from Control Center when the Supervisor runs as a service, with updated signature files for the Component Agent self-heal scripts. |
| 18 March 2026 | Application Uptime Summary Report | Introduces a report with a consolidated view of application uptime percentages. |
| 18 March 2026 | HEAL Control Center v2.2.10 | Fixes data-collection interruptions caused by invalid operation-mode values in agent configuration, and a failure when sending transaction data to the Data Emitter. |
| 12 March 2026 | HEAL Signal Detector v2.2.4 &amp; HEAL UI Service v2.1.6 | Builds signal descriptions from the event context (host, IP address, metric, threshold, severity and current value) instead of static text. |
| 11 March 2026 | HEAL Data Receiver v2.3.5 | Fixes a NullPointerException that stopped KPI data from being published to OpenSearch. |
| 7 March 2026 | LLM Integration Service v1.0.4 &amp; API Service v1.0.7 | Makes GenAI RCA reference only relevant events and applications, enables on-demand RCA for historical and closed incidents, and shows KPI category names instead of IDs. |
| 5 March 2026 | HEAL Data Aggregator v1.0.4 | Adds status-code-based collation for more reliable processing of status-related data. |

### February 2026 {#february-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 18 February 2026 | HEAL Data Aggregator v1.0.3 | Introduces the Data Aggregator, which turns OTLP span data from RabbitMQ Streams into near real-time transaction-level and agent-level insights and detects performance violations. |
| 18 February 2026 | Automated Report Generation | Adds the database changes for scheduler-based automated report generation, so reports no longer need to be run manually before they are emailed. |
| 13 February 2026 | Email Alerts for Maintenance Windows | Emails the teams linked with an application when a maintenance window is created or deleted. |

### January 2026 {#january-2026}

| Date | Release | Summary |
| --- | --- | --- |
| 5 January 2026 | Inactive User Alert Notification | Notifies users before and after their account is deactivated for inactivity, according to the defined inactivity criteria. |

### November 2025 {#november-2025}

| Date | Release | Summary |
| --- | --- | --- |
| 26 November 2025 | HEAL v2.3.4 Upgrade Installer | Delivers HEAL v2.3.4 as an upgrade from HEAL v2.3.0 to v2.3.3, adds the .NET tracing agent and CPU profiling with Pyroscope, and fixes issues across data collection, alerting, signal correlation, GenAI RCA, Windows monitoring and high availability. |
