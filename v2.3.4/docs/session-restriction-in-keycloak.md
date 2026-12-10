---
title: "Session Restriction in Keycloak"
description: "Limit concurrent user sessions in Keycloak using a custom event listener."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.272Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8f481133-e335-4a9c-afe3-32890513382a"
---

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Keycloak v26 note:</strong> current HEAL deployments can enforce concurrent-session limits with Keycloak’s built-in realm session settings — see <a href="../heal-ui-security/">HEAL UI Security</a>. Use the custom event listener below for deployments where the built-in limits are not available.</p></div>

## Session Restriction in Keycloak {#session-restriction-in-keycloak}

## Introduction {#introduction}

To disable the creation of multiple simultaneous sessions for a specific user (the default Keycloak implementation lacks support for user session restriction functionality), the **EventListenerProvider** must be implemented and deployed within the Keycloak Docker image. This involves creating a custom event listener added to Keycloak during the deployment process.

## Modification of Keycloak Nomad File {#modification-of-keycloak-nomad-file}

To ensure the proper functioning of the solution, the following configuration should be added to the **keycloak.nomad** file:

```bash
<JAR_FILE_LOCATION>/user-session-restrictor-1.0-SNAPSHOT.jar:/opt/jboss/keycloak/standalone/deployments/user-session-restrictor-1.0-SNAPSHOT.jar
```

After the modification, restart Keycloak.

## Configuration Changes in the Keycloak Administration Console {#configuration-changes-in-the-keycloak-administration-console}

After the modification in the **keycloak.nomad** file and Keycloak restart, navigate to the Keycloak administration console.

**1.** In the **Event Listeners** dropdown list of event listeners, select **"session-restrictor"** and save the change.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_sess_p003_01.png" alt="Keycloak Events Config page with the session-restrictor event listener selected under Login Events Settings" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Similar to realm-level access token and session timeout settings, configure them at the client level as well. 

Follow as below:

**a.** Navigate to **Appsone-SSO** client settings page.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_sess_p004_02.png" alt="Appsone-SSO client Settings page in the Keycloak administration console" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**b.** Expand the **Advanced** **Settings** tab and set the following values for **Access Token Lifespan**, **Client Session Idle** and **Client Session Max** attributes. 

Click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_sess_p004_03.png" alt="Advanced Settings section showing Access Token Lifespan, Client Session Idle and Client Session Max values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## Low-Level Design {#low-level-design}

The implemented event listener will trigger whenever a user logs into the Appsone-related user interfaces (CC and Heal UI) deployed in Keycloak.

If multiple sessions are associated with a user, the event listener will remove all older sessions except the current one, forcing the user to remain logged in to only one session at any given time.

This action only affects active sessions; offline sessions remain unaffected.
