---
title: "Automated Forensics & Remediation"
description: "Rule-based workflows that collect diagnostics and run remedial actions when anomalies occur."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.580Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6c617fab-f887-4fcf-aaa8-ae37a49bb2a6"
---

## Automated Forensics &amp; Remedial Actions {#automated-forensics-remedial-actions}

HEAL's automation module executes rule-based workflows to collect diagnostic information and perform remedial actions when anomalies are detected — reducing mean time to resolution.

---

## Capabilities {#capabilities}

| Feature | Description |
| --- | --- |
| **Automated Forensics** | Executes workflows that collect diagnostic information relevant to an alert — thread dumps, heap snapshots, CPU/memory breakdown, system state |
| **Remedial Actions** | Triggers automated workflows that perform restoration or remedial actions to address performance issues as they occur |

---

## How It Works {#how-it-works}

1.  **Alert generated** — HEAL detects a threshold breach, anomaly, or critical event
2.  **Workflow triggered** — The alert triggers a pre-configured automation workflow
3.  **Diagnostic collection** — The workflow collects forensic data from the affected system
4.  **Remedial action** (optional) — If configured, the workflow executes corrective actions
5.  **Results stored** — Forensic data and action results are stored for analysis

---

## Automated Forensics {#automated-forensics}

When an alert fires, HEAL can automatically capture the system state for post-incident analysis:

### Forensic Data Captured {#forensic-data-captured}

| Data Type | What's Collected | Use Case |
| --- | --- | --- |
| **Thread Dumps** | Complete JVM thread dump at the time of the anomaly | Identify deadlocks, blocked threads, high CPU threads |
| **Heap Snapshots** | JVM heap memory snapshot | Identify memory leaks and large object allocation |
| **CPU Breakdown** | Per-process CPU utilization | Identify runaway processes consuming resources |
| **Memory Breakdown** | Per-process memory utilization | Identify memory-hungry processes |
| **Network State** | Active connections, listening ports, network stats | Identify connection issues or port exhaustion |
| **Disk I/O** | Disk read/write rates and latency | Identify storage bottlenecks |
| **System Logs** | Relevant log entries around the time of the anomaly | Contextual error messages and warnings |

### Forensic Agent {#forensic-agent}

The **Forensic Agent** runs on the target server and executes the data collection workflows. It is triggered automatically by the HEAL platform when an anomaly is detected.

For deployment and agent-level guidance, use the [Forensic Agent](forensic-agent/index.md) section under Install &amp; Upgrade.

---

<div class="admonition warning" data-apm-remediation-safeguards="true"><p class="admonition-title"><strong>Production safeguard</strong></p><p>Remedial actions run only when an authorized administrator has configured an allowlisted workflow and the deployment policy permits it. Validate permissions, target scope, approval requirements, timeouts, rollback behavior, and audit logging in a non-production environment before enabling execution in production.</p></div>

## Remedial Actions {#remedial-actions}

HEAL can execute automated corrective actions in response to specific alerts:

### Supported Action Types {#supported-action-types}

| Action Type | Description | Example |
| --- | --- | --- |
| **Service Restart** | Restart a service or application component | Restart Tomcat when it becomes unresponsive |
| **Script Execution** | Run a custom script on the target server | Execute a cleanup script when disk space is low |
| **Configuration Rollback** | Revert a configuration change | Roll back a config file that caused performance degradation |
| **Resource Cleanup** | Free up system resources | Clear temp files, flush caches |
| **Notification** | Send additional notifications or escalations | Page the on-call team for critical issues |

### Configuring Remedial Workflows {#configuring-remedial-workflows}

Remedial actions are configured as rule-based workflows in the Control Center. Each workflow defines a trigger condition, an ordered list of actions, action-specific parameters, and optional manual approval requirements.

Use [Forensics](forensics.md) to manage forensic definitions and [Configuring Forensic Action Instance Wise](configuring-forensic-action-instance-wise.md) to scope approved actions to instances.

---

## Viewing Forensic Data {#viewing-forensic-data}

For the reader workflow, see [Viewing Forensics](viewing-forensics.md).

Forensic data includes thread dumps, memory breakdowns, CPU utilization, and a timeline of events and actions taken. It supports root cause analysis through before/after snapshots, correlation with KPI changes, and an audit trail of automated actions.
