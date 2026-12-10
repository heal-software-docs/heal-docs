---
title: "Troubleshooting Overview"
description: "Symptom-based lookup that routes you to the right HEAL troubleshooting category."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.140Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "72f50216-8891-49d7-b129-f27c6e9cb07a"
---

## Troubleshooting {#troubleshooting}

This section helps you diagnose and resolve common issues with the HEAL platform. **Start here**: match your symptom in the quick lookup below, jump to the right category, then drill into the deep per-service runbooks in Reference and Troubleshooting for step-by-step fixes.

---

## What's Wrong? (Quick Lookup) {#what-s-wrong-quick-lookup}

| Symptom | Likely Category | Go To |
| --- | --- | --- |
| Agent installer fails, server prep errors | Installation | [Installation Issues](reference-installation-issues.md) |
| Agent not running, not connecting, selfheal not triggering | Agents | [Agent Issues](reference-agent-issues.md) |
| No metrics in HEAL UI, empty Health Summary | Data Collection | [Data Collection Issues](data-collection-issues/index.md) |
| ConfigWatch or FileWatch showing "Data Not Available" | Data Collection | [Data Collection Issues](reference-data-collection-issues-data-collection-issues.md#configwatch-data-not-appearing) |
| UI not loading, login failures, blank pages | UI &amp; Dashboard | [UI &amp; Dashboard Issues](reference-ui-dashboard-issues.md) |
| No anomalies detected, no early warning signals | AIOps | [AIOps Issues](reference-aiops-issues.md) |
| Multiple or unclear issues | General | [General Troubleshooting](reference-general-troubleshooting.md) |

---

## Most Common Issues {#most-common-issues}

### Issue #1: No Data After Fresh Install {#issue-1-no-data-after-fresh-install}

**Symptom:** HEAL UI shows an empty Health Summary — no CPU, Memory, or Disk metrics.

**Root Cause:** Missing tenant mappings in Percona (MySQL). The Data Receiver rejects incoming data because it does not recognize the account.

**Quick Fix:** Follow the [HEAL Data Receiver Segregation and Configuration Guide](data-receiver-segregation-config-guide.md) to create the tenant tables, then restart the Data Receiver.

**Details:** [Data Collection Issues](data-collection-issues/index.md) — No Data at All.

### Issue #2: ConfigWatch Shows No Data {#issue-2-configwatch-shows-no-data}

**Symptom:** ConfigWatch cards in the HEAL UI show "Data Not Available".

**Root Cause:** Usually the wrong time range is selected. ConfigWatch data is collected every **12 hours**, so a "Last 30 mins" window will show nothing.

**Quick Fix:** Change the time range to **Last 12 hours** or **Last 24 hours**.

**Details:** [Data Collection Issues](reference-data-collection-issues-data-collection-issues.md#configwatch-data-not-appearing) — ConfigWatch.

### Issue #3: Agent Not Starting {#issue-3-agent-not-starting}

**Symptom:** Agent process not found with `ps -ef | grep component-agent`.

**Root Cause:** Supervisor's selfheal process restarts agents every 10 minutes. If the agent still will not start, check for port conflicts or missing dependencies.

**Quick Fix:** Wait 10 minutes for selfheal, or manually restart with `supervisorctl restart component-agent`.

**Details:** [Agent Issues](reference-agent-issues.md).

---

## General Troubleshooting Approach {#general-troubleshooting-approach}

1.  **Identify the layer** — Is the problem at the agent, network, platform, or UI level?
2.  **Check agent logs** — Most issues are visible in agent logs on the target server
3.  **Check platform logs** — Data Receiver, Event Detector, and other microservice logs
4.  **Verify connectivity** — Can the agent reach HAProxy on port 9998?
5.  **Check tenant configuration** — Missing tenant mappings are the #1 cause of "no data" issues

---

## Key Log Locations {#key-log-locations}

### Target Server (Agent Logs) {#target-server-agent-logs}

| Log | Path |
| --- | --- |
| Supervisor | `/home/heal/Agent/Supervisor/supervisor/logs/HttpsClient.log` |
| Component Agent | `/home/heal/Agent/ComponentAgent/ComponentAgent-2.1.2-1/logs/component-agent.log` |
| Monitor-JVM | `/home/heal/Agent/utils/monitor-jvm/logs/healagent.log` |
| JIM Agent | `/home/heal/Agent/JIMAgent/logs/*.log` |
| Discovery Agent | `/home/heal/Agent/DiscoveryAgent/logs/Process.log` |

### HEAL Server (Platform Logs) {#heal-server-platform-logs}

| Log | How to Access |
| --- | --- |
| Data Receiver | `docker exec <DATA_RECEIVER_CONTAINER> tail -f /tmp/logs/data-receiver.log` |
| UI Service | `docker exec <UISERVICE_CONTAINER> tail -f /tmp/logs/heal-ui-service.log` |
| Event Detector | `nomad logs -job event-detector` |
| Signal Detector | `nomad logs -job signal-detector` |

---

## All Troubleshooting Guides {#all-troubleshooting-guides}

| Guide | What It Covers |
| --- | --- |
| [General Troubleshooting](reference-general-troubleshooting.md) | Multi-category issues, connectivity checks, platform health |
| [Installation Issues](reference-installation-issues.md) | Installer failures, prerequisite problems, server preparation |
| [Agent Issues](reference-agent-issues.md) | Agent not running, not connecting, JMX issues, trace issues |
| [Data Collection Issues](data-collection-issues/index.md) | No metrics, ConfigWatch/FileWatch problems, data flow debugging |
| [UI &amp; Dashboard Issues](reference-ui-dashboard-issues.md) | UI errors, login failures, missing data in dashboards |
| [AIOps Issues](reference-aiops-issues.md) | No anomalies, baseline not learning, alert issues |

**Next** — Start with [General Troubleshooting](reference-general-troubleshooting.md) for connectivity and platform-health checks, then drill into [Agent Issues](reference-agent-issues.md) and [Data Collection Issues](data-collection-issues/index.md) for the two most common failure paths.
