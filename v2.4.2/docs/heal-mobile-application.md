---
title: "Using the HEAL Mobile App"
description: "Install the Android companion app and review incidents from your phone."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.546Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "85d8ceef-20e4-42bd-bfa2-f7781fd62f89"
---

The **HEAL Mobile App** is HEAL's companion app for on-call users. It lets you check application health, review incidents, and drill into events from your Android device so you can respond to problems while away from the web console.

This guide walks you through installing, configuring, and using the HEAL Mobile App.

**Looking for something else?** To monitor your own customer-facing mobile applications, see [Mobile App Monitoring Dashboard](mobile-applications-monitoring.md). This article is about HEAL's on-call companion app, not mobile-app monitoring.

## Prerequisites {#prerequisites}

Before installing the app, confirm that you have:

-   An approved HTTPS HEAL mobile endpoint with a valid certificate.
-   Available mobile backend and Keycloak/SSO services.
-   Required DNS, VPN, or network access and an authorized HEAL account.
-   An Android device and app build that your administrator confirms are compatible with the installed backend.

Administrators can use [HEAL Companion Mobile App Backend Setup](heal-mobile-app-backend-setup.md) for backend configuration.

## Download and Install the App {#download-and-install-the-app}

1.  Obtain the approved APK from your HEAL administrator or controlled software-distribution channel. Do not download it from an unverified website or share it outside approved channels.
2.  Confirm compatibility with the installed mobile backend and verify the package signature or organization-provided checksum.
3.  Install it according to your mobile-device policy. Enable installation from an approved source only for the installation, and disable it afterward if policy requires.

## Configure the endpoint {#configure-the-endpoint}

The first time you open the app, point it at your organization's HEAL mobile server:

1.  Open the **HEAL Mobile App** from your app drawer or home screen.
2.  On the **Welcome** screen, enter the endpoint address of your HEAL mobile server, for example **https://&lt;your-heal-mobile-endpoint&gt;**. The address is saved for future use. Tap **Continue**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p012_01.png" alt="Welcome to HEAL screen with a field to enter the HEAL mobile server endpoint and a Continue button" style="max-width:340px;width:100%;border:1px solid rgb(221, 221, 221);border-radius:8px;margin:10px 0px"></figure>
    
3.  Tap **Login using SSO** to start the single sign-on process.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p013_01.png" alt="HEAL mobile app screen with the Login using SSO button" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

**Note:** If the endpoint address is not valid, the connection is dropped and you are returned to the Welcome screen.

## Log in {#log-in}

1.  On the **Login** page, enter your **Username**, **Password**, and the **CAPTCHA** text shown. Tap **Log In**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p014_01.png" alt="HEAL mobile app Login page with Username, Password, and CAPTCHA fields and the Log In button" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
2.  On the **Welcome** page, select your **Account** from the dropdown and tap **Proceed** to start monitoring.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p015_01.png" alt="Welcome page with an account dropdown and the Proceed button" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

## Use the app {#use-the-app}

After you select an account and tap **Proceed**, the **Dashboard** opens with an overview of your applications and their statuses.

### View incidents for an application {#view-incidents-for-an-application}

1.  On the **Dashboard**, tap an application to open its **Incidents** dashboard, which lists the incidents for that application.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p017_01-r1.png" alt="Incidents dashboard showing incident cards with status, application, and time details" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
2.  To narrow the list, tap the **filter** icon in the top-right corner. You can filter incidents by:
    
    -   **Application**
    -   **Services**
    -   **Severity** — select from the labels shown by your installed app.
    -   **Type** — **Problem** or **Early Warning**
    -   **Status** — **Open**, **Closed**, or **Upgraded**
    -   **Duration** — a quick range or a custom start and end time
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p020_01.png" alt="Filters panel with the Severity tab selected showing All, Severe, and Default options" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"><figcaption data-heal-recheck="mobile-severity-caption">Screenshot labels: All, Severe and Default. Confirm the available severity labels in your installed app; this screenshot does not establish a mapping to the web UI's Low, Warning and Critical levels.</figcaption></figure>
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p021_01.png" alt="Filters panel with the Type tab selected showing All, Problem, and Early Warning options" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

### Drill into an incident {#drill-into-an-incident}

1.  In the **Incidents** dashboard, tap an incident to open the **Incident details** page, which shows the workload and behavior events for that incident.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p024_01.png" alt="Incident details page showing Workload events and Behavior events for an incident" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
2.  Tap any event to open its **Event summary**, which shows the service, the KPI violated, the threshold, and the observed value for that event.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p025_01-r1.png" alt="Event summary showing an Errors event with Service, KPI Violated, Threshold, and Observed Value details" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

### Switch accounts, change settings, and log out {#switch-accounts-change-settings-and-log-out}

1.  On the **Dashboard** or **Incidents** dashboard, tap the hamburger menu icon (☰) to open the menu. From here you can switch the **Account**, open **Settings**, and **Log out**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p027_01.png" alt="HEAL mobile app navigation menu showing Account, Settings, Logout, and the app version" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
2.  In **Settings**, you can change the **timezone**, the **theme** (System, Light, or Dark), and the **HEAL mobile server endpoint**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mob_p028_01.png" alt="Settings screen showing Timezone, Theme options, and the HEAL mobile server endpoint field" style="max-width:340px;width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

**Next**

[Mobile App Monitoring Dashboard](mobile-applications-monitoring.md) — [Navigating to the HEAL UI](navigating-to-the-heal-ui.md)
