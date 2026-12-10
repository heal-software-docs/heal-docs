---
title: "User Access Management: Introduction"
description: "How assigned applications filter what users see across HEAL dashboards and Control Center."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.120Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "3fcc9186-a0cf-441f-9372-9a48b6c52bb5"
---

**Classic Control Center**

### Introduction {#introduction}

Administrator assigns applications to the users. Users view filtered data across HEAL dashboards and Control Center screens for the applications assigned to them.

In Control Center Application,

Topology – As a user, you have access to only those services which are mapped to the applications assigned to you.

Agent Health - As a user, you have access to only those services which are mapped to the applications assigned to you.

Data Collection - As a user, you have access to only those service instances which are mapped to the applications assigned to you.

### Roles {#roles}

**Super Admin:** This individual initially installs HEAL and has complete access to all the accounts per installation. There is only one Super Admin per HEAL installation. Only this individual can create accounts in the system. Super Admin cannot be deleted from the system.

**Admin:** These can be one or more individuals having read, write, and edit access to one or multiple Big features or applications in an account. Admin performs jobs like Agent Monitoring, Topology Setup. Multiple Admins can have access to HEAL dashboard and Control Center for an account. Super Admin and User Managers can perform add, modify, and delete operations on Admins.

**User Manager:** These can be one or more individuals having access to only Admin -&gt; Users section in Control Center. User manager performs jobs like user creation, deletion, modification, and user profile management. User manager has access to only Admin -&gt; Users, Admin -&gt; Audit sections. There can be multiple user managers in the system. Super Admin and other User Managers can perform add, modify, and delete operations on User Manager. User Manager has access to User management across accounts by default. User Manager is a global role.

**User:** These can be one or more individuals having access to HEAL dashboard only. Access is at application level. Users consume data and triage issues for the applications assigned to them. Super Admin and User Manager can perform add, modify, and delete actions on users.

### Roles Hierarchy {#roles-hierarchy}

-   Super Admin is superset of Admin and User manager.
-   Admin is a superset of User.
-   An individual can be part of multiple accounts in the system.
-   An individual is assigned only one role and user profile in the system.

### User Profiles {#user-profiles}

User profile is a soft role in the system. Following user profiles are by default available in the system. Application Owner, HEAL Admin, Application User, Super Admin, User Manager

While creating a user in the system, User Manager can assign one user profile to the user.

### User Authentication and Authorization {#user-authentication-and-authorization}

Many clients have existing user database that holds information about users and their passwords.

HEAL supports following types of authentication.

**Internal authentication:**

Integrate Keycloak to HEAL DB for authentication of all users.

**External authentication:**

LDAP and active directory via Keycloak  
Non AD

Application User profile can access **Manage Agents** and **Manage Data Collection** screens.

### Managing Profiles {#managing-profiles}

**1.** Log in to the Control Center.

**2.** Click **Admin**.

**3.** Click **Users**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p107-01.png" alt="Admin Users screen showing Manage section with User and Profiles tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click **Profiles**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p107-02.png" alt="Manage Profiles screen listing default user profiles with Role and Access Rights" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Manage Profiles** screen displays default User profiles available in the system along with the Role assigned to the profile and the Access rights available for the corresponding Role.

At a time, User Manager can view three access rights for any Role. Click on the link with **‘number more…’** to view remaining access rights as seen in following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p108-01.png" alt="Manage Profiles screen with expanded access rights for a Role" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **(download icon)** to download the profiles in .csv format.

### Managing Users {#managing-users}

**1.** Refer **Managing Profiles**. Follow steps #1, #2 and #3.

**2.** Click **Users**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p109-01.png" alt="Manage Users screen listing users with Role, Profile and Status" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Manage Users** screen displays list of all the users created in the system along with their Role, Profile, and Status. A user can be active or inactive. It also displays name of the User Manager who created the users.

Application Owner - This individual has role as an admin having edit access to the applications assigned.

HEAL Admin - This individual has role as an admin having access to multiple accounts and all corresponding applications for given accounts.

Application User - This individual has role as a user having access only to HEAL dashboard.
