---
title: "Keycloak Administration Console"
description: "Use Keycloak v26 to administer the HEAL realm, recovery, sessions, and identity settings."
reading_time: 2
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.530Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "51e3d3e7-c2a6-44f0-bc87-1ec9e22385ab"
---

The Keycloak Administration Console manages authentication and realm-level identity settings used by HEAL. These steps describe the current Keycloak v26 navigation without relying on screenshots from older console versions.

## Before you start {#before-you-start}

-   Use an administrator account with only the realm-management permissions required for the task.
-   Confirm the approved Keycloak administration hostname and that the service is healthy.
-   Record the current setting and validate the change in a non-production environment when possible.

## Open the v26 console {#open-the-v26-console}

1.  Open the approved administration address. A standard modern Keycloak path is `https://<KEYCLOAK_HOST>:<PORT>/admin/`. Do not use an undocumented internal IP address.
2.  Authenticate with the approved administrator account and MFA where configured.
3.  Use the realm selector to choose the realm used by HEAL. Do not make HEAL application changes in the **master** realm.

Keycloak v17 and later no longer use the legacy `/auth` prefix by default. If your deployment deliberately configures a relative path, use its approved URL rather than assuming either path.

## Enable local password recovery {#enable-local-password-recovery}

1.  In the HEAL realm, open **Realm settings &gt; Login** and enable **Forgot password**.
2.  Open **Realm settings &gt; Email**, configure the approved SMTP service, and use its connection test.
3.  Review action-token lifespans under **Realm settings &gt; Tokens**. Reset-link validity is configurable and must follow organizational policy.
4.  Test the complete recovery flow with a non-production, locally managed user.

Federated LDAP, Active Directory, or brokered users may be read-only or may change credentials in the external identity provider. Confirm the provider’s edit mode and password workflow before advertising Keycloak self-service reset to those users.

## Configure realm sessions {#configure-realm-sessions}

To set SSO and client session idle and maximum lifetimes and concurrent-session limits, see [Session Timeouts and Concurrent-Session Limits](heal-ui-security.md).

## Configure authentication protections {#configure-authentication-protections}

Brute-force protection, failure thresholds, wait periods, permanent lockout, and recovery behavior are realm configuration choices. Document the deployed values instead of stating a universal number of failed attempts. For concurrent-session limits, use Keycloak’s built-in **User Session Count Limiter** where it meets the requirement, or retain the HEAL custom provider only where the deployment design requires it. See [Session Timeouts and Concurrent-Session Limits](heal-ui-security.md).

## Validate a change {#validate-a-change}

-   Confirm that the selected realm and HEAL client are correct.
-   Test local and federated sign-in paths separately when both are used.
-   Test password email delivery without exposing reset links or credentials in logs or tickets.
-   Verify idle, maximum, lockout, and concurrent-session behavior against the documented policy.
-   Keep a rollback record for authentication-flow and provider changes.

For installation-specific details, see Deployment of Keycloak v26.0.6.2 (sign-in required).
