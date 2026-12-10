---
title: "Viewing Solution Recommendations"
description: "Review the top solution recommendations HEAL proposes for a signal's root cause."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:27.824Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "67efe43a-49de-4451-8f31-15e7ac7f7be9"
---

**Classic HEAL UI**

When recommendations are available for a Problem or Early Warning, HEAL presents up to three suggested solutions for the root cause. The recommendations come from historical tickets that HEAL has organized into categories like disk issues or database out-of-memory errors.

**Validate before acting.** A recommendation is supporting evidence, not an approved production change. Confirm applicability, scope, permissions, safeguards, and rollback through the organization’s change process.

**Screenshot context.** These captures illustrate the Solution Recommendation controls. Their report headers use earlier severity labels, including Severe. In v2.4.1, read severity as **Low**, **Warning** or **Critical**; see [Signal Severity, Status &amp; Filters](navigating-signal-tab-signal-severity.md).

## Open Solution Recommendation {#open-solution-recommendation}

**1\. Open the Signals tab.** See [Navigating Signal Tab](signals-list/index.md).

**2\. Click the Signal ID** in the list, or click the link in an email notification, to open the Signal Report.

**Quick view.** Click the message icon in the **Solution Recommendation** column on the Signals list to read a short summary of the suggested solutions in a popup.

**3\. Open the Solution Recommendation tab** on the Signal Report (Warning or Problem report).

![Solution Recommendation tab](https://docs.healsoftware.ai/v2.4.1/assets/media/id_6128be1e28_6436a2401333.png)

## What’s on the screen {#what-s-on-the-screen}

The Solution Recommendation tab on the right pane shows:

**Description.** A summary of the signal.

**Recommended action(s).** The proposed fix for the Problem or Early Warning.

**Confidence Score.** How confident HEAL is in the suggestion.

**Useful or Not Useful.** Thumbs up if the solution worked, thumbs down if it did not.

**Feedback.** Free-text feedback to improve future recommendations.

**Tip.** Leave feedback every time you use a recommendation. The confidence scores improve and future signals get faster, more accurate suggestions.

## Why use Solution Recommendation {#why-use-solution-recommendation}

-   **Faster shared understanding.** Helps IT teams understand the event and feeds future suggestions.
-   **Lower risk.** Validating a solution before applying it cuts the chance of new issues or making the existing one worse.
-   **Higher accuracy.** Validated solutions reduce errors and downtime, making sure the fix matches the problem.

Next

-   [Root Cause Analysis](using-the-root-cause-walk.md) — trace the cause of a signal.
-   [View ML Insights](view-ml-insights.md) — top metrics inside a signal.
-   [View Problem Report](view-problem-report.md) — open one Problem.
