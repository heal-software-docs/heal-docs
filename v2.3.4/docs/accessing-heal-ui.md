---
title: "Access the HEAL UI"
description: "Sign in to the HEAL UI and resolve common access problems."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.366Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b23adfda-284f-4be4-8405-a0dd9c3278ab"
---

The HEAL UI is the operational workspace for application health, services, signals, ML insights, and reports. Platform configuration may also use the Control Center, while identity administration is performed in Keycloak.

## Before you start {#before-you-start}

-   Confirm that the platform installation and validation steps in the Installation Flow Chart are complete and the HEAL UI service is running.
-   Get the approved HEAL UI address and any VPN, DNS, certificate, or host-mapping instructions from your administrator.
-   Confirm whether your account is locally managed by HEAL/Keycloak or federated to your organization’s identity provider.
-   Use a certified browser listed in Supported Internet Browsers.

## Open the HEAL UI {#open-the-heal-ui}

Open the address supplied by your administrator. A deployment-specific address can resemble the following:

https://&lt;HEAL\_HOST&gt;:&lt;HEAL\_PORT&gt;/heal-ui-service/

Do not infer the production address from this example. Use the hostname, port, path, and trusted certificate approved for your environment.

## Sign in {#sign-in}

### Locally managed account {#locally-managed-account}

1.  Enter the username and password issued for HEAL.
2.  Complete CAPTCHA or another configured challenge if it appears.
3.  Select **Login**.

![Example HEAL sign-in page](https://docs.healsoftware.ai/v2.3.4/assets/media/id_184dd501b9_71bc033e3c9e.png)

### Federated SSO account {#federated-sso-account}

Select the corporate sign-in option or follow the identity-provider redirect presented by your deployment. Enter credentials and complete MFA only on your organization’s approved identity-provider page. Password changes and recovery are normally handled by that provider, not by HEAL.

## If sign-in fails {#if-sign-in-fails}

-   **Page does not load.** Validate the approved URL, VPN, DNS or host mapping, and service status.
-   **Certificate warning.** Stop and verify the expected certificate or trust-chain procedure with your administrator; do not bypass an unexpected warning.
-   **Authentication fails.** Confirm the correct local or federated sign-in path and keyboard input before retrying.
-   **Account is locked or temporarily disabled.** Keycloak brute-force thresholds and lockout duration are configurable. Wait for the configured period or contact the appropriate HEAL or identity-provider administrator.
-   **Local password is forgotten.** Use [Reset a Forgotten Password](forgot-password.md) only when self-service recovery is enabled for locally managed accounts.
