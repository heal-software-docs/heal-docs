---
title: "Gen AI Assistant (HEAL Chatbot)"
description: "Ask the LLM-powered chatbot natural-language questions about an incident."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.887Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "4c87db95-5af5-42f2-b1a3-20bd37850ecd"
---

HEAL’s Gen AI assistant is a chatbot, powered by a large language model, that answers natural-language questions about an incident. It analyzes the incident data and produces AI-generated insights to support root cause analysis and resolution planning.

You open the chatbot from the **RCA Assist** icon on the Incident Details page, so every conversation is anchored to one specific incident.

**Availability.** The Gen AI assistant is an optionally deployed, GPU-backed GenAI module — it is not part of every HEAL installation. If you do not see the **RCA Assist** icon on the Incident Details page, the module is not enabled in your environment. See the [GenAI Integration Guide](heal-aiops-installation-and-configuration/index.md) for deployment and enablement.

## How to use it {#how-to-use-it}

1.  **Open the incident** you want to analyze on the [Incident Details](incident-details.md) page.
2.  **Click the RCA Assist icon** to open the HEAL Chatbot panel.
    
    ![Open the HEAL Chatbot with the RCA Assist icon](https://docs.healsoftware.ai/v2.3.4/assets/media/id_d28cad198c_4d669a78aeb7.png)
    
    The chatbot panel appears. You can minimize it again with the same icon.
    
    ![HEAL Chatbot panel](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6c29269060_9599225df425.png)
    
3.  **Type your question** in the **Ask me anything** field. For example: *What are the services affected by this incident?*
    
    ![Asking the chatbot a question](https://docs.healsoftware.ai/v2.3.4/assets/media/id_242013646f_0bf117e9efbf.png)
    
4.  **Read the response** and act on the insights.

**Tip.** You can ask follow-up questions to refine the investigation or request specific corrective actions.

## Example prompts {#example-prompts}

The chatbot works best with direct, incident-focused questions. Use these as starting points:

| Goal | Example prompts |
| --- | --- |
| **Impact triage** | *What are the services affected by this incident?*<br>*Which transactions are impacted, and how severely?*<br>*When did this incident start, and is it still ongoing?* |
| **Root cause** | *What is the likely root cause of this incident?*<br>*Which events occurred first, and on which host?*<br>*Summarize the anomalous KPIs behind this incident.* |
| **Remediation** | *What corrective actions do you recommend for this incident?*<br>*What should I check first to resolve this issue?* |

**Limitations.** The chatbot’s answers are scoped to the data of the incident you have selected — it does not answer general questions about your environment or other incidents. As with any AI-generated output, review and verify suggested corrective actions before executing them on production systems.

Next

-   [Incident Details](incident-details.md) — open one incident.
-   [Root Cause Analysis](root-cause-analysis.md) — automated RCA in HEAL.
-   [GenAI Integration Guide](heal-aiops-installation-and-configuration/index.md) — deploy and enable the GenAI module.
