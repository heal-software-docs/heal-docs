---
title: "Stage 5 — Operate and Optimize"
description: "Hand daily operations to your teams, keep the platform healthy, automate recurring reports, and know where to go when something breaks."
reading_time: 5
updated: "Nov 3, 2026"
updated_iso: "2026-11-03T06:18:42.622Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d54097a0-021f-4948-b231-d672c32b5f7f"
---

With HEAL installed, configured and validated, this stage moves the platform into steady state: application and SRE teams use HEAL every day while the admin team keeps the platform itself healthy.

Start with the tasks for your role. Operators review application health and investigate incidents or transactions. Application owners also review capacity and reports. Platform administrators own agents, self-monitoring, backups and roll-up.

-   **Health and KPI investigation:** use [Application health across interfaces](application-health-across-interfaces.md) to choose the New HEAL UI or classic entry point.
-   **Incident investigation:** use [Incidents and signals across interfaces](incidents-and-signals-across-interfaces.md); the classic Signals and Root Cause Walk procedures below apply when those views are available.
-   **Slow or failed requests:** use [Investigate a transaction](user-guide-transaction-monitoring.md) for captured traces or the classic Request Dashboard.
-   **Planning:** use [Capacity Trend](viewing-capacity-trend.md) before [Capacity Forecasting](generating-capacity-forecast.md), or follow the Reports procedure below.

Keep the account, application, service, time range and time zone consistent as you move between views. For the handoff, confirm that each operator can open an assigned application and follow one available investigation path.

## Steps {#steps}

