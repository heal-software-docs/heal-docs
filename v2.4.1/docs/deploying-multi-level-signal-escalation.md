---
title: "Deploying Multi-Level Signal Escalation"
description: "Deploy the escalation build and run its database migration."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:30.362Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fe482e8a-205e-48be-866c-9760e9c98461"
---

> **Scope:** This guide covers deploying the Multi-Level Signal Escalation build and running its database migration. After deployment, complete the [database configuration](signal-escalation-database-configuration.md) and the [Control Center configuration](configuring-signal-escalation-control-center.md). For what the feature does, see the [Multi-Level Signal Escalation](multi-level-signal-escalation.md) overview.

## Confirm the deployment package before starting {#confirm-the-deployment-package-before-starting}

This is a platform-operator task. Obtain the release-approved migration files and compatible builds for all five services listed below, confirm the current installation and migration state, and arrange a backup and reviewed rollback procedure. The list below is not a substitute for the release package's supported upgrade path; do not choose unrelated latest service builds independently.

Record the target environment and account scope for the subsequent configuration. An account administrator configuring durations or a user changing preferences should ask the platform operator to confirm these prerequisites, rather than run the migration themselves.

## 1\. Copy the database migration files {#1-copy-the-database-migration-files}

Copy the following SQL migration files to the primary node under:

```
/<Install_Path>/Appsone_Service/migrate-db/appsone
```

**Migration files:**

```
20260619051632-add-june-end-mst-sub-type.down.sql
20260619051632-add-june-end-mst-sub-type.up.sql
20260707105622-add-transaction-url-patterns-table.down.sql
20260707105622-add-transaction-url-patterns-table.up.sql
20260709114944-alter-insert-jul-end-data.down.sql
20260709114944-alter-insert-jul-end-data.up.sql
```

## 2\. Execute the database migration {#2-execute-the-database-migration}

Run the following command from the `migrate-db` directory:

```bash
env 'MIGRATION-DIR=./appsone' SUBNAME=//<mysql_ip>:3307/appsone username=<username> password='<password>' java -jar migrate-db.jar --migrate
```

> **Important:** Ensure the migration completes successfully before proceeding.

## 3\. Deploy the latest builds {#3-deploy-the-latest-builds}

Deploy the latest builds for the following services:

-   `heal-ui-service`
-   `heal-controlcenter`
-   `heal-notification-processor`
-   `heal-redis-service`
-   `heal-signal-detector`

<div class="admonition info"><p class="admonition-title">NOTE:</p><p><span style="color:rgb(51, 65, 85);letter-spacing:-0.17px;background-color:rgb(255, 255, 255)">To deploy the above builds, refer to </span><a href="../deploying-a-patch-for-heal-module/" style="--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 / .5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: ;letter-spacing:-0.17px;background-color:rgb(255, 255, 255)" target="_blank" rel="noopener noreferrer">Deploying a Patch for HEAL Module</a><span style="background-color:rgb(255, 255, 255)">.&nbsp;</span></p></div>

## 4\. Verify service status {#4-verify-service-status}

After deployment, verify that all the above services are running successfully.

Record the installed builds and migration result, then confirm that the intended account exposes the expected escalation settings and level records. Service health alone does not verify recipient eligibility or email/SMS delivery. Hand over to [Multi-Level Signal Escalation](multi-level-signal-escalation.md) to complete database settings, channels, durations, user preferences and an approved delivery check.

---

*Next steps:* [Configure the database](signal-escalation-database-configuration.md) (suppression, reminders, templates, timing mode), then [configure escalation durations in the Control Center](configuring-signal-escalation-control-center.md). *Overview:* [Multi-Level Signal Escalation](multi-level-signal-escalation.md).
