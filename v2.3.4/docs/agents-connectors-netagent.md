---
title: "NetAgent"
description: "Network packet-capture agent that gives transaction visibility without instrumentation."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.119Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dd681b59-9fa7-4d6a-a1b9-35a03d30dc97"
---

## NetAgent {#netagent}

NetAgent is HEAL's network packet-capture / deep-packet-inspection agent. It captures application transaction traffic directly at the network layer, so you get transaction visibility **without instrumenting the application**. The [Component Agent](agents-connectors-component-agent.md) consumes NetAgent's output over a named pipe and forwards it into the HEAL platform.

| Property | Details |
| --- | --- |
| **What it is** | A network deep-packet-inspection agent that reconstructs transactions by observing traffic on the host's network interface — no code changes or app restart required |
| **Runs as** | A standalone capture process alongside the monitored application on the same host |
| **Communication** | Writes reconstructed transaction records to a **named pipe**; the Component Agent reads the pipe and ships the data upstream |
| **Data it collects** | Network-level transaction data — response times, throughput, and error rates derived from the wire, with no application instrumentation |
| **Purpose** | Transaction and service-level monitoring for applications that cannot or should not be instrumented in-process |

---

## What NetAgent Captures {#what-netagent-captures}

| Signal | Description | Where It Shows |
| --- | --- | --- |
| **Transactions** | Requests reconstructed from captured packets (URL/operation, status, volume) | HEAL UI → Transactions |
| **Response Time** | End-to-end latency measured on the wire for each transaction | HEAL UI → Transactions → Response Time |
| **Error Rates** | Failed or error-status responses observed in the traffic | HEAL UI → Service views |

---

## Data Flow {#data-flow}

```
App network traffic (NIC)
      ↓
NetAgent (packet capture + DPI)
      ↓  named pipe (/home/heal/Agent/NetAgent/<pipe-name>)
Component Agent
      ↓  HAProxy (heal-lb.example.com:9998)
HEAL platform → HEAL UI (Transactions / Service views)
```

---

**[Install &amp; configure →](na-guide-netagent-functionality.md)** — full functionality, interface binding, and pipe setup. Review the [prerequisites](na-guide-prerequisites.md) first.

Next

-   [Component Agent](agents-connectors-component-agent.md) — the consumer that reads NetAgent's pipe and forwards its data.
-   [NetAgent Functionality](na-guide-netagent-functionality.md) — the deep install-and-configure guide.
-   [Agents &amp; Connectors Overview](agents-and-connectors/index.md) — see how NetAgent fits with the rest of the fleet.
