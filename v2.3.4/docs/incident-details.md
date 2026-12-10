---
title: "Incident Details"
description: "Read an incident's timings, type, status, impacted entities, and linked early warning."
reading_time: 1
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:37.370Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ea702e88-3851-4ad0-b4a0-44e8916a1ce4"
---

Open the Incident Details page to read everything HEAL’s AIOps engine knows about a specific incident: when it started and ended, what kind of incident it is, the entities affected, the linked early warning, and the chatbot for follow-up questions.

## Open an incident {#open-an-incident}

From the **Incidents** page, click any **Incident ID** to open its details.

![Incident Details page](https://docs.healsoftware.ai/v2.3.4/assets/media/id_25f9313a5d_047b76163924-r1.png)

## What’s in the header {#what-s-in-the-header}

-   **Started On.** When the incident began.
-   **Ended On.** When the incident closed.
-   **Status.** Whether the incident is **open**, **closed**, or **upgraded** (an Early Warning escalated to a Problem).
-   **Type.** **Problem**, **Early Warning**, or **Info**.
-   **Service Ticket ID.** Linked ticket identifier.
-   **Warning details.** Linked early-warning information.
-   **Related incidents.** Other incidents tied to this one (if any).
-   **Impacted entities.** Applications, services, and other resources affected.
-   **Total event count.** Total events in the incident, broken into **Problem**, **Early Warning**, and **Info**.

## RCA Assist {#rca-assist}

Click the **RCA Assist** (expand) icon to open the **HEAL Chatbot** panel — the Gen AI assistant — for AI-generated answers about this incident. Click the same icon to minimize it.

Next

-   [Early Warning](early-warning.md) — act before user-facing issues occur.
-   [Root Cause Analysis](root-cause-analysis.md) — automated RCA in HEAL.
-   [Solution Recommendation](heal-aiops-solution-recommendation.md) — suggested fixes for the identified root cause.
-   [Gen AI assistant (HEAL Chatbot)](gen-ai-assistant-heal-chatbot.md) — ask incident questions in plain English.
