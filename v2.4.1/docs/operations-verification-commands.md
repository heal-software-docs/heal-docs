---
title: "Verify the HEAL Agent Deployment"
description: "Last step of the HEAL Agent installation: start the agents, check each enabled module on the target host, and confirm the data in Jaeger and the HEAL UI."
reading_time: 5
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.185Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e02cac17-7670-4ed2-81e7-a9103995be29"
---

Check modules from the target host command line; start agents in Classic Control Center; inspect application data in Classic HEAL UI and traces in Jaeger.

## Verify the HEAL Agent Deployment {#verify-the-heal-agent-deployment}

This is the last step of the HEAL Agent installation. After `Installer.sh` has finished on the target host (see [Deploy HEAL Agent](heal-agent-installation-guide-deploy-heal-agent.md)), start the agents from the classic Control Center, run the quick commands below to verify that each agent is working correctly, and then check the data in Jaeger and in the classic HEAL UI.

**Scope:** check only the modules that were enabled when the agent was installed. These are the modules listed in `AGENTSTOINSTALL` (by default CA, LFA, JIM, Forensic and Discovery; the Supervisor is installed by default) and Monitor-JVM if it was enabled (Linux only). The values are entered when the HEAL Agent package is created (see [HEAL Agent Installation on AIX, Linux, and Solaris](heal-agent-installation-on-aix-linux-and-solaris.md)) and can be changed in `Config.sh` before installation. Skip the checks for modules that were not installed. Check the Log Forwarder (LFA) in the Control Center: when you start the agents, confirm that its status is **Running**.

The commands on this page are for AIX, Linux and Solaris hosts. On Windows, use **Verify the Installation** in [HEAL Agent Installation on Windows](heal-agent-installation-guide-heal-agent-installation-on-windows.md).

Replace these placeholders with the values for your environment:

-   `<agent_base_dir>`: the `Agent` directory in the agent installation directory (`INSTALL_DIR`) on the target host. With the default installation directory, the home directory of the non-root HEAL user (`heal` by default), this is for example `/home/heal/Agent`.
-   `<ca_version>`: the version in the name of the Component Agent folder, `<agent_base_dir>/ComponentAgent/ComponentAgent-<ca_version>`. List `<agent_base_dir>/ComponentAgent/` to see it.
-   `<agentIdentifier>`: the Forensic Agent identifier, which is the name of the folder in `<agent_base_dir>/ForensicAgent/`.
-   `<JAEGER_HOST>`: the host name or IP address of the server where Jaeger runs.
-   `<service-name>`: the service name that the JIM agent reports for the instrumented application server instance, which is the `service.name` value in that instance's configuration file in `<agent_base_dir>/JIMAgent/config/`.
-   `<target_server_ip>`, `<app_port>` and `<app_path>`: the IP address of the target host, and the port and URL path of the monitored application.

---

## Start the Agents {#start-the-agents}

First add the discovered hosts to the system, map the component instances to services, and map the agents to the instances (see [Mapping Instances to System](mapping-instances-to-system.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md)). Then start the agents from the Control Center UI (**Health &gt; Monitoring &gt; Agents &gt; Agent Status by Service**) and confirm that each agent's status turns **Running** (green). For the screen, the agent states and the Start, Stop and Restart actions, see [Agent Status](agent-status.md).

## Generate Traffic for Metrics and Traces {#generate-traffic-for-metrics-and-traces}

<div class="admonition example"><p class="admonition-title"><strong>Traffic Generator</strong></p><p>Run this from any server that can reach the target:</p><pre><code class="language-bash">for i in $(seq 1 20); do
  curl -s http://&lt;target_server_ip&gt;:&lt;app_port&gt;/&lt;app_path&gt;/ &gt; /dev/null
  sleep 2
done
</code></pre></div>

---

## 1\. Supervisor {#1-supervisor}

```bash
ps -ef | grep Supervisor | grep -v grep
tail -5 <agent_base_dir>/Supervisor/supervisor/logs/HttpsClient.log
# Should see: "Response received, Status: 200" every ~60 seconds
```

**Quick troubleshooting** (full diagnosis in [Agent Issues](reference-agent-issues.md)):

-   **Agent not showing in the Control Center:** check `HttpsClient.log` for 200 responses, and verify that `/etc/hosts` has the HAProxy entry.
-   **Agent marked "Stopped" in the Control Center:** restart the Supervisor with `cd <agent_base_dir>/Supervisor/supervisor && ./supervisor.sh restart`.

For the Supervisor's start, stop and status commands, see [Installing Supervisor](installing-supervisor.md).

## 2\. Component Agent {#2-component-agent}

```bash
ps -ef | grep ComponentAgent | grep -v grep
grep "Data send success" <agent_base_dir>/ComponentAgent/ComponentAgent-<ca_version>/logs/component-agent.log | tail -5
# Should see: "Data send success" every ~60 seconds
```

