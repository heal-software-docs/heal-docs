---
title: "Managing Applications"
description: "Create applications, verify environment and timezone, and configure application anomaly settings in the Control Center."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.098Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f16f7fc8-3c37-4bb7-a723-fc6372150a92"
---

**HEAL UI**

Applications group the services in an account. Create the application with the approved environment, timezone and application type, then review its anomaly settings before configuring the services beneath it.

## Before you start {#before-you-start}

Sign in with permission to change the account and confirm the account selector before creating a record. Have the approved application name, environment, timezone, type and any identifier or parent mapping ready. See [Create and manage accounts](control-center-administration-guide-account.md) for account selection and [Control Center Overview](control-center-overview.md) for Control Center navigation.

## <span id="application-list"></span>Open and review applications {#open-and-review-applications}

**Path:** Control Center &gt; Topology &gt; Applications &gt; Application &gt; List.

Select the **Applications** card under Topology. The list tab is named **Application**. Search for the intended application and check existing records before adding another.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ncc-05-app-list.png" alt="Application List showing application identity, timezone, tagged services, environment, tags and Actions" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Application list for the selected account.</figcaption></figure>

| Column | What to check |
| --- | --- |
| Name / Timezone | Application identity and the timezone used for this application. |
| Tagged Services | Number of services linked to the application. |
| Environment | The environment assigned to this application. |
| Last Modified By / On | Who last changed the record and when. |
| Application Tags | Tags assigned to the application. |
| Actions | Open **Edit application** to review an existing record, or **Anomaly Settings** to configure its anomaly rules. |

## <span id="create-application"></span>Create an application {#create-an-application}

**Path:** Control Center &gt; Topology &gt; Applications &gt; Application &gt; Add.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ncc-06-app-create.png" alt="Application creation form with name, identifier, parent application, environment, timezone and application type" style="max-width:100%;height:auto;border:1px solid #d6e4f0;border-radius:6px"><figcaption>Application creation fields. An asterisk marks a required field.</figcaption></figure>

| Field | Required | What to enter |
| --- | --- | --- |
| Application Name | Yes | The approved application name. |
| Application Identifier | No | The agreed identifier, when used. |
| Parent Application Name | No | The parent from the approved application structure, when used. |
| Environment | Yes | The environment for this application. |
| Timezone | Yes | The application timezone. |
| Application Type | Yes | The application type from the available list. |

1.  Check the account, then open the **Add** tab under **Application** to display the form.
2.  Complete the application fields and select the **Add** button to save the record.
3.  Return to **List**. Verify the application name, environment and timezone.

Do not assume that the **Parent Application Name** field changes how thresholds are inherited. An application starts with the applicable account anomaly settings; configure application-specific values through its Actions menu after creation.

## <span id="application-anomaly-settings"></span>Configure application anomaly settings {#configure-application-anomaly-settings}

**Path:** Control Center &gt; Topology &gt; Application &gt; List &gt; Actions &gt; Anomaly Settings.

1.  Locate the application in List and select **Actions &gt; Anomaly Settings**. The dialog title is **Set Threshold**.
2.  Under **Severity Levels**, select the required levels that are available from the account. A level disabled at the account cannot be enabled here.
3.  In **Anomaly Configurations**, review both collection-interval groups: **Greater than or equal to 1hr** and **Less than 1hr**.
4.  Enter **Persistence** and **Suppression** for each enabled severity in both groups.
5.  Review **Closing Window** and **Max Data Breaks**. Keep the applicable values or enter the approved application values.
6.  Select **Save**, reopen the same application dialog and verify the saved settings.

Persistence and Suppression start at application scope and can be set more specifically for a service or metric. Application values for Closing Window and Max Data Breaks replace account values for the services that use them; a service can have its own values. Numeric CPU, component and transaction threshold values are configured separately for the service or individual metric. Follow [Set anomaly settings for an application or a service](mltg-set-anomaly-settings.md#set-the-anomaly-settings) for field ranges, interval groups and numeric rules.

**Before saving live changes:** changing active anomaly settings closes open anomalies in the affected scope and restarts violation tracking. Record the current settings and affected anomalies, then use [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value) to plan the change.

## Next steps {#next-steps}

Continue with [Managing Services](managing-services.md) to create and verify the application's services, then use [Managing Connections](managing-connections.md) to record the required service relationships.
