---
title: "Current-Day Report Reference"
description: "Reference for reports that can cover the current day."
reading_time: 2
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:35.982Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "61598a39-dfab-4478-bd8e-d1d6c714a18e"
---

**Classic HEAL UI** · Available reports and schedules depend on your deployment and permissions; email delivery requires configured mail settings.

These report definitions can cover the current day when available to the signed-in user. Availability and required parameters vary by release, entitlement, deployment, and permissions.

## Current-Day Reports {#current-day-reports}

-   HEAL Configuration
-   HEAL User Activity
-   HEAL User Details
-   Collection Interval Audit
-   Threshold Change
-   Application Health Minutely

### <span id="rt-heal-configuration"></span>HEAL Configuration {#heal-configuration}

Tracks configuration changes the user has made. Shows instance and service-level status of completed operations.

-   **Last Modified On.** Date and time of the modification.
-   **Application.** Linked application.
-   **Service.** Linked service.
-   **Instance.** Instance name. Shows NA when the change was made at service level.
-   **User Name.** Who performed the change.
-   **Operation.** CREATE, UPDATE, or DELETE.

![HEAL Configuration report sample](https://docs.healsoftware.ai/v2.4.2/assets/media/id_94f82bb2b1_e32102f413d1-r1.png)

### <span id="rt-heal-user-activity"></span>HEAL User Activity {#heal-user-activity}

Login, logout, and password changes by users (excluding the built-in admin account).

-   **User Name.** Who performed the activity.
-   **Status.** Active or inactive.
-   **Last Login Time.** Most recent login timestamp.
-   **Last Modified On.** When the user record was last updated.
-   **Actions Performed.** Login or logout.

![HEAL User Activity report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_db4a8b30fa_66ca48a21bea-r1.png)

#### HEAL User Activity report with User IP {#heal-user-activity-report-with-user-ip}

![HEAL User Activity report with User IP](https://docs.healsoftware.ai/v2.4.2/assets/media/id_08eaf1cf62_6f1341cf8975-r1.png)

The optional User IP column contains personal and security-audit data. Enable it only through approved administration, and limit access and retention according to policy.

### <span id="rt-heal-user-details"></span>HEAL User Details {#heal-user-details}

-   **User Name.** Who is performing the activity.
-   **Email Address.** Registered email.
-   **Contact.** Phone or contact details.
-   **Status.** Active or inactive.
-   **Last Login Time.** Most recent login.
-   **Created Time.** When the account was created.
-   **Assigned Application.** Applications the user has access to.

![HEAL User Details report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_d05e2618a4_ba10834208ee-r1.png)

### <span id="rt-collection-interval-audit"></span>Collection Interval Audit {#collection-interval-audit}

Tracks changes to the KPI collection interval at the instance level.

-   **Last Modified On.** When the interval was changed.
-   **App Name, Service Name, Instance Name.** Where the KPI is monitored.
-   **KPI Name.** Affected KPIs.
-   **Action.** Type of operation, e.g. update.
-   **New Collection Interval (min) / Old Collection Interval (min).** Before and after values.
-   **User.** Who made the change.

![Collection Interval Audit report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_57c57851c3_53a8bdfd5d41.jpg)

### <span id="rt-threshold-change"></span>Threshold Change {#threshold-change}

Tracks changes to KPI thresholds at the instance level.

-   **Last Modified On.** When the threshold was changed.
-   **Layer, Instance.** Where the KPI lives.
-   **KPI / KPI Attribute.** Which KPI and which sub-attribute.
-   **Old Threshold / New Threshold.** Before and after values.

![Threshold Change report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_a7ee55a2eb_9c366a56b303.jpg)

### <span id="rt-application-health-minutely"></span>Application Health Minutely {#application-health-minutely}

Minute-level data for selected KPIs at the instance level (excluding ConfigWatch and FileWatch).

-   **Date.** Timestamp of the data point.
-   **Layer, Instance, Host Address.** Where the metric came from.
-   **KPI Name, Attribute Name, KPI Unit, Value.** Metric details.

![Application Health Minutely report](https://docs.healsoftware.ai/v2.4.2/assets/media/id_ad5274ca55_c4c372d294e1-r1.png)

**Day-end reports.** The reports below are only available after the day they cover has ended.
