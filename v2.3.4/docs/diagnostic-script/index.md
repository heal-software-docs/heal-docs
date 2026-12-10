---
title: "Diagnostic Script"
description: "Run and interpret the HEAL diagnostic script for troubleshooting."
heal_count: 5
---

## About this Document {#about-this-document}

This document provides detailed instructions on configuring, running, and interpreting the HEAL Diagnostic Script for effective system troubleshooting.

> **Note:** The procedures mentioned in this guide are administrator-level tasks. Users should be familiar with concepts of computer networks, network protocols, and system administration.

### Document Conventions {#document-conventions}

| Font Style | Description | Example |
| --- | --- | --- |
| Bold | File name | **Config.sh** |
| Bold and Italics | Folder Path | ***/&lt;Install\_Dir&gt;/Heal/*** |
| Forward slash (/) after a folder name | Folder/Directory name | Conf/ |
| Underline | URLs or Hyperlinks | support@healsoftware.ai |

## Introduction {#introduction}

The HEAL Diagnostic Script aims to simplify the process of gathering comprehensive diagnostic information for troubleshooting. This one-stop tool gathers logs, configurations, and system data into a neatly organized, easily shareable format.

> **Important:** Always run this script as the first step when an error occurs to collect relevant data for debugging.

> **Caution:** Do not run this script if the system is under high load.


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>5 articles</span></div><div class="heal-category-links"><a href="../diag-guide-prerequisites/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Diagnostic — Prerequisites</span></a><a href="../diag-guide-preparation-steps/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Preparation Steps</span></a><a href="../diag-guide-configuration/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Diagnostic — Configuration</span></a><a href="../diag-guide-running-the-diagnostic-script/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Running the Diagnostic Script</span></a><a href="../diag-guide-understanding-the-output/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Understanding the Output</span></a></div></section></nav>
