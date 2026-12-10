---
title: "SMS Notifications: Prerequisites"
description: "What to have in place before you set up SMS notifications in HEAL: provider, network, platform, recipients and testing."
reading_time: 4
updated: "Oct 13, 2026"
updated_iso: "2026-10-13T11:41:04.001Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "e3c954f7-065b-4f8f-b812-53141b1f0a9e"
---

Check that the following are in place for SMS notifications in HEAL. Each item names the page that describes it in detail.

## SMS provider {#sms-provider}

-   An account with an SMS gateway provider, and the details that the HEAL SMS gateway settings ask for: the gateway address and port, the country code, the protocol, and the request parameters your provider requires, such as the sender ID and the parameters for the mobile number and the message, which HEAL fills in at run time. For an HTTP or HTTPS gateway, you also need the request method, the relative URL, and whether the provider accepts several mobile numbers in one request. See [Configure account mail, SMS, license and notification preferences](account-settings.md).
-   If your provider requires custom request headers or a JSON request body, contact HEAL support before you set up SMS. The SMS gateway settings have no fields for custom headers or a JSON body. See [Configure account mail, SMS, license and notification preferences](account-settings.md).
-   Do not assume support for SMPP, delivery receipts, two-way replies or a particular SMS vendor unless your deployment documentation states it. If you plan to use the TCP protocol option, confirm with HEAL support that it works with your provider. See [SMS Notifications](sms-notifications.md).
-   If your provider delivers only messages that match a registered template, HEAL's SMS messages must match a template registered with your provider. If HEAL values such as instance or KPI names can be longer than a template variable allows, ask HEAL support to shorten them. HEAL still sends a message that does not match, but the provider does not deliver it. See [Signal Notifications Templates](signal-notifications-templates/index.md) and [SMS alerts not working](sms-alerts-not-working.md).

## Network and security {#network-and-security}

-   The HEAL servers that send SMS can reach the gateway's host and port, and can resolve the gateway's host name if you use one. Your HEAL platform operator can tell you which servers these are. To test the path, run the SMS gateway check in [SMS Process](sms-process.md) from those servers, with your provider's details and your approved test number. A `200 OK` response shows only that the gateway received the request: the response body can still report an error, and it does not confirm that the message reached the phone.
-   If your gateway uses HTTPS, its certificate must be imported into the trust store that HEAL uses for SMS requests, whether or not your provider sends you a certificate file. This trust store does not include public certificate authorities, so without the import the requests fail with a certificate (PKIX) error. Your HEAL platform operator does this. See **Case 1** in [SMS Process](sms-process.md).

## Administrator access {#administrator-access}

-   An administrator who can open **Classic Control Center Admin &gt; Account &gt; Accounts &gt; Manage Account Settings** and edit the SMS gateway settings, for each HEAL account whose signals should be sent by SMS. SMS gateway settings are saved per account. See [SMS Notifications](sms-notifications.md).

## Recipients {#recipients}

-   Each recipient has a HEAL user with their mobile number as a contact number. If a country code is set in the SMS gateway settings, HEAL adds it in front of every contact number, so do not include the country code in the contact number as well. A user can have several contact numbers, separated by commas without spaces; all of them receive SMS notifications when SMS is enabled for that user. See [Managing Users](managing-users.md).
-   Each recipient's HEAL user is assigned the applications whose signals they should receive, in the **Access** section of the user in Control Center. See [Managing Users](managing-users.md).
-   Each recipient switches on **SMS Notifications** in **Classic HEAL UI &gt; My Profile &gt; Notifications &gt; Signal Notification** and sets a preference other than **Off** for each application, signal type and severity they want to receive. See [Signal Notifications](signal-notifications.md).

## Multi-level signal escalation (deployments with levels L1 to L7) {#multi-level-signal-escalation-deployments-with-levels-l1-to-l7}

These items apply if the notification preferences in your deployment offer levels L1 to L7, or if you plan to deploy multi-level signal escalation.

-   Your platform operator has deployed the multi-level signal escalation build and its database migration. See [Deploying Multi-Level Signal Escalation](deploying-multi-level-signal-escalation.md).
-   Your platform operator has made at least one escalation level active for the account (or for the application, if it has its own escalation levels), and L1 has at least one eligible user. The level each recipient selects is an active level; users whose selected level matches no active level are treated as opted out and receive no signal notifications. See [Multi-Level Signal Escalation](multi-level-signal-escalation.md).
-   If any recipient selects a level above L1, an administrator has saved the escalation durations for L2 to L7 in **Manage Account Settings &gt; Escalation Settings**. See [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md).
-   Each recipient selects an escalation level (L1 to L7) for each signal type and severity they want to receive. After an upgrade to v2.4.1, nothing is carried into the Warning columns, so set those too. See [Configuring Email Notifications for Multi-Level Escalation in HEAL UI](configuring-email-and-escalation-notifications.md).

## Testing {#testing}

-   An approved test mobile number, and an approved test application or an existing eligible signal, to check delivery before production. Do not create a production outage or change monitoring thresholds just to test. A saved setting or a successful gateway request alone does not confirm that the message reached the phone. See [SMS Notifications](sms-notifications.md) and [Multi-Level Signal Escalation](multi-level-signal-escalation.md).
