---
title: "HEAL Patch Management"
description: "How HEAL patches are announced, delivered and applied."
reading_time: 3
updated: "Nov 17, 2026"
updated_iso: "2026-11-17T07:23:51.101Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f3950c02-9bb0-4ec6-bd09-cc2e91b915cd"
---

This page describes how HEAL patches are announced, delivered and applied, and the order in which to patch the UAT, disaster-recovery (DR) and production (DC) environments.

## <span id="patch-types"></span>Types of patches {#types-of-patches}

| Type | What it contains | How it is applied |
| --- | --- | --- |
| Module patch | A new build of one or more HEAL modules that fixes defects or vulnerabilities. | [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md) |
| Security release | Builds that remediate vulnerability findings in HEAL modules and in the components bundled with HEAL. For example, the September 2026 security release updated the HEAL UI, Grafana and MinIO. | The deployment steps in its release note |
| Version upgrade | A new HEAL release that upgrades all modules together, for example HEAL 2.4.1. | The upgrade guide of that release |

The databases and other components bundled with HEAL, such as Percona, OpenSearch, Redis, RabbitMQ, Keycloak, Grafana and MinIO, run as containers and are updated through HEAL releases and patches. Operating-system patches are applied by your operating-system team (see [Operating-system patches](#os-patches)).

## <span id="notification"></span>How you learn about a new patch {#how-you-learn-about-a-new-patch}

-   **Release notes:** HEAL publishes a release note for every patch and release in [What’s New](release-notes/index.md) of the HEAL documentation portal, with a monthly summary. Each release note lists the issues addressed, the HEAL versions it applies to, the build files and their MD5 checksums, the deployment steps and any known issues.
-   **Notification from HEAL Support:** HEAL Support informs your registered contacts when a patch applies to your environment and agrees the deployment plan with you. To register or change your contacts, write to [productsupport@healsoftware.ai](mailto:productsupport@healsoftware.ai).

## <span id="delivery"></span>How you get the patch {#how-you-get-the-patch}

1.  HEAL Support provides the patch files through the secure file-transfer method agreed with you: container images (`.tar`) and, where the release note lists them, configuration templates and SQL scripts.
2.  Check each file against the MD5 checksum in the release note before you deploy it. The result must match the checksum in the release note:
    
    ```bash
    md5sum <module>_<version>.tar
    ```
    
3.  Keep the build files of the version you are replacing, and back up before patching (see [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md)), so that you can return to the previous version if needed.

## <span id="apply"></span>How the patch is applied {#how-the-patch-is-applied}

Module patches follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md). In summary:

1.  Stop the module on the primary node (`nomad stop <module>`) and remove its outdated image.
2.  Load the new image (`docker load < <module>_<version>.tar`).
3.  Update the image version in the module’s Nomad job file, then tag and push the image to the HEAL image registry.
4.  Update the Consul keys if the release note lists any.
5.  Start the module (`nomad run <module>.nomad`) and check its status (`nomad status <module>`).

Version upgrades follow the upgrade guide of the release. Update the configuration templates as described in Update Config Template.

## <span id="sequence"></span>Patching order for UAT, DR and DC {#patching-order-for-uat-dr-and-dc}

Apply each patch to one environment at a time, in this order, and move to the next environment only after the previous one has been validated:

| Step | Environment | What to do |
| --- | --- | --- |
| 1 | UAT | Deploy the patch and validate it: HEAL services running, data collection, signals and notifications, and the issues that the patch addresses. |
| 2 | DR | Deploy the patch after UAT is signed off, and repeat the validation. |
| 3 | DC (production) | Deploy the patch in an approved production change window, and repeat the validation. |

-   When DC is patched, DC and DR run the same HEAL versions again, so a switchover (see [DC–DR Switchover and Switchback SOP](dc-dr-switchover-and-switchback-sop.md)) brings up the same build.
-   The patching schedule for each environment is agreed between you and HEAL Support within your change-management process. Critical security patches can be scheduled outside the regular cycle, with your change approval.

## <span id="os-patches"></span>Operating-system patches {#operating-system-patches}

Operating-system patches on the HEAL servers and on the monitored servers are applied by your operating-system team, in coordination with HEAL Support. Keep the HEAL servers on a supported operating-system release (see Supported Operating System). After patching a server, check that the HEAL services and agents on it are running, and restart them if needed.

## Related {#related}

-   [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md)
-   [Pre-Upgrade Backups](platform-installation-setup-prerequisites.md)
-   Update Config Template
-   [DC–DR Switchover and Switchback SOP](dc-dr-switchover-and-switchback-sop.md)
-   [Secure Configuration Guide: Overview](heal-secure-configuration-document.md)
