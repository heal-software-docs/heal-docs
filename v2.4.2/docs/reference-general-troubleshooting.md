---
title: "General Troubleshooting"
description: "Quick index into the HEAL troubleshooting guides, plus two host-setup fixes for fresh installs."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:14.630Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "98a56bbb-2094-4275-8d61-02c024cc741b"
---

This page is a quick index into the HEAL troubleshooting guides, plus two host-setup fixes that do not fit any single agent. Use the links below to jump to the right guide, and keep the two tips at the bottom handy for fresh installs.

---

## Where to Start {#where-to-start}

| You are seeing… | Go to |
| --- | --- |
| Not sure which layer is at fault — need the symptom-to-cause lookup table and the general triage approach | [Troubleshooting Overview](reference-troubleshooting-overview.md) |
| An agent is down, not connecting, not injecting arguments, or not discovered (Supervisor, Component Agent, Monitor-JVM, JIM, Discovery) | [Agent Issues](reference-agent-issues.md) |
| No metrics, no traces in Jaeger, empty Health Summary, or missing tenant mappings after a fresh install | [Data Collection Issues](data-collection-issues/index.md) |

<div class="admonition note"><p class="admonition-title">Tip</p><p>The single most common cause of an empty HEAL UI after a fresh install is missing or mismatched tenant mappings in Percona. That is covered in full under <a href="../data-collection-issues/">Data Collection Issues → No Data in HEAL UI at All</a>.</p></div>

---

## Host-Setup Fixes {#host-setup-fixes}

These two fixes address the target-server operating environment rather than a specific HEAL agent, so they live here rather than in an agent-specific guide.

### Tomcat Port 8084 Not Listening After Restart {#tomcat-port-8084-not-listening-after-restart}

**Symptom**: Tomcat starts but port `8084` never appears in `netstat`.

**Cause**: The JMX port `11001` is still held by an old Java process, so the new Tomcat instance fails to bind.

**Fix**:

```bash
# Find and kill ALL old Java/Tomcat processes
ps -ef | grep java | grep -v grep
kill -9 <ALL_JAVA_PIDS>

# Start fresh
/opt/Components/Tomcat/apache-tomcat-8.5.27/bin/startup.sh
sleep 8

# Verify both ports are now listening
netstat -tunlp | grep -E "8084|11001"
```

### heal User Is in the Root Group {#heal-user-is-in-the-root-group}

**Symptom**: `id heal` shows `groups=1001(heal),0(root)`. The `heal` service account must never be a member of the `root` group.

**Fix**:

```bash
gpasswd -d heal root
id heal
# Must show: groups=1001(heal) only
```

Next

-   [Troubleshooting Overview](reference-troubleshooting-overview.md) — the symptom-to-cause lookup table and the general triage approach.
-   [Agent Issues](reference-agent-issues.md) — Supervisor, Component Agent, Monitor-JVM, JIM, and Discovery fixes.
-   [Data Collection Issues](data-collection-issues/index.md) — no metrics, no traces, and the tenant-mapping "no data" fix.
