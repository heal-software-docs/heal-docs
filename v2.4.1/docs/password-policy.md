---
title: "Password Policy"
description: "Password complexity, expiration, and reset rules enforced through Keycloak."
reading_time: 4
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.519Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0e50364b-2a80-4a3c-baa6-d22bb680434f"
---

## Introduction {#introduction}

This document is the canonical reference for the HEAL password policy. It defines the password complexity rules that apply to HEAL accounts and shows how those rules — along with password expiration — are configured and enforced in Keycloak, the identity provider that HEAL uses for authentication.

It also covers how an administrator resets a user's password. End-user self-service password reset is documented separately (see [Reset a Forgotten Password](forgot-password.md)).

> **Note:** All password settings and authentication for HEAL are handled by Keycloak. HEAL does not store or validate passwords itself.

Keycloak is an open-source identity and access management platform. In addition to password authentication, Keycloak provides Single Sign-On (SSO), multi-factor authentication (MFA/OTP), Role-Based Access Control (RBAC), and directory integration (LDAP/Active Directory). These capabilities are configured in Keycloak rather than in HEAL; see the [Keycloak Administration Console](keycloak-administration-console.md) guide for administrative tasks, and Deploying HEAL with AD Support (sign-in required) for LDAP/Active Directory integration during installation.

## HEAL Dashboards {#heal-dashboards}

The password policy described here applies to the following HEAL dashboards, which share a common Keycloak-backed login.

-   New HEAL UI (includes the new Control Center)
-   Classic HEAL UI
-   Classic Control Center
-   HEAL Grafana  
    **URL:** `https://<HEAL_IP>:<HEAL_PORT>/grafana/`

For the addresses of the New HEAL UI, the Classic HEAL UI and the Classic Control Center, see [Access the HEAL UI](accessing-heal-ui.md).

> **Note:** Because these dashboards authenticate against the same Keycloak realm, the credentials are the same for all of them.

## Password Complexity {#password-complexity}

Ensure the following criteria are met when creating a password:

-   The password cannot be one you have used the last three times.
-   The minimum length of the password must be eight characters.
-   There must be at least one uppercase character.
-   There must be at least one special character.
-   There must be at least one digit.

These rules are enforced by the Keycloak password policy configured in the next section. When a policy such as **Expire Password** is enabled, users are required to change their password once the configured age is reached.

## Configuring the Password Policy in Keycloak {#configuring-the-password-policy-in-keycloak}

Password rules are enforced through the Keycloak password policy for the HEAL realm.

**1.** Log in to the Keycloak Administration Console.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p007_01.png" alt="Keycloak login page with HEAL Welcome screen and sign-in form" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** In the left navigation, open **Authentication** and select the **Policies** tab.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p007_02.png" alt="Keycloak Authentication Policies page showing No password policies" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Open the **Password policy** tab, then use **Add policy** to add and set values for the following, so they match the complexity rules above:

-   Not Recently Used
-   Minimum Length
-   Uppercase Characters
-   Special Characters
-   Digits
-   Expire Password

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p008_01.png" alt="Keycloak Password policy configuration grid with Not Recently Used, Minimum Length, Uppercase Characters, Special Characters, Digits and Expire Password values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**a.** Depending on your hardening requirements, the following additional policies are also available and can be added:

-   Hashing Iterations
-   Password Blacklist
-   Regular Expression
-   Not Username
-   Not Email
-   Not Recently Used (In Days)
-   Not Contains Username
-   Lowercase Characters
-   Maximum Authentication Age
-   Hashing Algorithm
-   Maximum Length

After adding the required policies, click **Save**. The rules take effect the next time a user sets or changes their password.

> **Note:** Account lockout on repeated failed logins (brute-force protection) and MFA/OTP are also provided by Keycloak and configured per realm. Enable and tune these in the Keycloak Administration Console for your environment; see the [Keycloak Administration Console](keycloak-administration-console.md) guide.

## Reset Password (Administrator) {#reset-password-administrator}

An administrator resets a user's password in Keycloak as follows.

**1.** Log in to the Keycloak Administration Console.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p009_01.png" alt="HEAL login page with Welcome graphic, username and password fields, CAPTCHA, and Log In button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** In the left navigation, select **Users**, then select the user (for example, Sample User).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p009_02.png" alt="Keycloak Users list showing usernames and email addresses" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Open the **Credentials** tab and select **Reset password**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p010_01.png" alt="Keycloak user Credentials tab showing the Reset password option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Enter the new password and confirm it. Leave the **Temporary** toggle off if the user should not be forced to change the password at next login, then click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_pwd_p010_02.png" alt="Keycloak Reset password dialog with Password, New password confirmation, Temporary toggle, and Save button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

> **Note:** The new password must satisfy the rules in the **Password Complexity** section above.

## End-User Self-Service Reset {#end-user-self-service-reset}

End users who have forgotten their password can reset it themselves from the HEAL UI login page using the **Forgot Password?** link. For the full step-by-step walkthrough, see [Reset a Forgotten Password](forgot-password.md).

Self-service reset relies on the Keycloak realm having the **Forgot password** login option enabled and SMTP/email configured. These are one-time administrator settings in the Keycloak Administration Console; see the [Keycloak Administration Console](keycloak-administration-console.md) guide.

**Next** — Configure realm-level identity settings (login options, email/SMTP, MFA) in the [Keycloak Administration Console](keycloak-administration-console.md). For end-user self-service reset, see [Reset a Forgotten Password](forgot-password.md). To limit concurrent or idle sessions, see [Session Timeouts and Concurrent-Session Limits](heal-ui-security.md).
