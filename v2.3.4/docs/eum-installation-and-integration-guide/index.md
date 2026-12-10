---
title: "EUM Installation & Integration Guide"
description: "Install and integrate HEAL End User Monitoring, from instrumentation to dashboards."
heal_count: 4
---

This guide walks you through installing and integrating HEAL End User Monitoring (EUM) end to end: embedding the EUM SDK in your web application, configuring the backend for OpenTelemetry (OTEL) trace ingestion, installing the LogScan agent on target servers, and deploying the Grafana dashboards where the data lands. For what EUM measures and how it fits into HEAL's digital experience story, start with Digital Experience Monitoring and End User Monitoring (EUM) .

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Use the topics below</strong> to review prerequisites, configuration steps, verification, and related operational guidance.</p></div>

## Mobile application instrumentation {#mobile-application-instrumentation}

For Flutter, React Native, native Android, or native iOS instrumentation, continue with [Mobile SDK Integration Guides](../mobile-sdk-integration-guides/index.md). Use the shared backend ingestion topics here for the server-side path.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>4 articles</span></div><div class="heal-category-links"><a href="../architecture-and-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Architecture and Prerequisites</span></a><a href="../heal-end-user-monitoring-guide-eum-overhead-data/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>EUM Overhead Data</span></a><a href="../backend-configuration-for-otel-data-ingestion/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Backend Configuration for OTEL Data Ingestion</span></a><a href="../heal-end-user-monitoring-guide-deploying-the-grafana-dashboard/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Deploying the Grafana Dashboard</span></a></div></section></nav>
