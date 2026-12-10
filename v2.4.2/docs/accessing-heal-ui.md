---
title: "Access the HEAL UI"
description: "Sign in to the HEAL UI and resolve common access problems."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:29.690Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d55b84e7-d2be-4d92-9708-6de66142daf7"
---

The HEAL UI is the operational workspace for application health, services, signals, ML insights, and reports. Platform configuration may also use the Control Center, while identity administration is performed in Keycloak.

## Before you start {#before-you-start}

-   Confirm that the platform installation and validation steps in the Installation Flow Chart are complete and the HEAL UI service is running.
-   Get the approved HEAL UI address and any VPN, DNS, certificate, or host-mapping instructions from your administrator.
-   Get a HEAL product identity from your administrator, or use the corporate SSO identity approved for HEAL. Confirm whether it is locally managed by HEAL/Keycloak or federated to your organization’s identity provider. Signing in to this Docs Portal does not create a HEAL product identity or grant application access.
-   Use a certified browser listed in Supported Internet Browsers.

## Open the HEAL UI {#open-the-heal-ui}

Open the address supplied by your administrator. HEAL is moving to a single new HEAL UI that includes the Control Center. Until that move is complete, three addresses can be in use. Deployment-specific addresses can resemble the following:

-   New HEAL UI, including the new Control Center: `https://<HEAL_HOST>:<HEAL_PORT>/heal-ui/`
-   Classic HEAL UI: `https://<HEAL_HOST>:<HEAL_PORT>/heal-ui-service/`
-   Classic Control Center: `https://<HEAL_HOST>:<HEAL_PORT>/heal-controlcenter/`

Do not infer the production address from these examples. Use the hostname, port, path, and trusted certificate approved for your environment. To see which interface a task uses, read [Find a task during the HEAL UI transition](new-ui-what-lives-where.md).

## Sign in {#sign-in}

### Locally managed account {#locally-managed-account}

1.  Enter the username and password issued for HEAL.
2.  Complete CAPTCHA or another configured challenge if it appears.
3.  Select **Login**.

![Example HEAL sign-in page](https://docs.healsoftware.ai/v2.4.2/assets/media/id_184dd501b9_71bc033e3c9e.png)

### Federated SSO account {#federated-sso-account}

Select the corporate sign-in option or follow the identity-provider redirect presented by your deployment. Enter credentials and complete MFA only on your organization’s approved identity-provider page. Password changes and recovery are normally handled by that provider, not by HEAL.

## After signing in {#after-signing-in}

Select the intended monitoring account and an assigned application. If either is missing, ask your administrator to check your assigned access. If the application opens but charts are empty, confirm the time range and filters, then ask the monitoring administrator to check collection; an empty chart does not prove that the application is healthy. Continue with [Your First Day in HEAL](getting-started.md).

## If sign-in fails {#if-sign-in-fails}

-   **Page does not load.** Validate the approved URL, VPN, DNS or host mapping, and service status.
-   **Certificate warning.** Stop and verify the expected certificate or trust-chain procedure with your administrator; do not bypass an unexpected warning.
-   **Authentication fails.** Confirm the correct local or federated sign-in path and keyboard input before retrying.
-   **Account is locked or temporarily disabled.** Keycloak brute-force thresholds and lockout duration are configurable. Wait for the configured period or contact the appropriate HEAL or identity-provider administrator.
-   **Local password is forgotten.** Use [Reset a Forgotten Password](forgot-password.md) only when self-service recovery is enabled for locally managed accounts.
