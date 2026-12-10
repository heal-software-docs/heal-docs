---
title: "Using the Signals List"
description: "Filter, inspect, and export Problem, Early Warning, and Info signals from the Signals tab."
reading_time: 5
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.363Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "512159d8-0eec-4674-880a-370264ba15e2"
---

**Classic HEAL UI**

**Interface note:** For incident investigation in the new HEAL UI, see [Incident Details](incident-details.md).

## What you can do here {#what-you-can-do-here}

-   See every Problem, Early Warning, and Info Signal.
-   Read each signal’s type, severity, status, and description.
-   See the affected applications and services.
-   Filter by timestamp, type, severity, or status.
-   Download the list as CSV.

## Open the Signals tab {#open-the-signals-tab}

Sign in to the HEAL UI and select **Signals**. Check the account, time range and timezone, then select **Lead Signals** or **Info Signals**. Use **Search By ID/Description** on Lead Signals to locate a known record.

### Lead Signals view {#lead-signals-view}

Pick **Lead Signals** to see all Problems and Early Warnings.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mtvudmq4_t25fa74b8-r1.png" alt="Signals tab with numbered callouts for signal type, severity, status, anomaly count and event times"><figcaption class="fd-image-caption">Lead Signals view</figcaption></figure>

**1\. Lead Signals.** Real-time Early Warnings and Problems on service behavior and transactions.

**2\. Info Signals.** System changes that do not directly affect performance or availability.

**3\. Filter.** Open the filter panel to narrow the list.

**4\. Download.** Export the list as CSV.

**5\. Signal Type.** `P` for Problem, `EW` for Early Warning.

**6\. Signal Id.** Unique identifier for the signal.

**7\. Severity.** One of the three severity levels — **Low**, **Warning**, or **Critical**.

**8\. Description.** The signal description with the affected applications and services.

**9\. Status.** Open, Upgraded, Downgraded, or Closed. A signal reads **Upgraded** when an Early Warning escalated to a Problem, and **Downgraded** when a Problem returned to Early Warning because its entry-point transaction violations stopped.

**10\. Applications.** The application the affected service belongs to, plus applications of any downstream services.

**11\. Anomaly Count.** The number of anomalies correlated by the signal. It does not count raw readings or Timeline events. Instance, cluster and group-attribute evaluations can each contribute separate anomalies.

**12\. Last Event Time.** When the most recent event occurred.

**13\. Started On.** When the signal was first generated.

**14\. Ended On.** When the signal closed.

Every column with a caret beside its heading can be sorted, and the total count with its page arrows sits above the list on the right. Sorting on **Severity** or **Anomaly Count** is the quickest way to bring the signals worth triaging to the top.

### Info Signals view {#info-signals-view}

Pick **Info Signals** to see informational notifications on system changes that do not directly affect performance or availability.

**My Profile preference.** If a user has selected only Info Signals in My Profile, the Signals List opens on the Info Signals view by default.

**Screenshot context.** The Info Signals list and event-popup captures below illustrate those controls with example dates and accounts. **Total Events** is an Info event count; it is separate from Lead Signals **Anomaly Count**. Use the v2.4.1 severity labels **Low**, **Warning** and **Critical**, as described in [Signal Severity, Status &amp; Filters](navigating-signal-tab-signal-severity.md).

![Info Signals view](https://docs.healsoftware.ai/v2.4.1/assets/media/id_b7283e4f02_71417329be84-r1.png)

**1\. Info Signals.** Notifications on system changes that do not directly affect performance or availability.

**2\. Lead Signals.** Switch back to Problems and Early Warnings.

**3\. Filter.** Open the filter panel.

**4\. Signal Id.** Unique identifier for the signal.

**5\. Description.** The signal description with affected applications and services.

**6\. Metric Category.** The Info metric category associated with the signal, such as Config Watch.

**7\. Service.** The service affected by the signal.

**8\. Applications.** Applications linked to the affected service and to any downstream services.

**9\. Total Events.** Info events that make up the signal. This is an event count, separate from the Lead Signals **Anomaly Count**.

**10\. Detected On.** When the signal was first detected.

To inspect a signal, **click the events count** in any row to see the Info events for that signal. Click the instance name to open Service Details.

![Info Signal events](https://docs.healsoftware.ai/v2.4.1/assets/media/id_1f3429c846_8158702fc0a7.png)

## Signal types {#signal-types}

At a glance:

| Signal type | Trigger | Severity | Statuses |
| --- | --- | --- | --- |
| **Problem** | Transactions at an entry-point service fail or slow down. | Low, Warning, or Critical. | Open, Upgraded, Downgraded, Closed. |
| **Early Warning** | One or more services behave abnormally while entry-point transactions are still fine. | Low, Warning, or Critical. | Open, Upgraded, Downgraded, Closed. |
| **Info** | A change on an Info KPI that does not affect performance or availability. | Low, Warning, or Critical. | Open or Closed. Grouping is described below. |

### Lead Signals {#lead-signals}

Lead signals catch potential issues early. Two types:

**Early Warning.** Triggered when one or more services behave abnormally but transactions at entry-point services are still fine. Transaction or request volume breaches count as Early Warnings. The goal is to give you diagnostic data before a slowdown reaches end users. An Early Warning carries one of the three severity levels — Low, Warning, or Critical. Which levels are enabled, and the thresholds behind them, are configured in the Control Center; see [Set KPI thresholds for a service](mltg-set-service-thresholds.md) and [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value).

**Problem.** Triggered when one or more services behave abnormally and transactions at entry-point services either fail or slow down (timed-out and unknown transactions count as failures). A Problem is a set of related incidents that may share a common cause or impact end users. A Problem carries one of the three severity levels — Low, Warning, or Critical.

**Violations, anomalies, and events.** A single KPI value that breaches an enabled threshold level is a **violation**, not an alert on its own. HEAL opens an **anomaly** once that level’s persistence count is met, then updates the same anomaly in place for as long as the breach continues; the entries on its timeline are its **events**. A signal groups the anomalies raised across the affected service path.

### Info Signals {#info-signals}

Info Signals are separate from Problems and Early Warnings. Info events do not show up in the timeline of a Problem or an Early Warning.

**How they are generated.** When HEAL raises an event on an Info KPI, that event becomes part of an Info Signal. Notification delivery follows the configured application and user preferences; see [Signal Notifications](signal-notifications.md). Info KPI changes are informational rather than performance-impacting.

**Info metric categories.** Set them up in the Control Center. Every metric in an Info category is an Info metric and feeds Info Signals. Other categories feed Lead Signals. Users can choose which Info alerts they want to receive.

**Mutually exclusive.** Info and Lead Signals do not overlap. There can be one Info Signal per Info metric category per service at a time. If multiple events hit the same metric category and service at 12:00 PM, they all become part of one signal. New events at 12:01 PM start a new signal.
