---
title: "Viewing Forensics"
description: "Examine diagnostic data captured around an event to pinpoint root cause."
reading_time: 1
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T08:09:35.092Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9654689e-d14a-4c9a-ae35-53a2e61a917a"
---

Forensics gives you a detailed look at the diagnostic data configured HEAL instrumentation captures around an event, so you can pinpoint the root cause faster. It is available in the context of a **Problem** or **Early Warning** signal.

HEAL gathers forensic data just-in-time: as soon as the first event in a category fires, the matching forensic action runs, then suppresses for the next few minutes per category and instance. That suppression interval is [configurable](administration-alert-configuration.md) by an administrator.

## Open forensics for an event {#open-forensics-for-an-event}

Start from an open **Problem Report** or **Early Warning Report**, where the contributing events are listed.

1.  Click the **event** you want to investigate. A popup opens with the event details.
2.  Review the values in the popup to confirm what triggered the event (see **What the popup shows** below).
3.  Click **Forensics** to open the detailed forensic data, then click **Download** to save the command output as a `.txt` file.

![Detailed forensics view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1741640b0b_6b7521e4520d-r1.png)

## What the popup shows {#what-the-popup-shows}

-   **Date and time** — when the event occurred.
-   **KPI value** — the KPI reading at the moment of the event.
-   **NOR or SOR threshold range** — the range the value breached. NOR (Normal Operating Range) is the ML-learned baseline; SOR (Static Operating Range) is the admin-set static threshold. The event fires when the value falls outside the range.
-   **Forensics** — the button that opens the detailed forensic data.

![Forensic event details popup](https://docs.healsoftware.ai/v2.3.4/assets/media/id_dc2b3520b0_25e0b86baa73-r1.png)

**Heads up.** When a service is under maintenance, neither forensics nor code snapshots are collected.

Next

-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace a signal to its cause.
-   [Automated Forensics and Remediation](heal-apm-automated-forensics-remediation.md) — how HEAL captures and acts on forensic data.
-   [Incident Details](incident-details.md) — the full picture around an incident.
