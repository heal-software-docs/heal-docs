---
title: "Set severity levels and closure counts for an account"
description: "Set an account's levels, Closing Window, and Max Data Breaks"
reading_time: 3
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.494Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "73efefa8-c4ea-4a7e-9317-546802f9dfee"
---

On the Add/Edit Account form, you set the severity levels that an account can use. You also set the Closing Window and Max Data Breaks values that the applications and services of the account start with. The Add/Edit Account form is the **Add** tab of the Accounts page for a new account and the **Edit** tab for an existing account. You set Persistence and Suppression for applications and services, not for accounts.

## Before you begin {#before-you-begin}

Check the following before you start:

-   Make sure that you have the required permission. To create an account, you must be a Super Admin. To change an account, you must have permission to administer it.
-   Have the approved values ready. There is no universal product default for these fields: if the form shows values, replace them with the approved values. The values in screenshots are examples.

**Caution:** Saving a change to the severity levels, Closing Window, or Max Data Breaks of an existing account affects all its applications and services. It closes their open anomalies, even if KPIs are still breaching. Signals whose anomalies all close also close, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="new-account"></span>To set the values for a new account {#to-set-the-values-for-a-new-account}

1.  In the New HEAL UI (UI 2.x), on the navigation bar, click **Control Center** (the gear icon). To see the name of an icon, point to it.
2.  Click **System Settings**, and then click the **Accounts** card.
    
    <figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-01-system-settings.png" alt="Control Center with System Settings selected in the left panel, Topology and Monitoring below it, and the Accounts card on the right." style="max-width:100%;height:auto"><figcaption>System Settings and the Accounts card in Control Center.</figcaption></figure>
    
3.  Click the **Add** tab.
4.  Complete the fields that the following table describes. All fields except **Identifier** are required. The form shows the unit of **Closing Window** and **Max Data Breaks** as **Occurrences**, which means readings, not minutes.
    
    | Field | What to enter |
    | --- | --- |
    | **Name** | The account name. |
    | **Identifier** | The agreed account identifier, if you use one. |
    | **Timezone** | The time zone of the account. |
    | **Anomaly Severity levels** | Select the check box of each level that the account can use, and clear the check box of each level that it must not use. For example, to allow only Low and Critical, clear **Warning**. A level that you clear is unavailable to every application, service, and KPI in the account. |
    | **Closing Window** | The number of consecutive normal readings that close an open anomaly, from 1 through 1440. A violation before the count completes restarts the count. |
    | **Max Data Breaks** | The number of consecutive missing readings that HEAL tolerates for an open anomaly, from 1 through 1440. For example, with a value of 3, the anomaly stays open through 3 missing readings and closes on the fourth. |
    
    <figure style="margin:16px 0;break-inside:avoid;page-break-inside:avoid"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ncc-03-account-create.png" alt="The Add tab of the Add/Edit Account form with the Name, Identifier, Timezone, Anomaly Severity levels, Closing Window, and Max Data Breaks fields, and the Add and Reset buttons." style="max-width:100%;height:auto"><figcaption>The Add tab of the Add/Edit Account form. The values shown are examples.</figcaption></figure>
    
5.  At the bottom of the form, click the **Add** button.
6.  Click the **List** tab, and then, in the **Search Account Name** box, type the account name to make sure that the account is listed.
7.  To verify the values, in the row for the account, click the three-dot **Actions** button, click **Edit**, and then check the saved values.
8.  To work in the new account, open a **Topology** or **Monitoring** page, and then, in the account list in the upper-right corner, select the account. Control Center pages show and save the settings of the selected account.

## <span id="existing-account"></span>To change the values for an existing account {#to-change-the-values-for-an-existing-account}

1.  In the New HEAL UI, on the navigation bar, click **Control Center**.
2.  Click **System Settings**, and then click the **Accounts** card.
3.  On the **List** tab, in the **Search Account Name** box, type the account name.
4.  In the row for the account, click the three-dot **Actions** button, and then click **Edit**.
5.  On the **Edit** tab, make sure that the account name is correct, and then change the **Anomaly Severity levels**, **Closing Window**, or **Max Data Breaks** values. The table in the preceding procedure describes the fields.
6.  Click **Save**.
7.  To verify, repeat steps 3 and 4, and then check the saved values.

## Next step {#next-step}

[Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md)
