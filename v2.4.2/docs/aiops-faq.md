---
title: "AIOps FAQ"
description: "Quick answers on model retraining, data requirements, GenAI deployment, and maintenance windows."
reading_time: 2
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T08:09:03.463Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e36f1959-8944-43ab-99e8-7adec3bd7d7f"
---

Quick answers to the questions teams ask most when they roll out HEAL AIOps — model training, data requirements, GenAI deployment, maintenance windows, and where to go when something looks off.

## How often do the ML models retrain? Do baselines update? {#how-often-do-the-ml-models-retrain-do-baselines-update}

Yes — the Normal Operating Range (NOR) for each KPI is learned from your own data and keeps adapting as new data flows in; you don't manage a retraining schedule. Right after installation, expect a learning period: baselines need several hours to a few days of data before detection reaches full sensitivity, so fewer anomalies early on is normal. See [How Detection Works](aiops-how-detection-works.md) for the full pipeline.

## What is the minimum data needed for baselining and forecasting? {#what-is-the-minimum-data-needed-for-baselining-and-forecasting}

For MLE baselining and capacity forecasting, at least **70% of the data must be present** for the selected period, and you need both transaction data and KPI data for a minimum of **1 month**. Details are in [Data Processing Requirements](cfg-data-processing-requirements.md); the workflow itself is covered in [Capacity Forecasting](capacity-forecasting/index.md).

## Does GenAI inference stay on-premises? {#does-genai-inference-stay-on-premises}

Yes. The GenAI (RCA Assist) modules are deployed as containers on your own infrastructure — the inference server runs on a GPU server you provision, and the chat UI can run on any server — so incident data and LLM inference stay inside your environment. Sizing, prerequisites, and deployment steps are in the [GenAI Integration Guide](heal-aiops-installation-and-configuration/index.md).

## What happens to detection during maintenance windows? {#what-happens-to-detection-during-maintenance-windows}

While a service is under maintenance, HEAL does not evaluate its readings against the configured threshold levels at all — no violations are counted, no anomalies open, and an anomaly that is already open closes with the maintenance window recorded as its reason. Diagnostic collection is suppressed as well — forensics and code snapshots are not collected — so planned work doesn't flood you with noise. For the full behavior, see [Maintenance Windows and Anomalies](maintenance-windows-and-anomalies.md). Schedule maintenance windows as described in [Maintenance Window: Introduction](maintenance-window-introduction.md), and keep selected KPIs evaluated during a window with [Excluding or Including KPIs from Maintenance](excluding-or-including-kpis-from-maintenance.md).

## Where do I start troubleshooting AIOps issues? {#where-do-i-start-troubleshooting-aiops-issues}

Start with [AIOps Issues](reference-aiops-issues.md), which maps common symptoms to fixes: no anomalies detected (learning period, Event Detector not running, thresholds), events without signals (Signal Detector, unsustained anomalies), and missing email/SMS notifications. Each entry lists the check to run and where to fix the configuration.

Next

-   [How Detection Works](aiops-how-detection-works.md) — the pipeline from raw KPIs to signals.
-   [AIOps Issues](reference-aiops-issues.md) — symptom-by-symptom troubleshooting reference.
