---
title: "Platform Infrastructure"
description: "HEAL platform services and components: data flow and where to configure them."
heal_count: 11
---

This section documents the platform services and infrastructure that run behind HEAL — the backend microservices that ingest, process, and serve monitored data, and the datastores and configuration systems that support them. Use it to understand how the pieces fit together before installing, configuring, or troubleshooting an individual component.

## Data-flow pipeline {#data-flow-pipeline}

At a high level, monitored data moves through HEAL in one direction:

Agents  →  Data Receiver  →  OpenSearch / Percona  →  HEAL services  →  UI

Agents forward KPI, transaction, and forensic data to the **Data Receiver**, which routes time-series data into **OpenSearch** while configuration and master data lives in **Percona**. The HEAL platform services read from these stores, and the HEAL UI presents the results to operators.

## What's inside {#what-s-inside}

| Topic | What it covers |
| --- | --- |
| [HEAL Services](../heal-services/index.md) | Reference for the backend platform microservices — each service's purpose, its Consul configuration keys, and the health metrics it exposes. |
| [Percona Guide](../percona-guide.md) | The MySQL-compatible relational database that stores HEAL configuration data: architecture, master-master replication, the tables overview, and upgrade procedures. |
| [Data Receiver Configuration Guide](../data-receiver-segregation-config-guide.md) | Segregating and configuring the Data Receiver: per-component agent mapping in Percona and the matching HAProxy endpoint configuration. |

<div class="admonition info"><p class="admonition-title">Where to start</p><p>New to the platform? Begin with <a href="../heal-services/">HEAL Services</a> for the microservice reference, then read the <a href="../percona-guide/">Percona Guide</a> and <a href="../data-receiver-segregation-config-guide/">Data Receiver Configuration Guide</a> for the data layer that supports them.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name"><a href="../heal-services/">HEAL Services</a></div><span>9 articles</span></div><div class="heal-category-links"><a href="../heal-services-percona/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Percona</span></a><a href="../heal-services-heal-services-overview/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>HEAL Services Overview</span></a><a href="../heal-services-action-detector/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Action Detector</span></a><a href="../heal-services-notification-processor/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Notification Processor</span></a><a href="../heal-services-heal-ui-service/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>HEAL UI Service</span></a><a href="../heal-services-data-emitter/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Data Emitter</span></a></div><a class="heal-show-all" href="../heal-services/">All 8 →</a></section><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">More in this section</div><span>2 articles</span></div><div class="heal-category-links"><a href="../percona-guide/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Percona Guide</span></a><a href="../data-receiver-segregation-config-guide/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Data Receiver Configuration Guide</span></a></div></section></nav>
