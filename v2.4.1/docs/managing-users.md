---
title: "Managing Users"
description: "Create, edit, and delete users and assign their roles and application access."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.959Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "354f4dbe-582c-4f50-895d-2c79a473b661"
---

**Classic Control Center**

### Creating a User {#creating-a-user}

**1.** Click **Add** in **Manage Users** screen. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p110-01.png" alt="Add User dialog showing User Details, Role and Profile, and Access sections" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p110-02.png" alt="Add User dialog with Add button to add another account and application row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p111-01.png" alt="Add User dialog with multiple accounts and applications selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** In **User Details** section, enter details of a user like name (user id), first name, last name, email id, and, contact number in respective boxes. User id should be unique in the system.

You can provide multiple comma separated contact numbers for the user. All these contact numbers receive SMS notifications if enabled for the user.

**3.** In **Role &amp; Profile** section, select the user Role and user Profile from **Role** and **Profile** boxes respectively.

**4.** In **Access** section, select the account. **Applications** box displays the applications for the account. If User Manager does not want to assign any application to the user, User Manager can remove it from the box. User Manager can select multiple accounts and corresponding applications.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p112-01.png" alt="Add User screen in Control Center UI" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Save** to create the user.

**6.** Click **Cancel** to discard the details.

**Note:** When a user is created using Control Center UI for keycloak Integration, a default temporary password is set. User should change this password while logging in for the first time.

## Enabling AD Integration for User Creation {#enabling-ad-integration-for-user-creation}

Execute following query to enable Active Directory (AD) integration for user creation.

```sql
UPDATE a1_installation_attributes SET value = 'AD Integrated' WHERE name='SetupType';
```

This gets updated on next cache refresh (post cache refresh interval).

## Creating a User with AD Integration {#creating-a-user-with-ad-integration}

**1.** Click **Map** in **Manage Users** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p113-01.png" alt="Manage Users list screen" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Map User screen is displayed.

**2.** Refer Creating a User. Follow steps #2 to #6.

User Manager should provide exact user id which exists in AD. First Name, Last Name, and Email Id are fetched from AD. User Manager cannot modify these fields in the Control Center. User Manager cannot modify these attributes. By default, user is enabled. User Manager cannot disable a user.

When user tries to login, password validation is delegated to the LDAP server.

## Deleting a User {#deleting-a-user}

**1.** Click the icon in **Actions** column in **Manage Users** screen for a user which User Manager needs to delete.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p113-02.png" alt="Manage Users screen with Edit and Delete actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Delete**.

User gets deleted from the system.

## Deleting a User with AD Integration {#deleting-a-user-with-ad-integration}

**1.** Click the icon in **Actions** column in **Manage Users** screen for a user which User Manager needs to delete.

Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p114-01.png" alt="Manage Users screen with Edit and Unmap actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Unmap**.

User gets deleted from the system not from AD.

## Editing a User {#editing-a-user}

**1.** Click the icon in **Actions** column for a user in **Manage Users** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p115-01.png" alt="Manage Users screen with Edit, Delete, Inactivate actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Edit**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p115-02.png" alt="Edit User screen with User Details, Role &amp; Profile and Access sections" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** In **User Details** section, update details of a user like first name, last name, email id, and, contact numbers in respective boxes. User Manager can enable or disable the user. A disabled user cannot log in to HEAL.

**4.** In **Role &amp; Profile** section, update the user Role and user Profile from **Role** and **Profile** boxes respectively.

**5.** In **Access** section, select the account. **Applications** box displays all the applications for the account. By default, new user gets access to all these applications. If User Manager does not want to assign any application to the user, remove it from the box. User Manager can select multiple accounts and corresponding applications.

**6.** Click **Save** to update the user details.

**7.** Click **Cancel** to discard the details.

## Editing a User with AD Integration {#editing-a-user-with-ad-integration}

**1.** Refer Deleting a User with AD Integration. Follow step #1.

**2.** Click **Edit**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p116-01.png" alt="Edit User screen for AD Integration with User Details and Role &amp; Profile sections" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** In **User Details** section, update details of a user like contact number. You can update only contact number. In case of AD Integration, if the value of **editMode** in Keycloak is ‘UNSYNCED’, user status toggle switch is enabled otherwise it’s disabled.

**4.** In Role &amp; Profile section, update the user role from **Role** box.

**5.** Click **Save** to update the user details.

**6.** Click **Cancel** to discard the details.

## Editing Status of a User {#editing-status-of-a-user}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p117-01.png" alt="Manage Users screen with Edit, Delete, Inactivate actions menu for editing user status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
