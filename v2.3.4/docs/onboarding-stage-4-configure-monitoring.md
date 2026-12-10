---
title: "Stage 4 — Configure Monitoring"
description: "Users and access, thresholds and event rules, notifications and escalation, maintenance windows, and optional ITSM ticketing."
reading_time: 4
updated: "Aug 12, 2026"
updated_iso: "2026-08-12T12:21:01.205Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "7d0291bb-e988-4335-a498-52d8e01bfd4a"
---

With agents deployed and data flowing, this stage turns raw collection into governed monitoring: who can see what, which KPI breaches become events, who is told about them and how, and when planned downtime should silence them.

Most of this work happens in the HEAL Control Center, typically performed by your HEAL administrator together with a User Manager for the access steps. Follow the order below: establish users and access first, then tune thresholds and event rules, then wire up notifications, and finally set maintenance windows. Steps marked optional depend on your environment.

## Steps {#steps}

1.  **Plan roles, profiles, and application access.** [User Access Management: Introduction](user-access-management-introduction.md) — Explains the Super Admin / Admin / User Manager / User role hierarchy, the default user profiles, how assigned applications filter what each user sees across dashboards, and Keycloak internal vs LDAP/AD authentication.
2.  **Create user accounts and assign access.** [Managing Users](managing-users.md) — Step-by-step creating, editing, disabling, and deleting users in the Manage Users screen - role, profile, account, and application assignment - including the AD-integration variant where users are mapped/unmapped instead of created.
3.  *(Optional)* **Enforce the password policy.** [Password Policy](password-policy.md) — The HEAL password complexity rules and how to configure them (plus expiry and administrator password resets) via the Keycloak realm's Password policy tab.
4.  **Set warning and critical alert thresholds.** [Alert Configuration](administration-alert-configuration.md) — Quick step-by-step for setting per-KPI Warning and Critical threshold values via Bulk Actions &gt; Edit Host/Component &gt; Threshold Values, with example values and troubleshooting for missing or noisy alerts.
5.  **Enable availability-based event rules.** [Availability-Based Event Rules](availability-based-event-rules.md) — Turn Generate Events and Mark as Severe on or off per availability KPI (binary 0/1 values, so no threshold needed), with bulk actions and filtering across a service's KPIs.
6.  **Configure threshold-based event rules and common settings.** [Threshold-Based Event Rules &amp; Common Settings](threshold-based-event-rules-and-common-settings.md) — Define Safe Operating Range events per behavior KPI - cluster vs any-instance level, user-defined vs system-generated SOR, operators and values - plus the shared persistence/suppression settings and the consul signal-close-window update.
7.  **Override thresholds for individual instances.** [Setting KPI Thresholds](setting-kpi-thresholds.md) — Set or delete thresholds on group and non-group KPIs (or single group-KPI attributes) per instance; instance-level values take priority over service-level ones.
8.  **Tune persistence and suppression per instance.** [KPI Persistence &amp; Suppression](kpi-persistence-and-suppression.md) — Set instance-level persistence and suppression per KPI or group-KPI attribute, with the fallback rules HEAL uses when instance-level values are absent or thresholds are deleted.
9.  *(Optional)* **Add custom metrics for anything not collected out of the box.** [Creating Custom Metrics](creating-custom-metrics.md) — Create cron-scheduled custom KPIs from the Custom tab - component and version, metric type/category, group and discovery options, data types, aggregation operations, and collection interval.
10.  **Configure account-level notification settings.** [Account Settings](account-settings.md) — The Manage Account Settings screen: SMTP mail-server and SMS-gateway connections, the global signal escalation timers (Open for long / too long), and default per-application notification preferences.
11.  **Set per-user signal notification preferences.** [Signal Notifications](signal-notifications.md) — How each user enables email/SMS in My Profile, adds recipients, and picks per-application preferences (Immediately / If Open for long / too long / Off) per signal type, with granularity levels, reminder behavior, and forensic-notification options.
12.  *(Optional)* **Review notification triggers and email templates.** [When notifications fire](signal-notifications-templates-when-notifications-fire.md) — Lists every condition that triggers a notification, all available template variables, and the full email templates for Problem, Early Warning, Info, Batch, and forensic messages, with a worked two-user scenario.
13.  *(Optional)* **Configure multi-level signal escalation.** [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md) — Set the L2-L7 escalation durations under Manage Account Settings &gt; Escalation Settings (L1 is always immediate) and understand the sequential level-by-level notification flow; requires the escalation build to be deployed.
14.  **Schedule maintenance windows for planned downtime.** [Maintenance Window: Introduction](maintenance-window-introduction.md) — Create one-time and recurring (daily/weekly/monthly) scheduled maintenance windows per service from Setup &gt; Services, so events are not raised during planned maintenance.
15.  *(Optional)* **Keep critical KPIs alerting during maintenance.** [Excluding or Including KPIs from Maintenance](excluding-or-including-kpis-from-maintenance.md) — Exclude selected KPIs from maintenance so they keep generating events and signals even while their instance or service is in a maintenance window.
16.  *(Optional)* **Connect your ITSM tool via the Unified Ticketing Plugin.** [Unified Ticketing Plugin (UTP) Overview](utp-overview.md) — What UTP does - turning correlated signals into created-and-updated tickets in BMC, ServiceNow, CA Service Desk, ManageEngine, PagerDuty, or SMAX - what you control (whitelisting, suppression, field mapping), and where the per-provider setup guides live.

## Go deeper {#go-deeper}

-   [KPI Details For Instances](kpi-details-for-instances/index.md) — Also covers editing KPI metric details (map/unmap, producer, collection interval) and group values per instance.
-   [Managing Metrics](managing-metrics/index.md) — Standard metric filtering plus creating, viewing, and managing custom and computed metrics.
-   [Request Configuration](request-configuration/index.md) — Tuning transaction request rules and request classification for discovered requests.
-   [Maintenance Window](maintenance-window/index.md) — Includes setting ad hoc (emergency, instance-level) and past maintenance windows.
-   [Notification Channels](notification-channels/index.md) — Channel-specific notes for email, SMS, and WhatsApp notification availability.
-   [Unified Ticketing Plugin (UTP)](unified-ticketing-plugin/index.md) — Per-tool capability pages for each supported ITSM integration.
-   [Configuration Watch](configuration-watch-x/index.md) — Tracking property/file/query configuration changes across instances and comparing snapshots.
-   [Security &amp; Access](security-and-access/index.md) — Keycloak Administration Console, session restriction, and HEAL UI security hardening.
-   [Control Center Administration Guide](control-center-administration-guide/index.md) — The full admin reference beyond this stage: agents, data collection, ConfigWatch/FileWatch, forensics, audit trail, and module health.

Previous: [Stage 3 — Onboard Applications and Agents](onboarding-stage-3-onboard-applications-and-agents.md) · Next: [Stage 5 — Operate and Optimize](onboarding-stage-5-operate-and-optimize.md) · Up: [HEAL Onboarding Overview](onboarding-overview.md)
