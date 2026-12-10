---
title: "March 2026 Release Notes"
description: "HEAL module releases for March 2026."
reading_time: 6
updated: "Nov 23, 2026"
updated_iso: "2026-11-23T10:28:59.385Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4452e5bc-2a67-4fb7-be5f-e420b1dc480b"
---

HEAL delivered eleven module releases in March 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### HEAL LLM Integration Service v1.0.5 {#heal-llm-integration-service-v1-0-5}

GenAI root cause analysis (RCA) could reference applications that are outside the GenAI scope or not connected in the defined application topology. This release corrects the RCA scope so that only relevant applications appear in the RCA output.

| Attribute | Details |
| --- | --- |
| Released | 31 March 2026 |
| Module(s) | `heal-llm-integration-service` v1.0.5 |
| Supported HEAL version | HEAL v2.3.2 and HEAL v2.3.4 |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   Applications outside the GenAI scope, or not connected according to the application topology, were referenced in RCA output. They are now excluded. The behaviour follows the configured signal scope: when it is enabled for ML signals only, it applies only to ML signals, and vice versa.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Redis Service v2.1.6 {#heal-redis-service-v2-1-6}

After an upgrade from HEAL v2.3.2 to v2.3.4, Log-to-Trace stopped working although the Redis service version had not changed: a change in the Redis service build left out keys that Log-to-Trace requires. This release restores them.

| Attribute | Details |
| --- | --- |
| Released | 30 March 2026 |
| Module(s) | `heal-redis-service` v2.1.6 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-2}

-   Log-to-Trace stopped working after an upgrade from HEAL v2.3.2 to v2.3.4 because required keys were missing from the Redis service build. Fixed.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### SQL Files &amp; CA Scripts (.NET 8 KPI Collection) {#sql-files-ca-scripts-net-8-kpi-collection}

This release adds out-of-the-box support for .NET 8 metrics. The Component Agent collects them with new .NET 8 collection scripts, and the accompanying SQL files add .NET 8 as a supported version in the HEAL database.

| Attribute | Details |
| --- | --- |
| Released | 30 March 2026 |
| Module(s) | SQL files and Component Agent collection scripts for .NET 8 KPIs |
| Supported HEAL version | All HEAL versions |
| Known issues | None reported |

#### What's New {#what-s-new}

-   .NET 8 metrics are supported out of the box and collected by the Component Agent.

To deploy these scripts, follow the .NET v8 OOB Support section of the [.NET Intrusive Monitoring Agent Guide](net-intrusive-monitoring-agent-guide.md).

### Roll-Up: HEAL Job Executor v1.3.6 &amp; HEAL UI Service v2.1.7 {#roll-up-heal-job-executor-v1-3-6-heal-ui-service-v2-1-7}

This release introduces roll-up, a data aggregation technique that summarises large volumes of detailed data into higher-level views, such as hourly or daily. Rolling up the data reduces storage usage and processing load, so the system performs more smoothly.

| Attribute | Details |
| --- | --- |
| Released | 23 March 2026 |
| Module(s) | `heal-job-executor` v1.3.6, `heal-ui-service` v2.1.7 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new-2}

-   Roll-up of detailed data into hourly and daily summaries, minimising storage usage and processing load.

To deploy this release, follow the [Roll-Up Data Guide](roll-up-data-guide-overview.md).

### CA Signature Files {#ca-signature-files}

When the Supervisor ran as a service, agents could not be started or stopped from Control Center, because signature verification failed for the Component Agent self-heal scripts. This release provides updated signature files for those scripts.

| Attribute | Details |
| --- | --- |
| Released | 23 March 2026 |
| Module(s) | Signature files for the Component Agent self-heal scripts |
| Supported HEAL version | Not tied to a HEAL version; applies to Component Agent v2.1.6 and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-3}

-   Agents could not be started or stopped from Control Center while the Supervisor ran as a service, because the self-heal scripts failed signature verification. The updated signature files fix this. Use only the default self-heal scripts supplied with the Component Agent build.

HEAL Support provides the updated signature files and the steps to apply them.

### Application Uptime Summary Report {#application-uptime-summary-report}

This multi-module release introduces the Application Uptime Summary Report, which gives a consolidated view of application uptime percentages.

| Attribute | Details |
| --- | --- |
| Released | 18 March 2026 |
| Module(s) | `heal-job-executor` v1.3.6, `heal-reporting-data-service` v2.2.2, `heal-data-emitter` v2.1.6, `heal-data-receiver` v2.3.5, `heal-controlcenter` v2.2.9 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | None reported |

#### What's New {#what-s-new-3}

