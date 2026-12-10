---
title: "AIOps Issues"
description: "Troubleshoot anomaly detection, early warning, event correlation, and alerting problems."
reading_time: 2
updated: "Aug 6, 2026"
updated_iso: "2026-08-06T04:22:20.300Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bfe18e58-424b-4adf-ade0-737c67167ace"
---

## AIOps Issues {#aiops-issues}

Troubleshooting problems with HEAL's AIOps features — anomaly detection, early warning, event correlation, and alerting.

For conceptual grounding on how HEAL turns KPI data into events and signals, see [How Detection Works](aiops-how-detection-works.md).

---

## No Anomalies Being Detected {#no-anomalies-being-detected}

**Symptom**: Data is flowing but no events or signals are being generated.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Baseline training period | ML baselines need several hours to days of data to learn normal patterns. During initial period, fewer anomalies are detected. This is normal. |
| Event Detector not running | Check: `nomad status event-detector` on HEAL server |
| Thresholds not configured | Static thresholds can be set in Control Center → KPI configuration |
| System is genuinely healthy | If KPIs are within normal ranges, no anomalies will be generated |

---

## Events Generated but No Signals {#events-generated-but-no-signals}

**Symptom**: Events appear in the Events tab but no Signals are created.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Signal Detector not running | Check: `nomad status signal-detector` on HEAL server |
| Events not sustained | Signals require validated, sustained anomalies — brief spikes may not trigger signals |
| Correlation rules | Signal Detector validates events before promoting to signals |

---

## No Alert Notifications (Email / SMS) {#no-alert-notifications-email-sms}

**Symptom**: Signals are generated but no email or SMS notifications are received.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Notification not configured | Configure in Control Center → Admin → Notification Settings |
| SMTP settings incorrect | Verify SMTP server, port, credentials in notification settings |
| SMS gateway not configured | Verify SMS gateway URL and credentials |
| Email going to spam | Check spam/junk folders; whitelist the HEAL sender address |

---

## Capacity Forecast Not Generated {#capacity-forecast-not-generated}

**Symptom**: Capacity forecasting does not produce a forecast for the selected period.

**Common Causes**:

| Cause | Fix |
| --- | --- |
| Insufficient data for the selected period | A minimum of 70% of the data must be present for the selected period. See [Data Processing Requirements](cfg-data-processing-requirements.md). |
| Not enough history for MLE baselining | Both transaction data and KPIs data are necessary for a minimum of 1 month before baselining can run |

Next

-   [AIOps FAQ](aiops-faq.md) — answers to common AIOps questions.
-   [Capacity Forecasting](capacity-forecasting/index.md) — how MLE forecasts resource usage.
-   [HEAL AIOps Installation Guide](aiops-configuration-and-validation/index.md) — service deployment and setup.
