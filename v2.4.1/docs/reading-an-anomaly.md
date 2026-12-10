---
title: "Reading an Anomaly"
description: "Read an anomaly's status, timeline and behavior charts"
reading_time: 10
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.559Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "b6fad5f7-b7bb-4653-bbb6-dd683f29d8c7"
---

Classic HEAL UI · signal report.

> **Scope:** This guide covers reading an anomaly while you are triaging it — the status strip at the top of the report, the **Timeline** panel, and the instance **Behaviour** charts. For what an anomaly is and how it opens, updates and closes, see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md). Thresholds and anomaly settings are configured separately; see [About multi-level thresholds](mltg-about-multi-level-thresholds.md#where-you-set-each-value).

When you pick up a signal the questions are always the same: what breached, on which instance, how far outside its expected range it went, how bad it is now, and whether it is still running. The report answers all of them on one screen, and this page walks through it in the order you read it.

## Prerequisites {#prerequisites}

You need access to the signal and incident views where anomalies surface — see [Signals &amp; Events](user-guide-signals-events.md) for how to reach them and [How HEAL AIOps Detection Works](aiops-how-detection-works.md) for the underlying vocabulary. Nothing has to be configured to follow this guide.

## 1\. Open the report for the signal you are triaging {#1-open-the-report-for-the-signal-you-are-triaging}

Open the report from the signal you are working on. The page header names the report and the identifier of the record it belongs to, with a back control at the left that returns you to the view you came from.

At the right of the status row is a timezone selector. Every timestamp on the page — the start time and the timestamps on the timeline entries — is rendered in the timezone selected there, so check it before you line these times up against another system's logs.

## 2\. Read the status strip {#2-read-the-status-strip}

Immediately under the header, four fields describe the record as a whole.

| Field | What it tells you | How to interpret it |
| --- | --- | --- |
| **Status** | Where the record stands, shown as a badge. | The report remains *Open* while the record is active, including when its severity changes. This report-level status is separate from the state shown on individual timeline events. |
| **Severity** | The severity the record currently carries, shown as a badge. | For a signal, severity follows the latest violating event. It can therefore move from Low to Warning or Critical, and back down, while the signal remains open. |
| **Started** | Date and time the record began. | It does not move forward as the problem develops, so the gap between it and the current time is the age of the record. |
| **Ended** | Date and time the record finished. | A dash while the record is open; a timestamp after it closes. |

Two habits are worth forming here. First, treat **Severity** as a live value rather than a property fixed when the record was created: it follows the latest violating event and can move down as well as up. Second, read severity by its *name*. The words Low, Warning and Critical are the primary indicators; color is a supporting cue.

Below the strip, **Impact Summary** gives one line naming the service the events were raised in and the impact they may have. Further down the page you also get a service dependency map area — which states plainly when no map is available — and a **Related Signals** panel listing **Early Warning Signal(s)**, **Core Info Signal(s)**, **Config Watch Info Signal(s)** and **Batch Signal(s)**, each with its count or *None*.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-anomaly-report.png" alt="The report for a signal in HEAL: the status strip under the header showing Status Open, Severity Warning, Started 2026-08-25 14:54 and Ended --, with the timezone selector set to IST at the right. Below it the Impact Summary line, the Timeline panel of event entry cards on the left, an empty service dependency map area reading No Service Dependency Map Found, and the Related Signals panel listing Early Warning, Core Info, Config Watch Info and Batch signals, each None." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## 3\. Read the Timeline {#3-read-the-timeline}

The **Timeline** panel on the left is where the detail lives. Entries are grouped under a timestamp heading and rendered as cards: the card names the service, then gives *one sentence per event*. The latest entry sits at the top. Earlier entries are collapsed behind an expander at the foot of the stack, labelled with how many are hidden — it reads "1 more event" when a single earlier entry is folded away. Open it: the earlier entries are how the problem developed.

Threshold events follow one template (availability events shorten it — a down instance reads *&lt;Metric&gt; for &lt;Instance&gt; is Down, &lt;Severity&gt;, &lt;State&gt;*, with no value or expected clause):

```
<Metric> for <Instance> is <value> <Unit> (expected <expectation>), <Severity>, <State>
```

| Part | How to read it |
| --- | --- |
| Metric | The KPI that breached, in bold at the start of the sentence. |
| Instance | The instance the reading came from, rendered as a link — this is the fastest route to that instance's charts. |
| Value and unit | The reading that produced the event, followed by its unit as a word (for example *Percentage*). This is a single reading, not an average over the breach. |
| Expected | In brackets: where the reading should have been. See step 4. |
| Severity | Low, Warning or Critical — the severity of *this event*, which is not necessarily the severity of the earlier ones. |
| State | The state recorded with the timeline event, such as *Ongoing* or *Close*. Do not interpret this as the report-level Status badge. |

Example timeline entries:

-   CPU\_UTIL for SolarisHost is 28 Percentage (expected 40 Percentage and above), Low, Ongoing
-   CPU\_UTIL for SolarisHost is 82 Percentage (expected 20-80 Percentage), Critical, Ongoing

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-anomaly-timeline.png" alt="The same report with the Timeline expanded through its 84 more events control: a long run of timestamped entries under a date heading, each a single sentence such as Host Availability for Host-2 is Down, Critical, Ongoing, with the instance rendered as a link. Entries further down the stack carry the state Close instead of Ongoing." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## 4\. Read the expected range {#4-read-the-expected-range}

The bracketed clause states the range the reading was expected to fall in — not the breach condition — and it belongs to the *level the event was raised at*, so the same metric can show different expectations on different entries. It renders in two forms:

-   **A single bound.** "expected 40 Percentage and above" names one edge. The reading of 28 breached by falling under that edge, which is what a less-than (&lt;) level produces. For a greater-than (&gt;) rule, a normal value is at or below its limit. Compare the expected wording with the saved operator and value; the safe side of the bound depends on the operation.
-   **A range.** "expected 20-80 Percentage" names both edges of a band. The reading of 82 breached by landing outside it, which is what a not-between (&lt;&gt;) level produces — two values, and either side of the band is a breach.

The two examples above are the same metric on the same instance a few minutes apart: a one-sided expectation on its Low event and a two-sided one on its Critical event. That is normal, and it is the quickest way to tell which level an entry came from. The operations themselves are explained in [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md#levels-combine).

## 5\. Expect two entries for one KPI on a clustered component {#5-expect-two-entries-for-one-kpi-on-a-clustered-component}

When both cluster and instance rules are enabled for a component KPI, they evaluate the cluster-level value and individual instance readings independently. Either evaluation can raise its own anomaly after its applicable count requirements are met. One underlying problem can therefore produce separate cluster and instance anomalies; compare each against its own configuration and Timeline.

### The two can disagree at any given moment {#the-two-can-disagree-at-any-given-moment}

Cluster data has been observed arriving later than instance data. The practical consequence is that, at the instant you look, the two anomalies for one KPI may not be in the same state:

-   They can sit at different severities — the cluster-level anomaly still at Low while the instance-level one has already moved to Warning or Critical.
-   One can be open while the other has not opened yet, or has already closed.
-   The cluster-level entry can still be reporting an earlier reading than the instance-level one.

Cluster-level readings can arrive after instance readings, and the delay can vary with the collection pipeline. Compare the timestamps on the two entries rather than expecting a fixed offset or immediate alignment.

**Note:** A disagreement between the two anomalies for one KPI is not by itself evidence of a fault. Judge each on its own timeline, and give the cluster-level entry time to catch up before treating the difference as a problem.

### Do not treat them as duplicates {#do-not-treat-them-as-duplicates}

The instinct on seeing two entries for one KPI is to filter one of them out, or to switch off the thresholds behind it. Resist both. The two are not copies: they are evaluated against separate configurations, they can diverge as described above, and each carries information the other does not. Dropping the instance-level anomaly loses the identification of the member that breached; dropping the cluster-level anomaly loses the view of the clustered value, which can breach while no single instance looks unusual. (In HEAL, *suppression* means something narrower: it paces the update events on one anomaly and never hides one.)

## 6\. Check the instance Behaviour charts {#6-check-the-instance-behaviour-charts}

The event sentences tell you what breached; the charts tell you what shape the problem has. The metrics graphs are still served by the classic HEAL UI, so following the instance link from a timeline entry takes you out of the new UI: the instance detail view opens in the classic HEAL UI's layout. It opens with an attribute strip (instance name, component, and related fields) and these tabs:

```
Instance Detail > Behaviour - VM / Host
```

A **Behaviour - Component** tab and a **Workload** tab sit alongside it. Metrics are grouped in a searchable **Metric Categories** rail down the left, and some categories carry a colored marker. Above the cards you get the count of metrics, the count of metrics with no data, a **Severity:** legend for Low, Warning and Critical, a two-way **Events** / **All** toggle, and a search box for metrics.

Each metric is a card titled with the metric name and its unit in brackets — for example CPU\_UTIL (Percentage). Read the card like this:

-   **Markers show the breaches.** Readings are plotted against time, and breaching readings are drawn as severity-colored markers, so a glance tells you whether the breach is a spike, a plateau or a metric flapping in and out.
-   **Hover a point for its exact value.** The tooltip gives the time and the metric's value with its unit.
-   **Widen the window.** The time-range control at the top of the page — a preset range, a start date and the timezone — governs every card, so widen it to see the run-up.
-   **Empty cards mean no data.** Cards for metrics with nothing in the selected window render as a title only.

**Note:** The illustrated charts use markers to show readings that breached. Check the configured operators and values in [Set KPI thresholds for a service](mltg-set-service-thresholds.md), and read each chart's own legend. A violation marker does not necessarily represent a new event or anomaly.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-behaviour-chart.png" alt="The Behaviour - VM / Host view for a component instance with the Events/All toggle set to All. Each metric occupies a row across a time axis, with the legend Metric Not Collected, Metric Not Available, Metric Available and Event, and red Event markers along the Host Availability band. The metric categories are listed down the left." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/mlt-behaviour-metric-charts-r1.png" alt="The Behaviour - VM / Host tab of an instance detail page with the Events / All toggle set to All: the metric count, the not-collected count and a Severity legend for Low, Warning and Critical sit above per-metric cards such as CPU Util (Percentage), whose breaching readings are drawn as coloured markers, with two empty cards for metrics that have no data." style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

## 7\. Decide what to do next {#7-decide-what-to-do-next}

1.  **Establish whether it is still running.** Read **Status** and **Ended** together, then compare the top timeline entry's timestamp with the current time. A gap between events does not by itself mean the problem stopped. With Suppression greater than 0, further violations are suppressed before the next update; with Suppression 0, every following violation can record an event.
2.  **Work backwards through the earlier entries.** Expand the timeline and read from the bottom up. The level it opened at, when it escalated, and whether it has since eased tell you the direction of travel — which matters more for a triage decision than the latest value alone.
3.  **Confirm the shape on the charts.** A single excursion and a metric that has been sitting outside its range for an hour produce the same event sentence but call for different responses.
4.  **Use the reports for additional history.** Open the anomaly and event reports available to your role when you need more context than the current timeline provides.

**Note:** One continuous breach is one anomaly. A long-running problem no longer produces a stream of near-identical anomalies — it produces a single record that is updated in place as it persists and as its severity moves, and closed once. Assess duration, severity, the event sequence and the underlying metric readings together. Suppression affects how many events are recorded, so an event count alone does not measure impact. See [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md).

## Related {#related}

For the behavior this screen reports — what opens an anomaly, what updates it, and every way it closes — see [How HEAL evaluates multi-level thresholds](mltg-how-heal-evaluates-thresholds.md), and for how a reading becomes a violation, [From reading to anomaly](mltg-how-heal-evaluates-thresholds.md#reading-to-anomaly). If a KPI is not producing the anomalies you expect, or is producing too many, see [Troubleshoot multi-level thresholds](mltg-troubleshoot.md).
