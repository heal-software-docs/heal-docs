---
title: "Incident Details"
description: "Read an incident's timings, type, status, impacted entities, and linked early warning."
reading_time: 2
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T05:57:04.413Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "285c0a74-a8fb-454e-96eb-47530fb513dd"
---

**HEAL UI**

**Interface note:** For signal investigation in the classic HEAL UI, see [Using the Signals List](navigating-signal-tab-what-you-can-do-here.md).

Open the Incident Details page to review an incident’s timing, description, status, related incidents, impacted entities and available root-cause evidence. The optional chatbot can support follow-up questions where it is available.

## Open an incident {#open-an-incident}

Click the **Incidents** icon in the left navigation to open the incident list:

1.  Pick the **Application**, then narrow the list with **Service**, **Type**, **Status** and **Severity**. Set the date range at the top right.
2.  Read the summary cards **Open** and **Closed**. The cards **Upgraded** (Early Warning upgraded) and **Downgraded** (Problem downgraded) appear only when HEAL has data for them.
3.  Scan the list of incidents, then click an **Incident Id** to open its details.
4.  To see the anomalies of an incident, click the colored bar in the **No of Anomalies** column; see [View the Anomaly Life Cycle](view-anomaly-life-cycle.md).

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-incidents-list.png" alt="The Incidents page with the Open and Closed cards and the list of incidents. The Incident Id and the anomaly bar of the first incident are highlighted."><figcaption class="fd-image-caption">The Incidents page</figcaption></figure>

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-incident-page.png" alt="The page of a closed incident with its times and status, the cards Impacted Entities and Category Wise Anomalies, and the root cause."><figcaption class="fd-image-caption">The page of an incident</figcaption></figure>

## What’s in the header {#what-s-in-the-header}

The fields and sections below describe a **closed Early Warning**. Open-incident and Problem layouts are not covered here; use the labels shown on the incident you open.

-   **Started On.** When the incident began.
-   **Ended On.** When the incident closed.
-   **Service Ticket Id.** Linked ticket identifier.
-   **Warning.** The incident description.
-   **Status.** The incident’s displayed state, such as Closed. Read the state shown on the incident you open.
-   **Related Incident(s).** Other incidents tied to this one, if any.

## What’s below the header {#what-s-below-the-header}

-   **Impacted Entities.** The affected applications, services and infrastructure, for example hosts.
-   **Category Wise Anomalies.** One card for each metric category that has anomalies, for example Memory. The card shows how many applications and services are affected. The number in the heading is the number of categories.
-   **Root Cause.** The root-cause description, when one is available.
-   **Service Dependency Map.** The service dependency map for the incident, when one is available.
-   **Sequence of events.** A chart of volume, response time and events across the incident’s time range.

## RCA Assist {#rca-assist}

Where the optional assistant is available, use the incident-page chatbot icon, called **RCA Assist** in these instructions, to open the **HEAL Chatbot** for questions about the selected incident. The icon may be unlabeled. If it is missing or does not open the panel, confirm that the assistant is enabled and available with your HEAL administrator.

Next

-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [Root Cause Analysis](root-cause-analysis.md) — automated RCA in HEAL.
-   [Solution Recommendation](heal-aiops-solution-recommendation.md) — suggested fixes for the identified root cause.
-   [Gen AI assistant (HEAL Chatbot)](gen-ai-assistant-heal-chatbot.md) — ask incident questions in plain English.
