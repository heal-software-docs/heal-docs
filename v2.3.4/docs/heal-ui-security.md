---
title: "HEAL UI Security"
description: "Configure Keycloak v26 session lifetimes and concurrent-session controls used by the HEAL UI."
reading_time: 2
updated: "Jul 14, 2026"
updated_iso: "2026-07-14T17:22:54.465Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c70fbfdd-fee4-4b40-92bf-4ce493256008"
---

HEAL relies on its Keycloak realm for authentication sessions and tokens. Administrators can configure how long sessions remain valid and, where required, how many sessions a user may hold.

## Session lifetime {#session-lifetime}

In Keycloak v26, realm session timeouts are under **Realm settings &gt; Sessions**. **SSO Session Idle** invalidates an inactive OIDC user session after the configured period, subject to Keycloak’s documented idle-time window. **SSO Session Max** limits the session’s total lifetime. Client-specific idle and maximum values can further restrict an individual HEAL client.

Access-token lifetimes are separate controls under **Realm settings &gt; Tokens**. Choose session and token values according to your organization’s risk, usability, and incident-response requirements; do not treat example values from another environment as a HEAL default.

## Concurrent-session limits {#concurrent-session-limits}

Current Keycloak includes a built-in **User Session Count Limiter** authenticator. It can limit sessions per realm or per client and can either deny a new session or terminate the oldest session after the configured limit is reached.

Some HEAL deployments also contain a custom `EventListenerProvider` called the session-restrictor. That custom provider is a deployment-specific legacy design, not a requirement imposed by Keycloak itself. Confirm the deployed HEAL and Keycloak design before enabling, replacing, or combining session-limit mechanisms.

## Configure realm session timeouts {#configure-realm-session-timeouts}

1.  Open the Keycloak v26 Administration Console and select the realm used by HEAL.
2.  Open **Realm settings &gt; Sessions**.
3.  Set the SSO and client idle and maximum lifetimes required by policy.
4.  Save the change and test idle and maximum expiry with a non-production user and an approved HEAL client.

## Configure the built-in session limiter {#configure-the-built-in-session-limiter}

1.  In **Authentication &gt; Flows**, select or copy the bound browser flow used by the HEAL realm.
2.  Add **User Session Count Limiter** after the user is known, mark it required, and configure the realm/client limit and limit-reached behavior.
3.  Apply equivalent control to other authentication flows used by the deployment, such as direct grant, reset credentials, or post-broker login, after assessing their behavior.
4.  Test the configured deny-new-session or terminate-oldest-session behavior in separate browser sessions.

If the deployment must retain the HEAL custom provider, follow [Session Restriction in Keycloak](session-restriction-in-keycloak.md) and validate compatibility with the installed Keycloak version.
