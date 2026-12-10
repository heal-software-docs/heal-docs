---
title: "Keycloak Operational Issues"
description: "To manage the load of wildfly, create a second instance of wildfly and keep it behind haproxy."
hide_lead: true
heal_count: 4
---

To manage the load of wildfly, create a second instance of wildfly and keep it behind haproxy. nomad file.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Use the topics below</strong> to review prerequisites, configuration steps, verification, and related operational guidance.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>4 articles</span></div><div class="heal-category-links"><a href="../create-multiple-wildfly-services-configuration/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Create Multiple Wildfly Services Configuration</span></a><a href="../unable-to-send-an-email-notification/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Unable to send an email notification</span></a><a href="../port-status-attributes-cause-error-500-in-control-center/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Port Status Attributes Cause Error 500 in Control center</span></a><a href="../unable-to-log-in-as-appsoneadmin-in-heal/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Unable to Log in as 'appsoneadmin' in HEAL</span></a></div></section></nav>
