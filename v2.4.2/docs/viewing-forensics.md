---
title: "Viewing Forensics"
description: "Examine diagnostic data captured around an event to pinpoint root cause."
reading_time: 2
updated: "Dec 28, 2026"
updated_iso: "2026-12-28T13:44:01.413Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "aa87f82c-66e9-4558-8636-b1b8af48cf71"
---

**Classic HEAL UI** · Requires a collected forensic capture for the selected signal and service.

Forensics gives you a detailed look at the diagnostic data configured HEAL instrumentation captures around an event, so you can pinpoint the root cause faster. It is available in the context of a **Problem** or **Early Warning** signal.

For the New HEAL UI, see [To see an event and its forensic data](view-anomaly-life-cycle.md#event-details).

HEAL gathers forensic data just-in-time: as soon as the first event in a category fires, the matching forensic action runs, then suppresses for the next few minutes per category and instance. Forensic categories and actions are configured through [Configuring Forensic Action Instance Wise](configuring-forensic-action-instance-wise.md). This forensic configuration is separate from the MLT occurrence-based Persistence and Suppression settings.

## Open forensics for an event {#open-forensics-for-an-event}

Start from the relevant **Problem Report** or **Early Warning Report** and identify the event and instance you need to investigate. Check the report timezone and event timestamp.

1.  Follow the **instance** link in the Timeline to its metric charts. Open the relevant host or component Behaviour view, select the metric category, and click the event marker for the required time to open its details.
2.  Review the values in the popup to confirm what triggered the event (see **What the popup shows** below).
3.  Click **Forensics** to open the detailed forensic data, then click **Download** to save the command output as a `.txt` file.

![Detailed forensics view](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1741640b0b_6b7521e4520d-r1.png)

## What the popup shows {#what-the-popup-shows}

-   **Date and time** — when the event occurred.
-   **KPI value** — the KPI reading at the moment of the event.
-   **NOR or SOR threshold range** — the range the value breached. NOR (Normal Operating Range) is the ML-learned baseline; SOR (Static Operating Range) is the admin-set static threshold. A KPI value that breaches an enabled threshold level is a violation; MLT Persistence and Suppression determine when a violation is recorded as an event. The forensic popup describes the selected recorded event, not every chart reading.
-   **Forensics** — the button that opens the detailed forensic data.

![Forensic event details popup](https://docs.healsoftware.ai/v2.4.2/assets/media/id_dc2b3520b0_25e0b86baa73-r1.png)

**Heads up.** When a service is under maintenance, neither forensics nor code snapshots are collected.

Next

-   [Using the Root Cause Walk](using-the-root-cause-walk.md) — trace a signal to its cause.
-   [Automated Forensics and Remediation](heal-apm-automated-forensics-remediation.md) — how HEAL captures and acts on forensic data.
-   [Incident Details](incident-details.md) — the full picture around an incident.
