---
title: "Create and manage accounts"
description: "Create accounts in the new HEAL UI Control Center and review account identity, severity availability and closure settings."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.259Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "d1eba1bb-5ef5-4027-991d-ac9ed852a74d"
---

**HEAL UI** · Account creation requires Super Admin; other changes require access to administer the account.

An account is the top-level container for your HEAL configuration. Create it in **Control Center &gt; System Settings &gt; Accounts**, then configure its applications, services and monitored instances. The Add/Edit Account form sets which severity levels are available below the account and the starting values for Closing Window and Max Data Breaks.

## Before you start {#before-you-start}

A **HEAL account** groups monitoring configuration; it is different from the **user identity** you use to sign in. Creating the account below does not create a username or password. Start with an existing authorized login, following [Access the HEAL UI](accessing-heal-ui.md). Identity administration is handled separately in [Keycloak](keycloak-administration-console.md) or your configured identity provider.

Have permission to create or manage accounts and have the approved account name, identifier where used, timezone, allowed severity levels and occurrence counts ready. Search the existing records first; use the intended existing account when it is already present. If Control Center or the required account is unavailable to your login, ask the HEAL administrator to check your access before continuing.

## 1\. Open the Accounts screen {#1-open-the-accounts-screen}

Open **Control Center** from the left navigation rail, then select **System Settings**. The **Accounts** card is the only entry in the **Account** group.

![Control Center System Settings with the Accounts card](https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-01-system-settings.png)

The search box above the cards finds any Control Center screen by name, which is quicker than walking the menu once you know what you are looking for.

## 2\. Review the existing accounts {#2-review-the-existing-accounts}

The **List** tab shows every account you can administer.

![Accounts List tab showing account, identifier, timezone and last-modified columns](https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-02-accounts-list.png)

| Column | What it shows |
| --- | --- |
| **Account** | The display name of the account. |
| **Identifier** | The identifier assigned to the account. Check it against the agreed account record. |
| **Timezone** | The timezone assigned to the account. Check the selected timezone again when comparing report timestamps. |
| **Last modified by / on** | Who last changed the account and when — the quickest audit check before you edit. |
| **Actions** | The row menu (⋮) for editing the account. |

Use **Search Account Name** to find an account by name, the filter icon to narrow the list, and the column carets to sort. The count and page arrows sit above the list on the right.

## 3\. Create an account {#3-create-an-account}

Switch to the **Add** tab. The form is short, but the lower half sets defaults that reach every application, service and KPI in the account, so fill it deliberately.

![Account create form with name, identifier, timezone, anomaly severity levels, closing window and max data breaks](https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-03-account-create.png)

| Field | Required | What to enter |
| --- | --- | --- |
| **Name** | Yes | The account's display name. |
| **Identifier** | No | Enter the agreed account identifier, when used. |
| **Timezone** | Yes | Select the agreed account timezone from the dropdown. |
| **Anomaly Severity levels** | Yes | Which of **Critical**, **Warning** and **Low** the account may use. Select the levels agreed for the deployment. |
| **Closing Window** | Yes | How many consecutive normal collection occurrences close an open anomaly. Accepts **1 to 1440**. A new breach before the count completes resets it. |
| **Max Data Breaks** | Yes | How many consecutive missing collection occurrences are tolerated. Accepts **1 to 1440**; closure falls due on the next missing occurrence after the tolerated run. |

Select the **Add** button at the bottom of the form to save. Return to **List**, search for the account and check the saved name, identifier and timezone. If it is not listed, check for form validation messages and confirm the account name before trying to create it again.

**A screenshot does not establish a product default.** The screenshot shows Closing Window 1 and Max Data Breaks 2; these are example form values. Review the values in your installed build, enter the approved counts, and check the applicable settings for the applications and services beneath the account.

The Add/Edit Account form has no per-severity **Persistence** or **Suppression** fields and no numeric KPI thresholds. Persistence and Suppression start at application scope; numeric rules are configured for a service or an individual metric. Enabling a severity here makes it available below the account; it does not create a KPI threshold. See [Set KPI thresholds for a service](mltg-set-service-thresholds.md).

Select severities by name: this form lists **Critical, Warning, Low**. Low is a breach severity, not Normal. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md) for the color key.

**These are starting values, not limits — except one.** Closing Window and Max Data Breaks pass from the account to an application and then to a service, and a narrower configured value replaces the wider one. There are no separate instance or KPI fields for them: a metric-level configuration keeps using the applicable service, application or account value. Severity enablement is different: it flows strictly downward, so a level switched off here *cannot* be switched back on for any application, service or KPI beneath the account. See [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value).

**Changing them later closes open anomalies.** Saving a change to the anomaly settings force-closes every anomaly open in that scope, whether or not the underlying condition has resolved, and the counters restart from zero. At account scope that reaches everything beneath it. Prefer the narrowest scope that does the job — see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md#saving-a-change).

## 4\. Switch into the new account {#4-switch-into-the-new-account}

A new account is empty until you build its topology, and every Control Center screen reads and writes for the account named in the selector at the top right of the header. Switch to the new account there before you create applications or services — a correct value saved against the wrong account is the easiest mistake to make in the Control Center.

Next

-   [Managing Applications](managing-applications.md) — create applications and configure their anomaly settings.
-   [Managing Services](managing-services.md) — create services and verify their mappings.
-   [Managing Connections](managing-connections.md) — verify directional service relationships.
-   [Set KPI thresholds for a service](mltg-set-service-thresholds.md) — configure monitoring rules.
-   [Account mail, SMS, license and notification preferences](account-settings.md) — mail server, SMS gateway, escalation and license details.