**Quick troubleshooting** (full diagnosis in [Agent Issues](reference-agent-issues.md)):

-   **No host metrics (CPU, Memory, etc.):** is the Component Agent process running? Check `component-agent.log` for "Data send success".
-   **No component metrics (JVM, GC, etc.):** is the JMX port (11001) reachable? Check `component-agent.log` for JMX errors.

## 3\. JIM Agent {#3-jim-agent}

```bash
ps -ef | grep javaagent.*heal-jim | grep -v grep
# Should see: -javaagent:<agent_base_dir>/JIMAgent/heal-jim-opentelemetry-javaagent.jar
```

> **Note:** Monitor-JVM adds the JIM arguments to an application server when the server starts, so an application server that was already running when the agent was installed shows `-javaagent` only after it is restarted.

**Quick troubleshooting** (full diagnosis in [Agent Issues](reference-agent-issues.md)):

-   **No traces in Jaeger or Transactions:** is `-javaagent` in the `ps -ef` output? Check the JIM logs. Is the OTEL Collector running on port 14250?

## 4\. Monitor-JVM (Linux only) {#4-monitor-jvm-linux-only}

```bash
cat /etc/ld.so.preload
# Should contain: /$LIB/libhealagent.so
tail -20 <agent_base_dir>/utils/monitor-jvm/logs/healagent.log
```

**Quick troubleshooting** (full diagnosis in [Agent Issues](reference-agent-issues.md)):

-   **JIM not injected after restart:** check `/etc/ld.so.preload`, and check `healagent.log` for whitelist/blacklist matches.

## 5\. Forensic Agent {#5-forensic-agent}

```bash
ls <agent_base_dir>/ForensicAgent/<agentIdentifier>/fetch_*.sh
# Should list forensic scripts
```

**Quick troubleshooting** (full diagnosis in [Forensic Agent Issues](forensic-agent-issues.md)):

-   **No forensics collected:** forensics only run on demand, when anomalies trigger them. Check the Supervisor's `TaskReceiver.log`.

## 6\. Discovery Agent {#6-discovery-agent}

```bash
ls -lt <agent_base_dir>/discovery-agent/*.json
tail <agent_base_dir>/Supervisor/supervisor/logs/Process.log | grep discovery
# Should see scheduled discovery runs
```

The discovery JSON files are saved in the discovery agent's installation path only when `AGENT_DISCOVERY_MODE` is **dual** (the default) or **offline**. In **online** mode they are only pushed to the Control Center, so check `Process.log` only.

**Quick troubleshooting** (full diagnosis in [Agent Issues](reference-agent-issues.md)):

-   **Components not discovered:** check `Process.log` for discovery runs, and check the discovery-agent logs.

## 7\. Jaeger (Traces) {#7-jaeger-traces}

Traces need application traffic (see **Generate Traffic for Metrics and Traces** above). From the HEAL primary server:

```bash
curl -s "http://<JAEGER_HOST>:16686/api/services" | python -m json.tool
# Should show: "<service-name>"
```

To see the traces themselves, open:

```plaintext
http://<JAEGER_HOST>:16686/search
```

Select the service `<service-name>` from the dropdown and click **Find Traces**.

## 8\. View Data in the Classic HEAL UI {#8-view-data-in-the-classic-heal-ui}

Open the classic HEAL UI (for sign-in, see [Access the HEAL UI](accessing-heal-ui.md)):

```plaintext
https://<HEAL_PRIMARY_IP>:9998/heal-ui-service/
```

1.  Select your account (`<account-name>`) from the top-right dropdown
2.  Go to **Services** &gt; **Applications**
3.  You should see the **&lt;application-name&gt;** application card
4.  Click on it to see its services in the service map

To read the Application Health dashboard, see [Viewing Application Health](viewing-application-health.md).

---

## How Long Does It Take for Data to Appear? {#how-long-does-it-take-for-data-to-appear}

| Data Type | Time After Agent Start |
| --- | --- |
| Host and component discovery | Immediate |
| KPI metrics (CPU, memory, response time) | 2-5 minutes |
| Transaction traces (in Jaeger) | 1-3 minutes (requires traffic) |
| ML baselines and anomaly detection | Several hours to days |
| Problems and warnings | Only when thresholds are breached |

These times are a guide, not a guarantee. Each KPI arrives on its own collection interval, and some KPIs are collected much less often (for example Configuration Watch KPIs; see [ConfigWatch Configuration](administration-configwatch-configuration.md)). No single wait proves that every KPI is ready: if a reading is missing, check its collection instead of waiting longer (see [Stage 3 — Onboard Applications and Agents](onboarding-stage-3-onboard-applications-and-agents.md)).

**Next** — If a check fails, work through [Agent Issues](reference-agent-issues.md) or [Forensic Agent Issues](forensic-agent-issues.md) for the detailed fix, or use [Agent Status](agent-status.md) to bring an agent back online.
