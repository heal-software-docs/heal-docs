---
title: "Using the Signals List"
description: "Filter, inspect, and export Problem, Early Warning, and Info signals from the Signals tab."
reading_time: 4
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:36.384Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cdc72da1-1645-4222-8023-6f665c148c53"
---

## What you can do here {#what-you-can-do-here}

-   See every Problem, Early Warning, and Info Signal.
-   Read each signal’s type, severity, status, and description.
-   See the affected applications and services.
-   Filter by timestamp, type, severity, or status.
-   Download the list as CSV.

## Open the Signals tab {#open-the-signals-tab}

Sign in to the HEAL UI and click the **Signals** tab. From the Signals List, switch between **Lead Signals** and **Info Signals**.

### Lead Signals view {#lead-signals-view}

Pick **Lead Signals** to see all Problems and Early Warnings.

![Lead Signals view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ffbd247690_e3dcd1a35bd3.png)

**1\. Lead Signals.** Real-time Early Warnings and Problems on service behavior and transactions.

**2\. Info Signals.** System changes that do not directly affect performance or availability.

**3\. Filter.** Open the filter panel to narrow the list.

**4\. Download.** Export the list as CSV.

**5\. Signal Type.** `P` for Problem, `EW` for Early Warning.

**6\. Signal Id.** Unique identifier for the signal.

**7\. Severity.** Severe or Default.

**8\. Description.** The signal description with the affected applications and services.

**9\. Status.** Open, Closed, or Upgraded.

**10\. Affected Applications.** The application the affected service belongs to, plus applications of any downstream services.

**11\. Events Count.** Total events inside the signal.

**12\. Last Event Timestamp.** When the most recent event occurred.

**13\. Signal Occurrence Timestamp.** When the signal was first generated.

**14\. Signal Closure Timestamp.** When the signal closed.

**15\. Solution Recommendation.** Top three suggested solutions for the root cause. Click to read them and rate them. See [View Solution Recommendation](view-solution-recommendation.md).

### Info Signals view {#info-signals-view}

Pick **Info Signals** to see informational notifications on system changes that do not directly affect performance or availability.

**My Profile preference.** If a user has selected only Info Signals in My Profile, the Signals List opens on the Info Signals view by default.

![Info Signals view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b7283e4f02_71417329be84-r1.png)

**1\. Info Signals.** Notifications on system changes that do not directly affect performance or availability.

**2\. Lead Signals.** Switch back to Problems and Early Warnings.

**3\. Filter.** Open the filter panel.

**4\. Signal Id.** Unique identifier for the signal.

**5\. Description.** The signal description with affected applications and services.

**6\. Metric Category.** Which performance or availability metric category the signal is tied to.

**7\. Service.** The service affected by the signal.

**8\. Applications.** Applications linked to the affected service and to any downstream services.

**9\. Total Events.** Info events that make up the signal.

**10\. Detected On.** When the signal was first detected.

To inspect a signal, **click the events count** in any row to see the Info events for that signal. Click the instance name to open Service Details.

![Info Signal events](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1f3429c846_8158702fc0a7.png)

## Signal types {#signal-types}

At a glance:

| Signal type | Trigger | Severity | Statuses |
| --- | --- | --- | --- |
| **Problem** | Transactions at an entry-point service fail or slow down. | Severe (failed, timed-out, or unknown transactions) or Default (slowing down). | Open, Closed. |
| **Early Warning** | One or more services behave abnormally while entry-point transactions are still fine. | Severe (at least one anomaly marked severe) or Default. | Open, Closed, Upgraded. |
| **Info** | A change on an Info KPI that does not affect performance or availability. | Severe or Default, as assigned by the event or configuration. | Open or Closed. Grouping is described below. |

### Lead Signals {#lead-signals}

Lead signals catch potential issues early. Two types:

**Early Warning.** Triggered when one or more services behave abnormally but transactions at entry-point services are still fine. Transaction or request volume breaches count as Early Warnings. The goal is to give you diagnostic data before a slowdown reaches end users. An Early Warning is severe if at least one of its anomalies is marked severe (admins set this in the Control Center).

**Problem.** Triggered when one or more services behave abnormally and transactions at entry-point services either fail or slow down (timed-out and unknown transactions count as failures). A Problem is a set of related incidents that may share a common cause or impact end users. Severe for failed, timed-out, or unknown entry-point transactions; Default when entry-point transactions slow while failures remain normal.

### Info Signals {#info-signals}

Info Signals are separate from Problems and Early Warnings. Info events do not show up in the timeline of a Problem or an Early Warning.

**How they are generated.** When HEAL raises an event on an Info KPI, that event becomes part of an Info Signal. Every user assigned to the application gets the notification. Info KPI changes are informational rather than performance-impacting.

**Info metric categories.** Set them up in the Control Center. Every metric in an Info category is an Info metric and feeds Info Signals. Other categories feed Lead Signals. Users can choose which Info alerts they want to receive.

**Mutually exclusive.** Info and Lead Signals do not overlap. There can be one Info Signal per Info metric category per service at a time. If multiple events hit the same metric category and service at 12:00 PM, they all become part of one signal. New events at 12:01 PM start a new signal.
