---
title: "Security & TLS Monitoring"
description: "Inspect TLS protocol, cipher, and certificate-expiry details on monitored endpoints."
reading_time: 3
updated: "Oct 9, 2026"
updated_iso: "2026-10-09T04:51:45.274Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "205918b4-61ea-41c0-8b35-42d55871ad66"
---

HEAL checks TLS/SSL details on eligible listening endpoints that the agent can inspect. This helps prevent certificate expiry outages and detect insecure configurations.

---

## Prerequisite {#prerequisite}

TLS observations depend on a supported Component Agent and the required host utility. Review and verify the operating-system-specific requirement in [Component Agent Guide — Prerequisites](ca-guide-prerequisites.md).

## What Gets Monitored {#what-gets-monitored}

HEAL checks **eligible listening ports visible to the agent** on the target server and checks:

| Metric | What It Tells You | Collected Every |
| --- | --- | --- |
| **TLS Status** | Is TLS/SSL enabled on this port? (Yes/No) | Configured security-scan interval |
| **TLS Details** | What protocol version and cipher suite is in use? | Configured security-scan interval |
| **TLS Certificate Expiry** | How many days until the certificate expires? | Configured security-scan interval |

<div class="admonition info"><p class="admonition-title"><strong>No Configuration Needed</strong></p><p>Per-port setup may not be required for supported discovery, but actual coverage depends on the installed agent, permissions, exclusions, and deployment configuration. Verify the discovered endpoint set before relying on it.</p></div>

---

## Viewing Security Data in HEAL UI {#viewing-security-data-in-heal-ui}

1.  Go to **Service Details** → **Health Summary**
2.  Find the **Config Security Details** block under **Behaviour - VM/Host**
3.  Click on it to see the details

### What You'll See {#what-you-ll-see}

For each eligible listening port that the agent can inspect, HEAL can report:

| Port | TLS Enabled | Protocol | Cipher | Cert Expiry |
| --- | --- | --- | --- | --- |
| 8084 | No | — | — | — |
| 11001 | No | — | — | — |
| 9998 | Yes | TLSv1.2 | ECDHE-RSA-AES256-GCM-SHA384 | 365 days |

---

## Certificate Expiry Monitoring {#certificate-expiry-monitoring}

The most important security metric is **TLS Certificate Expiry**. This tells you how many days are left before each certificate expires.

### Renewal Bands {#renewal-bands}

These are the recommended renewal bands for the certificate expiry KPIs, along with the action for each. The band names below are renewal guidance, not severities HEAL reports: a metric carries up to three threshold levels — Low, Warning and Critical — so map the days-remaining values you want to act on onto that metric's threshold levels, as described in [Set KPI thresholds for a service](mltg-set-service-thresholds.md):

| Days Remaining | Band | Action |
| --- | --- | --- |
| &gt; 60 days | Normal | No action needed |
| 30 — 60 days | Warning | Plan certificate renewal |
| 7 — 30 days | High | Schedule immediate renewal |
| &lt; 7 days | **Critical** | Renew immediately — service disruption imminent |
| 0 or negative | **Expired** | Certificate has expired — HTTPS clients will reject connections |

Alert notifications are configured separately — to have HEAL notify your team when a certificate enters a warning or critical band, set up alerts on these KPIs as described in [Set KPI thresholds for a service](mltg-set-service-thresholds.md).

<div class="admonition danger"><p class="admonition-title"><strong>Certificate Expiry Outages</strong></p><p>Expired certificates are one of the most common causes of production outages. They silently break HTTPS, API calls, and inter-service communication. HEAL's automatic TLS monitoring reports expiry for certificates observed on the eligible monitored endpoints.</p></div>

---

## Detecting Insecure Ports {#detecting-insecure-ports}

If a port that should serve encrypted traffic shows **TLS Enabled = No**, TLS was not observed at that monitored endpoint. This does not by itself prove that the service is HTTP or that traffic is unencrypted end to end; verify the protocol and any upstream proxy or load-balancer TLS termination.

This could indicate:

-   The service was misconfigured after a restart
-   TLS was intentionally disabled for debugging and not re-enabled
-   A new service was deployed without TLS configuration

---

## Detecting Weak Ciphers {#detecting-weak-ciphers}

The TLS Details metric shows the protocol version and cipher suite. Watch for:

| Finding | Risk |
| --- | --- |
| SSLv3 or TLSv1.0 | Deprecated protocols — vulnerable to POODLE, BEAST attacks |
| TLSv1.1 | Deprecated — should upgrade to TLSv1.2 or TLSv1.3 |
| TLSv1.2 with strong cipher | Good |
| TLSv1.3 | Best — latest protocol |
| RC4 or DES ciphers | Weak ciphers — should be disabled |