-   Application Uptime Summary Report with a consolidated view of application uptime percentages. To generate it, see [Generate the Application Uptime Summary Report](application-uptime-summary-report-guide.md).

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Control Center v2.2.10 {#heal-control-center-v2-2-10}

This release fixes two Control Center issues that interrupted the flow of data: agent configuration written with invalid operation-mode values after database corruption, and a failure when sending transaction data to the Data Emitter.

| Attribute | Details |
| --- | --- |
| Released | 18 March 2026 |
| Module(s) | `heal-controlcenter` v2.2.10 |
| Supported HEAL version | HEAL v2.3.4 (upgrade) |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-4}

-   Data collection was interrupted when corrupted database entries left the operation mode of component agents invalid or empty, and Control Center wrote that configuration to the agents. Fixed.
-   A NullPointerException in Control Center while sending transaction data caused processing and forwarding failures to the Data Emitter for collation. Fixed.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Signal Detector v2.2.4 &amp; HEAL UI Service v2.1.6 {#heal-signal-detector-v2-2-4-heal-ui-service-v2-1-6}

Signal descriptions used static text, so on-call engineers had to open the full alert details to understand an event. This release builds each description from the actual event context in a structured format, so a signal can be assessed at a glance.

| Attribute | Details |
| --- | --- |
| Released | 12 March 2026 |
| Module(s) | `heal-signal-detector` v2.2.4, `heal-ui-service` v2.1.6 |
| Supported HEAL version | HEAL v2.3.4 |
| Known issues | See *Known Issues* below |

#### What's New {#what-s-new-4}

-   Signal descriptions are generated from the event context and include the host name, IP address, metric type, threshold, severity and current value, in the standard format HOST | METRIC | THRESHOLD | SEVERITY | VALUE. On the **Signals** page, hover over an event to see its description. The consistent format speeds up triage and supports automated alert routing.

#### Known Issues {#known-issues}

-   For closed signals, threshold information is shown as raw HTML instead of formatted text when the condition type is greater than, less than or not in between, because closed signals do not use the same template as open signals. This will be fixed in a future release.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Data Receiver v2.3.5 {#heal-data-receiver-v2-3-5}

KPI values that cannot be processed are stored in a separate error-KPI index. A NullPointerException while storing these values stopped KPI data from being published to OpenSearch. This release fixes the Data Receiver so that KPI publishing continues.

| Attribute | Details |
| --- | --- |
| Released | 11 March 2026 |
| Module(s) | `heal-data-receiver` v2.3.5 |
| Supported HEAL version | HEAL v2.3.4 (upgrade) |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-5}

-   A NullPointerException in the Data Receiver, raised while storing KPI values that failed processing in the error-KPI index, stopped KPI data from being published to OpenSearch. Fixed.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### LLM Integration Service v1.0.4 &amp; API Service v1.0.7 {#llm-integration-service-v1-0-4-api-service-v1-0-7}

This release improves the accuracy and readability of GenAI root cause analysis (RCA). RCA output now references only the events and application details relevant to the affected application, RCA can be generated on demand for historical and closed incidents, and the GenAI UI shows KPI category names instead of internal identifiers.

| Attribute | Details |
| --- | --- |
| Released | 7 March 2026 |
| Module(s) | `heal-llm-integration-service` v1.0.4, `heal-api-service` v1.0.7 |
| Supported HEAL version | HEAL v2.3.4 for both builds; the LLM Integration Service build also supports HEAL v2.3.2 (upgrade) |
| Known issues | None reported |

#### What's New {#what-s-new-5}

-   GenAI RCA references only the events and application details relevant to the affected application, so unrelated application events no longer appear in RCA details.
-   The GenAI UI shows KPI category names instead of internal IDs in events and RCA views.

#### Resolved Issues {#resolved-issues-6}

-   RCA generation relied on queue-based workflows, which limited generating or reprocessing RCA for historical or closed incidents. RCA can now be generated on demand from data in OpenSearch and the LLM service.
-   All queued LLM requests for an incident were processed, which could cause redundant processing. A configuration option now processes either all queued requests or only the latest request for an incident.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md).

### HEAL Data Aggregator v1.0.4 {#heal-data-aggregator-v1-0-4}

This release adds status-code-based collation to the HEAL Data Aggregator, improving how status-related data is aggregated and processed.

| Attribute | Details |
| --- | --- |
| Released | 5 March 2026 |
| Module(s) | `heal-data-aggregator` v1.0.4 |
| Supported HEAL version | HEAL v2.3.4, deployed on HEAL Data Aggregator v1.0.3 |
| Known issues | None reported |

#### What's New {#what-s-new-6}

-   Status-code-based collation: more reliable collection and streamlined processing of status-related data through the Data Aggregator.

To deploy this release, follow the [Data Aggregator Guide](data-aggregator-guide-introduction.md).
