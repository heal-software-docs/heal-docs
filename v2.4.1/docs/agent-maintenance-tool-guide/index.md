---
title: "Agent Maintenance Tool Guide"
description: "Install, upgrade, roll back, and uninstall HEAL agents with the AMT CLI tool."
heal_count: 8
---

## What the Agent Maintenance Tool is {#what-the-agent-maintenance-tool-is}

The Agent Maintenance Tool (AMT) is a command-line utility that performs maintenance operations on HEAL agents through the Supervisor running on the target box. Instead of having IT personnel manually install and upgrade agents on each machine — an effort that grows with the number of target boxes in the data center — the Supervisor carries out these operations on your behalf.

You drive the tool by running `agent-maintenance-tool.sh` with a set of case-sensitive attributes (such as `SupervisorId`, `AgentType`, and `Command`). It supports the following HEAL agents: ForensicAgent, PSAgent, ComponentAgent, LogForwarder, JIMAgent, VersionUtil, Supervisor, and LogScanAgent.

Using the AMT you can:

-   Install an agent of a required version on a target box
-   Fetch and update an agent's configuration remotely
-   Upgrade an agent (the Supervisor backs up the existing version first)
-   Roll back or uninstall an agent
-   Push files to the target box, including the Supervisor directory

## In this guide {#in-this-guide}

Start with the Introduction to understand the tool and its architecture, then move to the specific operation you need.

| Article | What it covers |
| --- | --- |
| [Agent Maintenance Tool: Introduction](../agent-maintenance-tool-guide-introduction.md) | What the AMT does, the maintenance operations it supports, the agent package format, and the agent directory structure. |
| [Agent Maintenance Tool: Command Structure](../agent-maintenance-tool-guide-command-structure.md) | The case-sensitive attributes that make up an AMT command, the queries used to fetch their values, and the command response codes. |
| [Install Agent](../agent-maintenance-tool-guide-install-agent.md) | The Install command for placing a required agent version on a target box. |
| [Agent Configuration](../agent-maintenance-tool-guide-agent-configuration.md) | Fetching an agent's configuration files and updating settings remotely, including the agents' self-healing parameters. |
| [Upgrade Agent](../agent-maintenance-tool-guide-upgrade-agent.md) | The Upgrade command, which backs up the current version before installing the new one. |
| [Agent Maintenance Tool: Agent File](../agent-maintenance-tool-guide-agent-file.md) | Copying files to the target box using the PushFile command. |
| [Uninstall Agent](../agent-maintenance-tool-guide-uninstall-agent.md) | The Uninstall command for removing the currently installed agent version. |
| [Generating the Multi-Command File](../agent-maintenance-tool-guide-generating-the-multi-command-file.md) | Generate the multi-command file for `FetchFile` automatically from the agent topology, and hand it off to the tool. |

<div class="admonition info"><p class="admonition-title">Before you run a command</p><p>Several operations require you to stop the target agent from the Control Center UI before executing the command. Check the note at the top of each article for its specific prerequisites.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>8 articles</span></div><div class="heal-category-links"><a href="../agent-maintenance-tool-guide-introduction/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Agent Maintenance Tool: Introduction</span></a><a href="../agent-maintenance-tool-guide-command-structure/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Agent Maintenance Tool: Command Structure</span></a><a href="../agent-maintenance-tool-guide-install-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Install Agent</span></a><a href="../agent-maintenance-tool-guide-agent-configuration/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Agent Configuration</span></a><a href="../agent-maintenance-tool-guide-upgrade-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Upgrade Agent</span></a><a href="../agent-maintenance-tool-guide-agent-file/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Agent Maintenance Tool: Agent File</span></a><a href="../agent-maintenance-tool-guide-uninstall-agent/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Uninstall Agent</span></a><a href="../agent-maintenance-tool-guide-generating-the-multi-command-file/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Generating the Multi-Command File</span></a></div></section></nav>
