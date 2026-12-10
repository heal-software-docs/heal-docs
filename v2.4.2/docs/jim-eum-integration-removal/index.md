---
title: "JIM & EUM Integration Removal (Linux)"
description: "Remove JIM and EUM integrations from Linux servers."
heal_count: 2
---

Start by stopping and uninstalling HEAL agent services from the Windows host using the procedure below. After the agents are removed, use the linked topics to clean up JIM/Monitor-JVM and EUM/DEM integrations on application and HEAL servers.

## Windows Agent Uninstallation {#windows-agent-uninstallation}

### 3.1 Stop Agent Services {#3-1-stop-agent-services}

1.  Open **Services** (`services.msc`) on the target machine.
2.  Locate all HEAL agent services (e.g., `HEAL Supervisor`, `HEAL Component Agent`).
3.  Right-click each service and select **Stop**.
4.  Ensure **all** agent services are stopped before proceeding.

### 3.2 Uninstall the Agents {#3-2-uninstall-the-agents}

1.  Open **Control Panel** &gt; **Programs and Features**.
2.  Select the HEAL agent from the list.
3.  Click **Uninstall** to remove the agent.
4.  Repeat for each installed agent.

<div class="admonition note"><p class="admonition-title"><strong>Important Notes</strong></p><ul><li><strong>Do not</strong> uninstall agents before stopping the services.</li><li>Agents must be uninstalled <strong>before</strong> removing Java (if Java was installed specifically for HEAL agents).</li><li>After uninstallation, verify that agent directories have been removed from the installation path.</li></ul></div>

<div class="admonition info"><p class="admonition-title">Note</p><p><strong>Continue with integration cleanup.</strong> Open the JIM/EUM web-server cleanup or EUM/DEM backend cleanup topic as applicable.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>2 articles</span></div><div class="heal-category-links"><a href="../jim-removal-and-eum-web-server-cleanup/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>JIM Removal and EUM Web-Server Cleanup</span></a><a href="../eum-dem-backend-cleanup-and-validation/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>EUM/DEM Backend Cleanup and Validation</span></a></div></section></nav>
