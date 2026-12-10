---
title: "Log Forwarding (LFA & Rsyslog)"
description: "How LFA and the Rsyslog Agent ship logs into the HEAL pipeline for parsing and search."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.670Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "081839ba-710f-4b08-9b81-76643769341a"
---

## Log Forwarding {#log-forwarding}

Log forwarding is how HEAL brings application and system logs into the platform. A forwarding agent runs on the monitored host, reads log files or system log streams, and ships the entries to the HEAL log pipeline — **Logstash** for parsing and enrichment, then **OpenSearch** for storage and search. Once logs land in the pipeline they are correlated with the metrics, traces, and other signals collected by the rest of the agent fleet, so a log line can be lined up against the health of the component that produced it.

| Property | Details |
| --- | --- |
| **What it is** | A host-side agent that reads logs and forwards them to the HEAL log pipeline for centralized search and correlation |
| **Runs as** | A background process on the monitored host that continuously tails log files or receives system log events |
| **Communication** | Ships log entries to the HEAL pipeline (Logstash → OpenSearch) |
| **Data it collects** | **Logs** — application log files and system/OS logs from the host |
| **Purpose** | Centralize logs in HEAL and correlate log entries with metrics and traces for end-to-end troubleshooting |

---

## Two Ways to Forward Logs {#two-ways-to-forward-logs}

| Option | How It Works | Best For |
| --- | --- | --- |
| **Log Forwarder Agent (LFA)** | Tails application log files on disk (for example a Tomcat or app server log) and forwards new entries into the pipeline | Application logs written to files on the host |
| **Rsyslog Agent** | Uses the host's rsyslog daemon to forward system and application log events over TCP to a HEAL collector (for example port `12793`) | System/OS logs and hosts already standardized on rsyslog |

---

## Data Flow {#data-flow}

```
Log source (app log file or rsyslog stream)
      ↓
Forwarding agent (LFA tails files / Rsyslog Agent over TCP :12793)
      ↓
Logstash (parse + enrich)
      ↓
OpenSearch (store + search)
      ↓
HEAL UI (Logs, correlated with metrics and traces)
```

---

**[Install &amp; configure →](agents-and-monitoring-integrations/index.md)** — set up the Rsyslog Agent and the forwarding path into the pipeline. If entries are not arriving, work through [log forwarder troubleshooting](log-forwarder-agent-issues/index.md).

**Next** — [Agents &amp; Monitoring Integrations](agents-and-monitoring-integrations/index.md) — [Log Forwarder Troubleshooting](log-forwarder-agent-issues/index.md) — [Agents &amp; Connectors Overview](agents-and-connectors/index.md)
