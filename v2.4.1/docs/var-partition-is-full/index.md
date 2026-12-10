---
title: "Var Partition Is Full"
description: "Recover when the container data directory fills the /var partition."
heal_count: 2
---

When the docker/podman data directory is placed in var partition, the var partition consumes and fills completely. This prevents nomad services from starting.

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Use the topics below</strong> to review prerequisites, configuration steps, verification, and related operational guidance.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>2 articles</span></div><div class="heal-category-links"><a href="../var-partition-is-full-case-1-docker-podman/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Case 1: Docker/Podman</span></a><a href="../issue-with-user-account-automatic-inactivation/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Issue with User Account Automatic Inactivation</span></a></div></section></nav>
