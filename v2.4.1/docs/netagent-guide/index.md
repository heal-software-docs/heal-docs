---
title: "NetAgent Guide"
description: "Install and configure the NetAgent packet-capture agent with ComponentAgent."
heal_count: 6
---

NetAgent is a real-time network packet capture, deep packet inspection, and analytics agent. It captures TCP traffic across one or more network interfaces, extracts performance metrics (KPIs) and per-session forensic data, and exports this information via named pipes to the ComponentAgent for monitoring TCP servers.

### Key Capabilities {#key-capabilities}

The following are the key capabilities of NetAgent:

-   **Passive Packet Capture:** Supports packet capture using libpcap from live network interfaces or offline files.
-   **TCP Session Tracking:** Tracks TCP connections using a full three-way handshake with a complete session state machine.
-   **KPI Aggregation:** Aggregates per-server performance metrics, including connection counts, timing metrics, byte counters, and retransmission statistics.
-   **Forensic Data Collection:** Generates per-session forensic records with microsecond-resolution timestamps for detailed analysis.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>6 articles</span></div><div class="heal-category-links"><a href="../na-guide-netagent-functionality/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>NetAgent Functionality</span></a><a href="../na-guide-kpi-metrics-exported/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>KPI Metrics Exported</span></a><a href="../na-guide-forensic-data-exported/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Forensic Data Exported</span></a><a href="../na-guide-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>NetAgent Guide — Prerequisites</span></a><a href="../na-guide-configuration-of-netagent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Configuration of NetAgent</span></a><a href="../na-guide-steps-for-integration-with-port-mirroring/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Steps for Integration with Port Mirroring</span></a></div></section></nav>
