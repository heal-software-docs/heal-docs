---
title: "Solution Recommendation"
description: "How HEAL suggests the three most likely remedies for a signal, with confidence scores."
reading_time: 2
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.444Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "00a970b1-15b5-4ee1-be8c-d34edb5cfdb1"
---

**Interface note:** The screenshot below shows the classic interface; a current-interface capture of this screen is not yet available. The behaviour described is unchanged.

When HEAL raises a Problem or Early Warning, it does more than point at the root cause — it proposes how to fix it. Solution Recommendation suggests the three most likely remedies for a signal, each with a confidence score, so teams can move from diagnosis to resolution without starting the investigation from scratch.

Recommendations pair with [Root Cause Analysis](root-cause-analysis.md): RCA tells you what went wrong, Solution Recommendation tells you what has fixed it before.

## How recommendations are generated {#how-recommendations-are-generated}

HEAL mines your historical incident tickets and organizes past resolutions into solution categories — for example, disk cleanup procedures or database out-of-memory fixes. When a new signal is raised, the engine matches its root cause against these categories and ranks the candidate fixes, surfacing the **top three** on the signal report.

![Solution Recommendation tab](https://docs.healsoftware.ai/v2.4.2/assets/media/id_6128be1e28_6436a2401333.png)

## Reading the Confidence Score {#reading-the-confidence-score}

Every recommendation carries a **Confidence Score** that reflects how closely the current signal matches the incidents that fix resolved in the past:

-   **High.** A strong historical match — validate quickly and apply.
-   **Medium.** A plausible fix — review the linked root cause before acting.
-   **Low.** Treat as a starting hypothesis, not an instruction.

**Validate first.** Confirming a recommendation against the root cause before applying it lowers the risk of introducing new issues or making the existing one worse.

## Where recommendations appear {#where-recommendations-appear}

-   **Solution Recommendation tab** on the Incident Details signal report (Warning or Problem).
-   **Signals list quick view** — the message icon in the Solution Recommendation column opens a popup summary.
-   **RCA Assist** — where the optional assistant is enabled and available, ask the chatbot for suggested fixes alongside its root-cause narrative.

## The feedback loop {#the-feedback-loop}

Each recommendation includes **Useful** / **Not Useful** buttons and a free-text feedback field. Marking whether a fix worked feeds directly back into the ranking model, so confidence scores sharpen and future signals get faster, more accurate suggestions.

Next

-   [View Solution Recommendation](view-solution-recommendation.md) — step-by-step in the UI.
-   [Root Cause Analysis](root-cause-analysis.md) — how HEAL finds what went wrong.
-   [Gen AI Assistant (HEAL Chatbot)](gen-ai-assistant-heal-chatbot.md) — ask incident questions in plain English.
