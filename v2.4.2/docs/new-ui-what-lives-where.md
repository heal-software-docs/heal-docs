---
title: "Find a task during the HEAL UI transition"
description: "Find documented user and administrator tasks across New HEAL UI, Classic HEAL UI and Classic Control Center."
reading_time: 8
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T06:00:51.204Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3dce61e5-47a7-43ab-92a9-3978294d56cf"
---

Start with the task you need to complete. HEAL is moving toward one interface, and a deployment can still require New HEAL UI, Classic HEAL UI and Classic Control Center for different steps. Keep the same account, application, service and time range when switching screens.

[Identify your HEAL interface](identify-heal-interface.md) first, or follow [Touring the New HEAL UI](heal-ui-2-x-guide.md).

## How to use this task finder {#how-to-use-this-task-finder}

The addresses for the new HEAL UI, the classic HEAL UI and the classic Control Center are listed in [Access the HEAL UI](accessing-heal-ui.md).

The routes below describe the available documentation. Feature availability depends on your HEAL version, configuration and access. The documentation version selector does not select an interface. Check each procedure’s prerequisites; an undocumented route does not mean a feature is unavailable.

## Daily monitoring and investigation {#daily-monitoring-and-investigation}

| Task / procedure | Documented interface | Where to start |
| --- | --- | --- |
| [Identify the interface and set your context](identify-heal-interface.md) | Shared concepts / reference | Compare your screen with the layout examples, then choose the task procedure. |
| [Assess application health](application-health-across-interfaces.md) | New HEAL UI / Classic HEAL UI | HEAL: Observability → Applications; classic HEAL: Services → application pod. |
| [Inspect services and KPI readings](viewing-service-details-what-you-can-do-here.md) | Classic HEAL UI | Classic HEAL: Services → application → Application Summary → service → Service Details. |
| [Investigate a transaction](user-guide-transaction-monitoring.md) | New HEAL UI / Classic HEAL UI / External tool | HEAL: Observability → Transaction Monitoring; classic HEAL: Service Details → workload metric; external: configured Grafana/Jaeger. |
| [Investigate incidents and signals](incidents-and-signals-across-interfaces.md) | New HEAL UI / Classic HEAL UI | HEAL: Incidents → Incident ID; classic HEAL: Signals → signal ID or Info Signals event list. |
| [Review incident details](incident-details.md) | New HEAL UI | HEAL left navigation: Incidents → Application → optional Service, Type, Status and Severity filters → date range → Incident ID. |
| [Follow event correlation and root-cause evidence](event-correlation.md) | New HEAL UI | Open the incident (Incidents → Incident ID). The Event Graph, the Root Cause section and the Root Cause Walk are on the incident page; see also [Root Cause Analysis](root-cause-analysis.md). |
| [Inspect historical capacity in the classic heat map](viewing-capacity-heat-map.md) | Classic HEAL UI | Classic HEAL: Application Summary → View Capacity Heat Map. |
| [Inspect capacity trends](viewing-capacity-trend.md) | New HEAL UI | HEAL left navigation: Ai Analysis → Capacity Trend → select Application, Application Service, Duration and service. |
| [Generate a capacity forecast](generating-capacity-forecast.md) | New HEAL UI | HEAL left navigation: Ai Analysis → Capacity Forecasting → select application and growth inputs. |
| [Set the investigation time range](setting-date-and-time.md) | Classic HEAL UI / New HEAL UI | Classic HEAL: timestamp in the top-right. HEAL left navigation: duration picker with Quick Ranges, Recent Ranges and Calendar. |
| [Open Control Center, Keycloak or a Grafana dashboard inside HEAL](opening-external-dashboards.md) | New HEAL UI | HEAL left navigation: **External Dashboard** (a box with an arrow), then the entry. An administrator adds the entries; see [Configure External Dashboards](configure-external-dashboards.md). |
| [Manage personal notification preferences](signal-notifications.md) | Classic HEAL UI / Classic Control Center | User icon &gt; My Profile &gt; Signal Notifications; use the profile screen documented for your deployment. |
| [Inspect configuration and file changes](viewing-configwatch-filewatch-data.md) | Classic HEAL UI | Classic HEAL: Services → application → Application Summary → service → Service Details. Open the relevant ConfigWatch or FileWatch category; use the procedure below for history, comparison, search or export. |
| [Generate or schedule reports](reports-tab-overview.md) | Classic HEAL UI | Classic HEAL: Reports in the top navigation → Generate, or manage the available generated reports and schedules. |
| [Explore ML insights](viewing-mle-insights-dashboard.md) | Classic HEAL UI | Classic HEAL: ML Insights in the top navigation → select application, service and instances → Apply. |
| [Explore tracing data in Grafana](jim-data-in-grafana.md) | External tool | Configured Grafana: Explore → Jaeger data source → Search → Run query → Trace ID. |
| [Access HEAL on mobile](heal-mobile-application.md) | External tool | Open the approved HEAL companion Android app and connect to the configured HEAL mobile endpoint. |

