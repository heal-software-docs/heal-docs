---
title: "OTel Collector Upgrade Guide"
description: "Upgrade the OpenTelemetry Collector and validate the result."
heal_count: 3
---

> **Note:** This guide upgrades the OpenTelemetry Collector on its own; to upgrade HEAL v2.3.4 to v2.4.1, follow [Upgrading to HEAL v2.4.1](../upgrading-to-heal-v2-4-1-guide/index.md).

Use this guide to upgrade the OpenTelemetry Collector safely between supported versions. Review configuration differences, deployment prerequisites, validation checks, and trace-drop calculations before and after the rollout.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Next step.</strong> Start with Introduction, then follow the procedure for your target version and validate trace handling after deployment.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>3 articles</span></div><div class="heal-category-links"><a href="../otel-collector-upgrade-guide-introduction/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Introduction</span></a><a href="../otel-collectorupgrade-v130-to-v131/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Otel-collector_Upgrade v1.3.0 to v1.3.1</span></a><a href="../tail-sampling-trace-drop-calculation-unintentional-drops/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Tail Sampling Trace Drop Calculation (Unintentional Drops)</span></a></div></section></nav>
