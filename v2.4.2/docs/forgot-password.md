---
title: "Reset a Forgotten Password"
description: "Recover a locally managed account by email when self-service reset is enabled."
reading_time: 1
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:05.595Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "32efc196-a257-4e7d-b88a-da96e2cfaa15"
---

Self-service reset is available only when the HEAL Keycloak realm manages the password and an administrator has enabled password recovery and email delivery. Federated SSO users must follow their organization’s identity-provider recovery process.

## Before you start {#before-you-start}

-   Confirm that the account is locally managed by HEAL/Keycloak.
-   The realm must have **Forgot password** enabled and working SMTP configuration.
-   Your account must contain a current email address that you can access.

The documented HEAL baseline requires at least eight characters, including at least one uppercase letter, one digit, and one special character, and disallows reuse of the previous three passwords. The active realm can impose additional or stricter rules.

## Reset a locally managed password {#reset-a-locally-managed-password}

1.  On the HEAL sign-in page, select **Forgot Password?**
    
    ![Forgot Password link on the HEAL sign-in page](https://docs.healsoftware.ai/v2.4.2/assets/media/id_0853255211_50a237a591c5.png)
    
2.  Enter the requested account identifier and submit the request.
    
    ![Submit the locally managed account identifier](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e38c5af771_686ef7fec06c.png)
    
3.  Open the reset email and follow its credential-update link. The link expires according to the action-token lifespan configured for the realm; use it promptly.
4.  Enter and confirm a password that satisfies the active [Password Policy](password-policy.md), then submit the form.
    
    ![Update Password form](https://docs.healsoftware.ai/v2.4.2/assets/media/id_0e64863b94_04f8cf1ae1ee.png)
    
5.  Return to HEAL and sign in with the new password.

## If reset fails {#if-reset-fails}

-   **Forgot Password is unavailable.** Ask the HEAL administrator whether local self-service recovery is enabled. Federated users should use their identity provider.
-   **Email does not arrive.** Check spam, then ask an administrator to verify the registered address and Keycloak SMTP configuration.
-   **Link is expired or already used.** Start a new reset request. The validity period is configurable and may differ by environment.
-   **Password is rejected.** Follow the validation message and the authoritative password policy.
-   **Account remains locked.** Password reset and brute-force lockout are separate controls; contact an administrator if the configured lockout has not cleared.