## Administration and configuration {#administration-and-configuration}

| Task / procedure | Documented interface | Where to start |
| --- | --- | --- |
| [Create and manage accounts](control-center-administration-guide-account.md) | New HEAL UI | Control Center &gt; System Settings &gt; Accounts. |
| [Manage users and application access](managing-users.md) | Classic Control Center | Admin &gt; Users; select the intended account, user, role and profile. |
| [Manage account settings and delivery gateways](account-settings.md) | Classic Control Center | Admin &gt; Account &gt; Accounts &gt; Manage Account Settings; use License for license details. |
| [Configure applications](managing-applications.md) | New HEAL UI | Control Center &gt; Topology &gt; Applications &gt; Application &gt; List or Add. |
| [Configure services and their mapping](managing-services.md) | New HEAL UI | Control Center &gt; Topology &gt; Services &gt; List or Add. |
| [Connect services in the topology](managing-connections.md) | New HEAL UI | Control Center &gt; Topology &gt; Connections. |
| [Configure agents and data collection](configuring-agents.md) | Classic Control Center | Setup &gt; Topology &gt; Agents. |
| [Configure thresholds and anomaly settings](mltg-about-multi-level-thresholds.md#tasks) | New HEAL UI | Control Center &gt; Monitoring &gt; Thresholds for service rules; Topology &gt; Services &gt; Component Instances &gt; Metric Details &gt; Set Threshold for an instance metric. |
| [Change metric collection details](editing-kpi-metric-details.md) | New HEAL UI / Classic Control Center | Thresholds: new HEAL UI &gt; Control Center &gt; Topology &gt; Services &gt; Component Instances &gt; Metric Details. Collection: Classic Control Center &gt; Setup &gt; Monitoring &gt; Services &gt; Configuration &gt; Instances. |
| [Configure group attributes](editing-group-values.md) | New HEAL UI / Classic Control Center | Thresholds: new HEAL UI &gt; Control Center &gt; Topology &gt; Services &gt; Component Instances &gt; Metric Details. Collection: Classic Control Center &gt; Setup &gt; Monitoring &gt; Services &gt; Configuration &gt; Instances. |
| [Configure signal escalation](configuring-signal-escalation-control-center.md) | Classic Control Center | Admin &gt; Account &gt; Accounts &gt; Manage Account Settings &gt; Escalation Settings. |
| [Configure change monitoring](administration-configwatch-configuration.md) | Classic Control Center | Setup &gt; Monitoring &gt; Services &gt; service &gt; Configuration &gt; Instances &gt; Edit Host or Edit Component &gt; Group Values. |
| [Plan maintenance and understand anomaly behavior](maintenance-windows-and-anomalies.md) | Shared concepts / reference | Shared reference for maintenance effects; use the linked scheduled or ad hoc maintenance procedure to configure a window. |

## More tasks {#more-tasks}

The User Guide also groups configuration and file-change investigation, ML insights, external dashboards and mobile access by task. The Administration Guide groups discovery, agents, user access, notification templates, forensics, operations and security. Each procedure identifies its documented interface or external tool.

## Documentation scope {#documentation-scope}

Feature availability and saved-rule behavior depend on your HEAL version and configuration. Follow each procedure’s prerequisites.

Capacity forecasting requires baseline data. The Gen AI assistant is optional. Incident Details covers the closed Early Warning layout; open-incident and Problem layouts are not covered here. For mobile severity, use the labels shown in your installed app.

## When your screen differs {#when-your-screen-differs}

1.  Check your account, assigned permissions and installed product build with your administrator.
2.  Match the navigation to the interface examples. A Control Center opened inside the new UI can still require a classic screen for a particular task.
3.  Follow the documented route and preserve your investigation context when switching interfaces. Do not assume similarly named views are equivalent.

## Threshold configuration and classic handoffs {#threshold-configuration-and-classic-handoffs}

The detailed reference below provides configuration guidance and screenshots. Follow the build prerequisites in each procedure; the controls on screen do not by themselves confirm how a saved rule will behave.

HEAL provides a classic tabbed interface and the new HEAL UI with left navigation. This page maps configuration and operational tasks to their screens so you can open the right view before you start. For account, topology and threshold navigation, see [Control Center Overview](control-center-overview.md).

Open the new UI at `https://<HEAL_IP>:9998/heal-ui/` and log in with your HEAL credentials. The new UI includes the new Control Center. Features that have not moved yet are still in the classic HEAL UI at `https://<HEAL_IP>:9998/heal-ui-service/` and the classic Control Center at `https://<HEAL_IP>:9998/heal-controlcenter/`. For a walkthrough of the workspace itself, see [Touring the New HEAL UI](heal-ui-2-x-guide.md).

## Control Center configuration {#control-center-configuration}

| Task | Location | Guide |
| --- | --- | --- |
| Create accounts and configure account severity and closure settings | Control Center &gt; **System Settings &gt; Accounts** | [Managing Accounts](control-center-administration-guide-account.md) |
| Create applications and configure application anomaly settings | Control Center &gt; **Topology &gt; Applications** | [Managing Applications](managing-applications.md) |
| Create services and verify their application mapping | Control Center &gt; **Topology &gt; Services** | [Managing Services](managing-services.md) |
| Create connections between services | Control Center &gt; **Topology &gt; Connections** | [Managing Connections](managing-connections.md) |
| Configure service thresholds and anomaly settings | **Control Center &gt; Monitoring &gt; Thresholds &gt; Component Based** for numeric component and host KPI rules. Configure the service's **clusters** and **instances** rows independently; use the other threshold tabs for availability, transactions and service anomaly settings. | [Set KPI thresholds for a service](mltg-set-service-thresholds.md) |
| Configure a metric override or group-KPI attribute thresholds | **Control Center &gt; Topology &gt; Services &gt; service Actions &gt; Component Instances &gt; instance Actions &gt; Metric Details &gt; metric Actions &gt; Set Threshold**. Choose the host or component Metric Details entry, select the particular host or component in **Instance**, then open the intended metric Actions menu and choose **Set Threshold**. A saved local rule replaces the service rule only for its selected metric or group attribute. | [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md) |

A saved metric-level threshold overrides the applicable service rule for that metric. Without a saved override, the applicable service rule is inherited. For a group KPI, configure the attributes you intend to monitor and verify each attribute’s saved values. Follow [Set thresholds for group KPI attributes](mltg-set-group-kpi-thresholds.md) for the scope selectors and save-and-verify steps.

![Account settings with Anomaly Severity Levels: Critical, Warning, Low](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-09.png)

![Control Center > Topology: applications, services and connections](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-10.png)

![Monitoring > Thresholds with the Availability, Component, Transaction Based and Anomaly Settings tabs](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-17.png)

## Related administration tasks {#related-administration-tasks}

-   **Maintenance windows** — open Set Maintenance on the Setup Services page. See [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md).
-   **Collection-interval edits** — see [Editing KPI Metric Details](editing-kpi-metric-details.md).
-   **Mail server, SMS gateway, license and account preferences** — see [Account Settings](account-settings.md).
-   **ConfigWatch and Signal Notification configuration** — see [ConfigWatch Configuration](administration-configwatch-configuration.md) and [Signal Notifications](signal-notifications.md).

![Set Maintenance on the Setup Services page](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-04.png)

## Documented classic investigation routes {#documented-classic-investigation-routes}

-   **KPI and metric charts** — inspect readings in the classic HEAL UI. Read the chart's own Low/Warning/Critical legend and the saved rule; the illustrated v2.4.1 charts show breach markers without numeric threshold bands. Chart viewing is separate from component/instance threshold configuration in Control Center.
-   **Signals** — read Low, Warning and Critical severity separately from Type and Status. Signal severity follows the latest recorded violating event and can lag raw readings during Suppression. Upgraded and Downgraded describe transitions between Early Warning and Problem; see [Signal Severity, Status &amp; Filters](navigating-signal-tab-signal-severity.md).

![Signals tab showing the new Low / Warning / Critical severity and per-KPI anomaly count](https://docs.healsoftware.ai/v2.4.2/assets/media/mltui-31.png)

**Documented chart limitation:** The existing v2.4.1 guidance describes charts without numeric threshold bands. Confirm the installed build before assuming whether band visualization is available.

## Reading what the thresholds produce {#reading-what-the-thresholds-produce}

A violation records an event when its level becomes eligible under Persistence or Suppression. The first eligible event opens an anomaly if none is open for the evaluation; later events update the same anomaly until it closes. The continuing breach therefore avoids creating another anomaly at each suppression cycle. When enabled cluster and instance rules each meet their count conditions, the same KPI can contribute separate anomalies. Follow each evaluation's readings and Timeline; see [Reading an Anomaly](reading-an-anomaly.md).

Next

-   [About multi-level thresholds](mltg-about-multi-level-thresholds.md) — the three levels and how severity is chosen.
-   [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — the configuration procedure and verification steps.
-   [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md) — the lifecycle behind the timeline.
