---
title: "Multi-Level Signal Escalation — Troubleshooting"
description: "Diagnose why an expected signal escalation did not fire."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.365Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "c9a69db4-5bd8-4731-8ef2-13cb44b4ed81"
---

> **Scope:** Diagnosing why an expected multi-level signal escalation did not fire, and what to collect before contacting support. For how escalation works, see [Multi-Level Signal Escalation](multi-level-signal-escalation.md).

## An expected escalation did not fire {#an-expected-escalation-did-not-fire}

If a level did not notify when you expected, check these common causes.

### A predecessor level never fired {#a-predecessor-level-never-fired}

Escalation is strictly ordered — a level cannot fire until its predecessor has fired at least once. For example, L3 cannot fire until L2 has fired, and if L1 never fires, every higher level is blocked. Confirm that each level earlier in the chain actually fired for the signal.

### No eligible user at the level {#no-eligible-user-at-the-level}

If every user at a level has opted out, or has severity/type filters that exclude the signal, the level is skipped. A user is *opted out* when their `notificationTypeId` does not match any active escalation level. Ensure at least one eligible user exists at the level (this is also why a configured L1 with no eligible user blocks the whole chain).

### The wait is measured from the timing base, not the signal start {#the-wait-is-measured-from-the-timing-base-not-the-signal-start}

A level's wait is measured from its configured *timing base* — the predecessor's **first fire** (default), the predecessor's **last fire**, or the **signal start** — not necessarily from when the signal was created. If a level fired later or earlier than expected even though the wait time seemed to elapse, verify the timing base.

## Information to gather before contacting support {#information-to-gather-before-contacting-support}

If an expected escalation did not happen, gather the following before contacting support:

1.  The **signal id** of the affected incident.
2.  The approximate **time** the escalation was expected.
3.  The **account** and (if relevant) the **application** identifier.
4.  The user id(s) of the recipient(s) who expected to be notified.
5.  Whether the message in question was a **fresh signal** or a **reminder**.

With the signal id, the engineering team can trace the full escalation lifecycle in the logs and identify whether the level was skipped due to timing, suppression, cap, filtering, or a configuration issue.

---

*Related:* [Multi-Level Signal Escalation](multi-level-signal-escalation.md) · [Configuring Signal Escalation in the Control Center](configuring-signal-escalation-control-center.md)
