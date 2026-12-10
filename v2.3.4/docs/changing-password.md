---
title: "Change Your Password"
description: "Change a locally managed HEAL password and find the authoritative password-policy requirements."
reading_time: 1
updated: "Jul 14, 2026"
updated_iso: "2026-07-14T17:22:54.459Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "add3e5b3-d8c1-44d5-bc3b-c4eb7a82d14e"
---

Use this procedure only for a password managed locally by the HEAL Keycloak realm. If you sign in through corporate SSO or another federated identity provider, use that provider’s password-change process.

## Before you start {#before-you-start}

-   Confirm that your account is locally managed and that you can sign in with the current password.
-   Review the current [Password Policy](password-policy.md). The linked policy and the active Keycloak realm configuration are authoritative.

The documented HEAL baseline requires at least eight characters, including at least one uppercase letter, one digit, and one special character, and disallows reuse of the previous three passwords. The active realm can impose additional or stricter rules.

## Change a locally managed password {#change-a-locally-managed-password}

1.  Sign in to the HEAL UI.
2.  Open the menu in the top-right corner and select **My Profile**.
    
    ![My Profile menu](https://docs.healsoftware.ai/v2.3.4/assets/media/id_94b4beb02d_505f17a834a8.png)
    
3.  Select **Change Password**.
4.  Enter the current password, then enter and confirm a new password that satisfies the displayed policy.
    
    ![Change Password form](https://docs.healsoftware.ai/v2.3.4/assets/media/id_58d683c13c_51284fa25b47.png)
    
5.  Select **Save**, then follow any prompt to authenticate again.

## If the change fails {#if-the-change-fails}

-   **Password is rejected.** Follow the validation message and the authoritative [Password Policy](password-policy.md); length, complexity, history, and age rules can be configured.
-   **Current password is rejected.** Verify that the account is local. Use the local recovery flow if enabled, or contact the appropriate administrator.
-   **Change Password is unavailable.** The account may be federated, read-only, or not permitted to update credentials in HEAL. Use your organization’s identity-provider process.
