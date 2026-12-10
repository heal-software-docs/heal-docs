---
title: "Stage 4 — Configure Monitoring"
description: "Users and access, thresholds and event rules, notifications and escalation, maintenance windows, and optional ITSM ticketing."
reading_time: 6
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:54:23.492Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d36c0980-c212-4d4f-a4b3-20a684e77792"
---

With agents deployed and data flowing, this stage turns raw collection into governed monitoring: who can see what, which KPI readings count as a breach and at what severity, who is told about them and how, and when planned downtime should silence them.

Most of this work happens in the HEAL Control Center, typically performed by your HEAL administrator together with a User Manager for the access steps. Follow the order below: establish users and access first, then configure thresholds and anomaly settings, then wire up notifications, and finally set maintenance windows. Steps marked optional depend on your environment.

Classic Control Center Event Rules pages can remain visible but may be dimmed and unavailable during migration, including their event toggles and Common Settings fields. Use **Control Center &gt; Monitoring &gt; Thresholds** in the New HEAL UI; open its **Anomaly Settings** tab for occurrence counts and closure settings. Follow the guides linked in steps 4 to 9 below for the scope you need. For the model behind them, see [About multi-level thresholds](mltg-about-multi-level-thresholds.md).

## Steps {#steps}

1.  **Plan roles, profiles, and application access.** [User Access Management: Introduction](user-access-management-introduction.md) — Explains the Super Admin / Admin / User Manager / User role hierarchy, the default user profiles, how assigned applications filter what each user sees across dashboards, and Keycloak internal vs LDAP/AD authentication.
2.  **Create user accounts and assign access.** [Managing Users](managing-users.md) — Step-by-step creating, editing, disabling, and deleting users in the Manage Users screen - role, profile, account, and application assignment - including the AD-integration variant where users are mapped/unmapped instead of created.
3.  *(Optional)* **Enforce the password policy.** [Password Policy](password-policy.md) — The HEAL password complexity rules and how to configure them (plus expiry and administrator password resets) via the Keycloak realm's Password policy tab.
4.  **Get oriented in the Control Center.** [Control Center Overview](control-center-overview.md) — Where to find the Control Center, which screens own threshold and anomaly configuration, and what remains on the older Control Center pages.
5.  **Decide the threshold levels each KPI needs.** [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md#levels-combine) — How the operations of Low, Warning and Critical combine, why the levels must leave a normal range that matches no level, and how Persistence and Suppression decide when violations record events.
6.  **Set the anomaly settings.** [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md) — Enable the severity levels a scope may use, set each level's persistence and suppression, and set the closing window and max data breaks that decide when an anomaly closes.
7.  **Set thresholds for each service.** [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — Scope the Monitoring Thresholds screen to an application and service, then set the levels on its Availability Based, Component Based and Transaction Based tabs.
8.  **Check how availability KPIs are monitored.** [Set the severity for availability KPIs](mltg-set-availability-severity.md) — Availability KPIs report up or down rather than a measured value, so they take a single severity instead of threshold values, and can be monitored selectively.
9.  **(Optional) Override thresholds for individual instances or attributes.** Use an override only when the service rule does not meet the metric's requirements. The per-metric Set Threshold dialog is described in [Set or remove a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md): a saved local rule replaces the complete service rule for that metric and instance, or the group attribute it covers. When the service rule is suitable, leave the metric without a saved local override.
10.  *(Optional)* **Add custom metrics for anything not collected out of the box.** [Creating Custom Metrics](creating-custom-metrics.md) — Create cron-scheduled custom KPIs from the Custom tab - component and version, metric type/category, group and discovery options, data types, aggregation operations, and collection interval.
11.  **Configure account-level notification settings.** [Account Settings](account-settings.md) — Use Classic Control Center Manage Account Settings for SMTP/SMS channels and application defaults. Check installed service versions and visible escalation labels: follow the earlier Open for long / too long section only for that screen; use the MLSE journey below for L2–L7.
12.  **Set per-user signal notification preferences.** [Signal Notifications](signal-notifications.md) — Enable the required email/SMS channel and choose the account, application, signal type/severity and granularity in My Profile. Follow the procedure matching your dropdown: earlier Immediately / Open for long labels, or [L1–L7 preferences](configuring-email-and-escalation-notifications.md). Save and reopen the same scope to confirm the selections.
13.  *(Optional)* **Review notification triggers and email templates.** [When notifications fire](signal-notifications-templates-when-notifications-fire.md) — Lists every condition that triggers a notification, all available template variables, and the full email templates for Problem, Early Warning, Info, Batch, and forensic messages, with a worked two-user scenario.
14.  *(Optional)* **Configure multi-level signal escalation.** [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md) — Use the [ordered MLSE setup and delivery check](multi-level-signal-escalation.md) to confirm deployment, database settings, channels and eligible recipients, then set L2–L7 durations in this Control Center procedure. Finish with an approved recipient/signal-scope delivery check; record delivery verification as pending if no suitable controlled event is available.
15.  **Schedule maintenance windows for planned downtime.** [Maintenance Window: Introduction](maintenance-window-introduction.md) — Create one-time and recurring (daily/weekly/monthly) scheduled maintenance windows per service from Setup &gt; Services, so readings are not evaluated and no anomaly is raised during planned maintenance. What a window does to an anomaly that is already open is covered in [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md).
16.  *(Optional)* **Keep critical KPIs alerting during maintenance.** [Excluding or Including KPIs from Maintenance](excluding-or-including-kpis-from-maintenance.md) — Exclude selected KPIs from maintenance so HEAL keeps evaluating them, and their anomalies keep opening and closing normally, even while their instance or service is in a maintenance window.
17.  *(Optional)* **Connect your ITSM tool via the Unified Ticketing Plugin.** [Unified Ticketing Plugin (UTP) Overview](utp-overview.md) — What UTP does - turning correlated signals into created-and-updated tickets in BMC, ServiceNow, CA Service Desk, ManageEngine, PagerDuty, or SMAX - what you control (whitelisting, suppression, field mapping), and where the per-provider setup guides live.

## Go deeper {#go-deeper}

-   [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) — Which screen and which scope owns each threshold and anomaly setting, and how account, application, service and instance values are inherited.
-   [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md) — What happens after a threshold is breached: one anomaly per continuous breach, updated in place as severity moves up or down, and every way it can close.
-   [KPI Details For Instances](kpi-details-for-instances/index.md) — Also covers editing KPI metric details (map/unmap, producer, collection interval) and group values per instance.
-   [Managing Metrics](managing-metrics/index.md) — Standard metric filtering plus creating, viewing, and managing custom and computed metrics.
-   [Request Configuration](request-configuration/index.md) — Tuning transaction request rules and request classification for discovered requests.
-   [Maintenance Window](maintenance-window/index.md) — Includes setting ad hoc (emergency, instance-level) and past maintenance windows.
-   [Notification Channels](notification-channels/index.md) — Channel-specific notes for email, SMS, and WhatsApp notification availability.
-   [Unified Ticketing Plugin (UTP)](unified-ticketing-plugin/index.md) — Per-tool capability pages for each supported ITSM integration.
-   [Configuration Watch](configuration-watch-x/index.md) — Tracking property/file/query configuration changes across instances and comparing snapshots.
-   [Security &amp; Access](security-and-access/index.md) — Keycloak Administration Console, session restriction, and HEAL UI security hardening.
-   [Administration Guide](administration/index.md) — The full admin reference beyond this stage: agents, data collection, ConfigWatch/FileWatch, forensics, audit trail, and module health.

Previous: [Stage 3 — Onboard Applications and Agents](onboarding-stage-3-onboard-applications-and-agents.md) · Next: [Stage 5 — Operate and Optimize](onboarding-stage-5-operate-and-optimize.md) · Up: [HEAL Onboarding Overview](onboarding-overview.md)
