---
title: "Account"
description: "Create an organization's account in Control Center, with prerequisites and admin login."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.758Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "5b6d799a-71fb-443b-a5c6-41260fcc67d8"
---

## Account {#account}

This section will guide you with the steps involved in creation of Account for an Organization in Heal.

### Prerequisites {#prerequisites}

Heal must be installed, up and running

Control Center must be accessible

### Account Creation {#account-creation}

Log on to the Heal Control Center UI with valid ‘Admin’ credentials

Control Center URL -https://&lt;keycloak\_ip\_or\_host&gt;:&lt;keycloak\_port&gt;/Heal-controlcenter

**keycloak\_ip\_or\_host**: IP Address or the Host Name of the Heal Server where the Keycloak is installed.

**keycloak\_port**: HTTPS Port number of the Keycloak.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p014-01.png" alt="Heal Login Page" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

‘Heal-Control Center’ page will be opened with ‘Admin’ tab.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p015-01.png" alt="Heal Control Center" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**Note:** Active Licensed Hosts will be displayed here

Atleast if once the data has been collected for that host only then it will be displayed.

'Admin’ tab will be selected by default with ‘Accounts’ option

Clicking on the ‘Accounts’ option will be displaying the ‘Manage Accounts'

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p015-02.png" alt="Manage Account" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click on the ‘Add’ button in the top left corner

‘Add Account’ pop-up page will be displayed

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p016-01.png" alt="Add Account" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Provide the following details as per required and click on the ‘Save’ button

*Table 2-1 Add Account Attributes*

| Key | Value | Mandatory | Details |
| --- | --- | --- | --- |
| Name | Name for the account | Yes | Provide a name for your account. |
| Identifier | Unique Identifier for the account | No | Heal will create the Unique ID when not specified by the user |
| Timezone | Timezone of the Account to be monitored | Yes | Drop down option |

Account will be created, and the details will be displayed in the ‘Manage Accounts’ page

---

## Example: Creating an Account End to End {#example-creating-an-account-end-to-end}

An **account** (also called a tenant) is the top-level container in HEAL. All services, instances, and monitoring data belong to an account. You must create an account before doing anything else.

---

## Step-by-Step: Create an Account {#step-by-step-create-an-account}

1.  Open **Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
    
2.  Log in with admin credentials
    
3.  Click **Admin** in the top menu bar
    
4.  Click **Accounts** in the left sidebar
    
5.  Click **Manage Accounts**
    
6.  Click the **\+ Add** button
    
7.  Fill in:
    
    | Field | Value | Example |
    | --- | --- | --- |
    | **Name** | Your account name (no spaces, use CamelCase) | `MyCompany` |
    | **Timezone** | Select your timezone | `(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi` |
    
8.  Click **Save**
    
9.  **Switch to the new account** using the dropdown in the **top-right corner** of the page
    

<div class="admonition warning"><p class="admonition-title"><strong>Always switch to your account</strong></p><p>After creating an account, you MUST select it from the top-right dropdown before creating applications, services, or any other configuration. Everything you create belongs to the currently selected account.</p></div>

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing in HEAL UI</strong></p><p>After creating the account, you can verify it in the HEAL UI. See the User Guide for navigation details.</p></div>

---

## Multi-Tenancy (Database Setup) {#multi-tenancy-database-setup}

If this is a fresh installation, you also need to configure the tenant mappings in Percona (MySQL) for the Data Receiver to accept data for this account. See [Multi-Tenancy (Percona)](data-receiver-segregation-config-guide.md) for the database setup steps.

Without this, the Data Receiver will reject incoming data with the error: `Could not get the tenant details for account:<name>`.

---

**Next**: [→ Create the application and service](auto-discovery-of-target-components-introduction.md)
