---
title: "Supervisor"
description: "The master command-and-control daemon that manages all agents on a target server."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.295Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bc4c417b-5f1c-4178-836f-80ebfb747c3c"
---

## Supervisor {#supervisor}

| Property | Details |
| --- | --- |
| **What it is** | The master agent — command-and-control daemon that manages all other agents on the target server |
| **Installed as** | Standalone binary (`/home/heal/Agent/Supervisor/supervisor/Supervisor`) |
| **Runs as** | Background daemon process (PID managed via `.supervisor.pid`) |
| **Communication** | GRPC over TLS to HAProxy (`heal-lb.example.com:9998/command`) |
| **Data it collects** | None directly — it is the orchestrator |
| **Purpose** | Receives commands from Control Center (start/stop agents, run forensics, schedule discovery), manages agent lifecycle, reports agent health status |
| **Configured in CC** | Not separately — it's auto-registered when agents connect |
| **Always running** | Yes — it starts at agent install and runs continuously |

[**Install &amp; configure →**](supervisor-installation-and-configuration-guide/index.md)

---

## What the Supervisor Does {#what-the-supervisor-does}

-   Polls the HEAL Control Center every ~60 seconds via the `/command` endpoint
-   Receives instructions like "start ComponentAgent", "run discovery", "execute forensic"
-   Starts, stops, and monitors sub-agents (ComponentAgent, ForensicAgent)
-   Runs the `selfheal.sh` script every 10 minutes to check if the ComponentAgent is alive and restart it if needed
-   Sends agent health status to HEAL via the `/agentHealthStatus` endpoint
-   Has a companion `supervisor_monitor.sh` process that monitors the Supervisor itself

---

## Key Log Files {#key-log-files}

```
/home/heal/Agent/Supervisor/supervisor/logs/
├── HttpsClient.log          # Command channel communication (200 = healthy)
├── Process.log              # Agent start/stop events
├── TaskReceiver.log         # Commands received from CC
├── ResultSender.log         # Results sent back to CC
├── ShellCommandRunner.log   # Shell commands executed
└── Supervisor.log           # General supervisor log
```

---

## Verification {#verification}

```bash
ps -ef | grep Supervisor | grep -v grep
tail -5 /home/heal/Agent/Supervisor/supervisor/logs/HttpsClient.log
# Should see: "Response received, Status: 200" every ~60 seconds
```

---

**[Install &amp; configure →](supervisor-installation-and-configuration-guide/index.md)** — install the Supervisor, register it with the Control Center, and manage the agent lifecycle.

Next

-   [Supervisor Installation &amp; Configuration](supervisor-installation-and-configuration-guide/index.md) — the deep install-and-configure guide.
-   [Component Agent](agents-connectors-component-agent.md) — the metrics agent the Supervisor starts and self-heals.
-   [Agents &amp; Connectors Overview](agents-and-connectors/index.md) — see how the Supervisor fits with the rest of the fleet.
