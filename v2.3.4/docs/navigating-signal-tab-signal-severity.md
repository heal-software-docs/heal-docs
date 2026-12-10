---
title: "Signal Severity, Status & Filters"
description: "Interpret signal type, severity, and status, and filter the signals list."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.844Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "14acde9d-a78a-4fd1-877e-7bfc8aa4259b"
---

## Signal Type, Severity, and Status {#signal-type-severity-and-status}

| Signal | Meaning | Severity | Status |
| --- | --- | --- | --- |
| **Problem** | User-facing transactions are affected. | **Severe** for failed, timed-out, or unknown entry-point transactions; **Default** when transactions slow while failures remain normal. | Open or Closed. **Open** is set when the Problem is created. **Closed** is set when every affected transaction metric with events returns to normal. |
| **Early Warning** | A service is abnormal while the entry-point transaction remains unaffected. | **Severe** when at least one contributing event is severe; otherwise **Default**. | Open, Closed, or Upgraded. **Open** is set when the Early Warning is created. **Closed** means it resolved before becoming a Problem. **Upgraded** means entry-point requests became affected and the condition escalated to a Problem. |
| **Info** | An informational event associated with an Info KPI or category and not directly with performance or availability. | Severe or Default as assigned by the event or configuration. | Open or Closed. |

Grouping behavior, such as one active Info signal for a service and category, is separate from signal status.

## Filter signals {#filter-signals}

### Filter Lead Signals {#filter-lead-signals}

**1\. Click the filter icon** in the Lead Signals section.

![Lead Signals filter panel](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0489fb4576_9ff51135f8ac.png)

**2\. Fill in the filters and click Apply.**

-   **Timestamp.** Start and end date and time.
-   **Signal Type.** Problem or Early Warning.
-   **Severity.** Severe or Default.
-   **Status.** Open, Closed, or Upgraded.
-   **Applications.** One or more applications.

### Filter Info Signals {#filter-info-signals}

**1\. Click the filter icon** in the Info Signals section.

![Info Signals filter panel](https://docs.healsoftware.ai/v2.3.4/assets/media/id_29f81550ba_6d1c4610f0cb.png)

**2\. Fill in the filters and click Apply.**

-   **Severity.** Severe or Default.
-   **Metric Category.** Specific performance or availability metric category.
-   **Service.** One or more services.
-   **Applications.** One or more applications.

## Solution Recommendation {#solution-recommendation}

When HEAL raises a Problem or Early Warning, it suggests the top three solutions for the root cause. The recommendations are based on historical tickets HEAL has organized into categories like disk issues or database out-of-memory errors.

Click the message icon in the **Solution Recommendation** column to open the recommendations.

![Solution Recommendation popup](https://docs.healsoftware.ai/v2.3.4/assets/media/id_76619e973c_04827dca6586.png)

Each recommendation includes:

-   **Solutions.** The proposed fix for the Problem or Early Warning.
-   **Confidence Score.** How confident HEAL is in the suggestion.
-   **Useful or Not Useful.** Thumbs up if the solution worked, thumbs down if it did not.
-   **Feedback.** Free-text feedback to improve future recommendations.

For more on suggested solutions, see [View Solution Recommendation](view-solution-recommendation.md).

Next

-   [How HEAL Detects Signals](aiops-how-detection-works.md) — the AIOps detection logic behind Problems and Early Warnings.
-   [View Early Warning Report](view-early-warning-report.md) — open one Early Warning.
-   [View Problem Report](view-problem-report.md) — open one Problem.
-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace the root cause of a signal.
