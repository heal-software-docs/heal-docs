---
title: "Authentication & Sessions (Keycloak)"
description: "Administer identity, Keycloak, sessions, password policy, and access controls."
heal_count: 3
---

Authentication &amp; Sessions (Keycloak) collects administrator guidance for the Keycloak-based identity controls that govern authentication, sessions, and passwords in HEAL. Keycloak v26 is the identity provider HEAL uses for authentication — HEAL does not store or validate passwords itself.

## What's inside {#what-s-inside}

-   [**Keycloak Administration Console**](../keycloak-administration-console.md) — open the v26 console to administer the HEAL realm, recovery, sessions, and identity settings.
-   [**Password Policy**](../password-policy.md) — the canonical password complexity, expiration, and reset rules, all enforced through Keycloak.
-   [**Session Timeouts and Concurrent-Session Limits**](../heal-ui-security.md) — configure Keycloak v26 realm session lifetimes and concurrent-session controls used by the HEAL UI.

Apply identity changes to the HEAL realm, not the master realm, and validate them in a non-production environment before rollout. Federated users may remain subject to their external identity provider's policies.

<div class="admonition info"><p class="admonition-title">Keycloak is the source of truth</p><p>Password rules, sessions, and authentication are administered in Keycloak, not in HEAL directly. Record the current setting before you change it.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>3 articles</span></div><div class="heal-category-links"><a href="../keycloak-administration-console/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Keycloak Administration Console</span></a><a href="../password-policy/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Password Policy</span></a><a href="../heal-ui-security/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Session Timeouts and Concurrent-Session Limits</span></a></div></section></nav>