1.  **Hand daily operations to your teams with a tour of the HEAL UI.** [Touring the New HEAL UI](heal-ui-2-x-guide.md) — Tours the pod-based, left-navigation workspace: signing in, the color-coded application-pod wall, status counts, and the key controls on each screen.
2.  **Make the Application Health dashboard the daily starting point.** [Viewing Application Health](viewing-application-health.md) — Explains how to read the default Application Health dashboard — pod colors, problem/early-warning/batch counts, maintenance state — and drill into an Application Summary.
3.  **Drill into one application with the Application Summary.** [Application Summary](application-summary.md) — The drill-down from the Application Health dashboard: the Service Dependency Map with event capsules, active problems and early warnings, inbound and outbound transactions, and capacity heat map and forecast.
4.  **Teach operators to triage signals instead of raw metrics.** [Signals &amp; Events](user-guide-signals-events.md) — Defines events vs signals, how HEAL rolls thousands of KPI readings into a short list of actionable alerts, and the day-to-day Signals-tab workflow including comparing configuration-change evidence with the signal time window.
5.  **Investigate incidents with the Root Cause Walk.** [Using the Root Cause Walk](using-the-root-cause-walk.md) — Opens a signal's Root Cause Walk to trace the path from the impacted service to the most likely root-cause service, read symptoms and impact, and take corrective action.
6.  **Set up recurring reports for stakeholders.** [Generate, Schedule &amp; Manage Reports](reports-tab-overview.md) — Generate reports on demand from the Reports tab, download or email them, and schedule automatic runs in PDF, CSV, XLS, or HTML.
7.  **Monitor the HEAL platform itself via self-monitoring.** [Viewing HEAL Platform Health](heal-health-kpis.md) — Uses the dedicated self-monitoring account and HEAL Health KPIs to confirm agents are delivering data, the detection pipeline is keeping up, and notifications are going out.
8.  **Watch and threshold the HEAL modules themselves.** [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — HEAL’s own modules are services in the self-monitoring account: view their KPIs in the Control Center and set service- or instance-level thresholds on them like any other service.
9.  **Operate agents day to day from the Control Center.** [Agent Status](agent-status.md) — Checks each agent’s status and runs AgentOperationCmds (start, stop, restart) from the Control Center UI only — the supervisor validates start/stop/restart of component, log-forwarder, PS, and LogScan agents via its agentTracker.json cache; never act on agents from the backend.
10.  *(Optional)* **Handle emergency downtime with ad hoc maintenance.** [Setting an Ad Hoc Maintenance Window](setting-an-ad-hoc-maintenance-window.md) — Put specific instances into immediate maintenance (15 minutes to 24 hours), and mark missed windows as past maintenance so baselines drop for that period.
11.  *(Optional)* **Automate agent lifecycle work at scale with the Agent Maintenance Tool.** [Agent Maintenance Tool: Introduction](agent-maintenance-tool-guide-introduction.md) — Introduces the supervisor-driven tool that automates agent install, configuration updates, upgrade, and rollback, with its architecture, package format, and command process.
12.  *(Optional)* **Back up trace data with OpenSearch snapshots.** [Jaeger Trace Snapshot and Restore through NFS Mount](os-snapshot-and-restore-through-nfs-mount.md) — Reindexes hourly Jaeger trace indices into consolidated daily ones, then snapshots and restores them between OpenSearch clusters over a shared NFS mount.
13.  **Understand how roll-up keeps KPI data volumes in check.** [Roll-Up Data Guide: Overview](roll-up-data-guide-overview.md) — Explains how the scheduler service and job executor aggregate Heal\_Collated\_KPI data into hourly/daily roll-ups to reduce storage use and processing load.
14.  *(Optional)* **Automate report generation and email delivery.** Automated Report Generation (sign-in required) — Database entries plus Quartz cron expressions to schedule application-wise reports for automatic generation and email delivery to configured recipients.
15.  *(Optional)* **Schedule the Alert Analysis Summary Report to review alert volumes.** Configuring Alert Analysis Summary Report (sign-in required) — Sets up ReportArray.sh as a daily cron job on the OpenSearch host to generate the Alert Analysis Summary Report.
16.  **Grow AIOps adoption by understanding how detection works.** [How HEAL AIOps Detection Works](aiops-how-detection-works.md) — End-to-end explanation of the ML pipeline — the Event Detector baselines each KPI and the Signal Detector correlates anomalies into the Signals on the Incidents page — plus how baselines are trained.
17.  **Route problems through the symptom-based troubleshooting lookup.** [Troubleshooting Overview](reference-troubleshooting-overview.md) — A what's-wrong quick-lookup table that maps each symptom to the right troubleshooting category, plus walkthroughs of the most common issues such as no data after a fresh install.
18.  **Know how to engage HEAL support when self-service is not enough.** [Getting Help](getting-help.md) — Self-service-first checklist, the support contact (support@healsoftware.ai), and exactly which version, environment, and incident details to include in a request.

## Go deeper {#go-deeper}

-   [Navigation &amp; Preferences](navigation/index.md) — Date/time ranges, time zones and profile preferences; follow the interface named in each procedure.
-   [Incidents, Signals &amp; Root Cause](signals-tab/index.md) — New HEAL UI incidents and classic signal reports, with the investigation path for each layout.
-   Deeper monitoring views — [transactions](user-guide-transaction-monitoring.md), [batch jobs](batch-job-monitoring.md), the [mobile app dashboard](mobile-applications-monitoring.md), [forensics](viewing-forensics.md), and [ConfigWatch/FileWatch data](viewing-configwatch-filewatch-data.md) — filed under the Services, Signals and Dashboards sections.
-   [Reports &amp; ML Insights](reports-tab/index.md) — Report procedures and field references, plus ML Insights workflows.
-   [Agent Maintenance Tool Guide](agent-maintenance-tool-guide/index.md) — Full command reference: install, configure, upgrade, uninstall, and multi-command files.
-   Optimize Configuration (sign-in required) — More steady-state tuning: Daily Data Collection Report, threshold audit reports, user activity report, timezone and certificate updates.
-   [Roll-Up Data Guide](roll-up-data-guide/index.md) — Roll-up job and UI data standards, database changes and queries, and Consul tuning keys.
-   [Common Issues &amp; Symptom Lookup](common-issues/index.md) — Per-area troubleshooting: agent, UI/dashboard, AIOps, and general issues.
-   [Diagnostic Script](diagnostic-script/index.md) — How to prepare, configure, and run the HEAL diagnostic script and interpret its output bundle before contacting support.
-   [HEAL AIOps](heal-aiops/index.md) — Per-capability explainers: anomaly detection, early warning, event correlation, RCA, solution recommendation, Gen AI assistant, and the AIOps FAQ.

Previous: [Stage 4 — Configure Monitoring](onboarding-stage-4-configure-monitoring.md) · Up: [HEAL Onboarding Overview](onboarding-overview.md)
