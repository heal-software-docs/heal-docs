---
title: "Start Agents & View Data"
description: "Start agents from the Control Center, generate traffic, and see the resulting data in HEAL UI."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.633Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f38c5ae6-1723-4a68-94dd-5ebacdd0e2ff"
---

## Start Agents &amp; View Data in HEAL UI {#start-agents-view-data-in-heal-ui}

## Start the Agent {#start-the-agent}

Start the Petclinic agent from the Control Center UI (**Health &gt; Monitoring &gt; Agents &gt; Agent Status by Service**), then confirm its status turns **Running** (green). For the full start, stop and restart procedure, see [Start, Stop &amp; Restart Agents](agent-operations-guide.md).

## Generate Traffic for Metrics and Traces {#generate-traffic-for-metrics-and-traces}

<div class="admonition example"><p class="admonition-title"><strong>Traffic Generator</strong></p><p>Run this from any server that can reach the target:</p><pre><code class="language-bash">for i in $(seq 1 20); do
  curl -s http://&lt;target_server_ip&gt;:8084/petclinicoracledb/ &gt; /dev/null
  sleep 2
done
</code></pre></div>

## View Data in HEAL UI {#view-data-in-heal-ui}

Open the HEAL UI:

```
https://<HEAL_PRIMARY_IP>:9998/heal-ui-service/
```

1.  Select your account (e.g., `MyCompany`) from the top-right dropdown
2.  Go to **Services** &gt; **Applications**
3.  You should see the **Petclinic** application card
4.  Click on it to see the **PetclinicService** in the service map

## How Long Does It Take for Data to Appear? {#how-long-does-it-take-for-data-to-appear}

| Data Type | Time After Agent Start |
| --- | --- |
| Host and component discovery | Immediate |
| KPI metrics (CPU, memory, response time) | 2-5 minutes |
| Transaction traces (in Jaeger) | 1-3 minutes (requires traffic) |
| ML baselines and anomaly detection | Several hours to days |
| Problems and warnings | Only when thresholds are breached |

## Check Traces in Jaeger {#check-traces-in-jaeger}

Open:

```
http://<JAEGER_SERVER_IP>:16686/search
```

Select the service `Apache_Tomcat_<TARGET_IP>_8084` from the dropdown and click **Find Traces**.

**Next** — Manage the agent lifecycle in [Start, Stop &amp; Restart Agents](agent-operations-guide.md), then confirm each agent is healthy with [Verification Commands](operations-verification-commands.md).
