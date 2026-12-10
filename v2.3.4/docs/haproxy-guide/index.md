---
title: "HAProxy Guide"
description: "How HAProxy routes and load-balances traffic across HEAL platform services."
heal_count: 2
---

HAProxy (High Availability Proxy) is a high-performance TCP/HTTP load balancer and reverse proxy server. In the HEAL platform, HAProxy serves as the primary entry point for all incoming traffic, distributing requests across multiple backend servers to ensure high availability, fault tolerance, and optimal performance.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Use the topics below</strong> to review prerequisites, configuration steps, verification, and related operational guidance.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>2 articles</span></div><div class="heal-category-links"><a href="../module-configuration-haproxy-guide-introduction/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Introduction</span></a><a href="../haproxy-firewall-port-requirements/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>HAProxy Firewall Port Requirements</span></a></div></section></nav>
