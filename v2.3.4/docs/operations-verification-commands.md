---
title: "Verification Commands"
description: "Quick commands to confirm each HEAL agent is running and sending data."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.347Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "772e063b-b3ac-40e4-a107-20b7e0aa87ce"
---

## Verification Commands {#verification-commands}

Quick commands to verify each agent is working correctly.

---

## 1\. Supervisor {#1-supervisor}

```bash
ps -ef | grep Supervisor | grep -v grep
tail -5 /home/heal/Agent/Supervisor/supervisor/logs/HttpsClient.log
# Should see: "Response received, Status: 200" every ~60 seconds
```

## 2\. Component Agent {#2-component-agent}

```bash
ps -ef | grep ComponentAgent | grep -v grep
grep "Data send success" /home/heal/Agent/ComponentAgent/ComponentAgent-2.1.2-1/logs/component-agent.log | tail -5
# Should see: "Data send success" every ~60 seconds
```

## 3\. JIM Agent {#3-jim-agent}

```bash
ps -ef | grep javaagent.*heal-jim | grep -v grep
# Should see: -javaagent:/home/heal/Agent/JIMAgent/heal-jim-opentelemetry-javaagent.jar
```

## 4\. Monitor-JVM {#4-monitor-jvm}

```bash
cat /etc/ld.so.preload
# Should contain: /$LIB/libhealagent.so
tail -20 /home/heal/Agent/utils/monitor-jvm/logs/healagent.log
```

## 5\. Forensic Agent {#5-forensic-agent}

```bash
ls /home/heal/Agent/ForensicAgent/FA_Training/fetch_*.sh
# Should list forensic scripts
```

## 6\. Discovery Agent {#6-discovery-agent}

```bash
ls -lt /home/heal/Agent/discovery-agent/*.json
tail /home/heal/Agent/Supervisor/supervisor/logs/Process.log | grep discovery
# Should see scheduled discovery runs
```

## 7\. Jaeger (Traces) {#7-jaeger-traces}

From the HEAL primary server:

```bash
curl -s "http://192.0.2.102:16686/api/services" | python -m json.tool
# Should show: "Apache_Tomcat_198.51.100.6_8084"
```

---

## Quick Troubleshooting Table {#quick-troubleshooting-table}

For a deeper walkthrough of each symptom below, see [Reference: Agent Issues](reference-agent-issues.md).

| Problem | Agent | What to Check |
| --- | --- | --- |
| No host metrics (CPU, Memory, etc.) | [Component Agent](reference-agent-issues.md) | Is CA process running? Check `component-agent.log` for "Data send success" |
| No component metrics (JVM, GC, etc.) | [Component Agent](reference-agent-issues.md) | Is JMX port (11001) reachable? Check `component-agent.log` for JMX errors |
| No traces in Jaeger/Transactions | [JIM Agent](reference-agent-issues.md) | Is `-javaagent` in `ps -ef`? Check JIM logs. Is OTEL Collector running on port 14250? |
| JIM not injected after restart | [Monitor-JVM](reference-agent-issues.md) | Check `/etc/ld.so.preload`. Check `healagent.log` for whitelist/blacklist matches |
| Agent not showing in CC | [Supervisor](reference-agent-issues.md) | Check HttpsClient.log for 200 responses. Verify `/etc/hosts` has HAProxy entry |
| Components not discovered | [Discovery Agent](reference-agent-issues.md) | Check Process.log for discovery runs. Check discovery-agent logs |
| No forensics collected | [Forensic Agent](reference-agent-issues.md) | Forensics only run on-demand when anomalies trigger them. Check Supervisor TaskReceiver.log |
| Agent marked "Stopped" in CC | [Supervisor](reference-agent-issues.md) | Restart: `cd /home/heal/Agent/Supervisor/supervisor && ./supervisor.sh restart` |

**Next** — If a check fails, work through [Reference: Agent Issues](reference-agent-issues.md) for the detailed fix, or use [Start, Stop &amp; Restart Agents](agent-operations-guide.md) to bring an agent back online.
