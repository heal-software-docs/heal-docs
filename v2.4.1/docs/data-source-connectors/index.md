---
title: "Data-source Connectors"
description: "Setup guides for connectors that pull data from external sources into HEAL."
heal_count: 8
---

**Data-source connectors** are inbound integrations that ingest supported metrics, events, logs, topology, or transaction-related data from external platforms. They let HEAL analyze that data alongside agent-collected telemetry. Exact coverage depends on the source platform, connector configuration, permissions, and HEAL release.

| Connector | Capability | Setup guide |
| --- | --- | --- |
| [SAP](../data-source-connector-sap.md) | Configured SAP application KPIs and transaction-related data | [Open setup](../sap-connector/index.md) |
| [SAP HANA](../data-source-connector-sap-hana.md) | Configured SAP HANA database KPIs | [Open setup](../sap-hana-connector/index.md) |
| [Dynatrace](../data-source-connector-dynatrace.md) | Configured observability data from supported Dynatrace APIs | [Open setup](../dynatrace-connector/index.md) |
| [Kubernetes](../data-source-connector-kubernetes.md) | Configured Kubernetes and Prometheus KPIs | [Open setup](../kubernetes-connector/index.md) |
| [Azure](../data-source-connector-azure.md) | Configured Microsoft Azure monitoring data | [Open setup](../azure-connector/index.md) |
| [AWS](../data-source-connector-aws.md) | Configured CloudWatch metrics and log-derived KPIs | [Open setup](../aws-connector/index.md) |
| [AppDynamics](../data-source-connector-appdynamics.md) | Configured application and instance KPIs and transaction-related data | [Open setup](../appdynamics-connector/index.md) |
| [Elasticsearch](../data-source-connector-elasticsearch.md) | Configured index data mapped to LogScan KPIs and services | [Open setup](../elasticsearch-connector/index.md) |

This catalog covers connector families that have published source-specific setup guidance. References elsewhere to customer-specific or additional vendor adapters are not a general support commitment; confirm availability, compatibility, and delivery scope in writing for the applicable HEAL release and engagement.

## How connectors differ from other workflows {#how-connectors-differ-from-other-workflows}

A data-source connector collects from an external platform without requiring a HEAL agent on that source system. Outbound notification delivery and Unified Ticketing Plugin workflows belong under [Notifications, Ticketing &amp; Incident Response](../notifications-and-ticketing/index.md). They do not collect telemetry into HEAL.

## Plan a connector deployment {#plan-a-connector-deployment}

Begin with the [HEAL Connectors Standard Operating Procedure](../heal-connectors-sop/index.md), then use the applicable source-specific setup guide. Confirm source and HEAL release support, least-privilege credentials, verified TLS trust, required network access, approved data scope, validation criteria, and a rollback plan before production use.

<div class="admonition info"><p class="admonition-title">Installation and configuration</p><p>Browse all procedures in <a href="../data-source-connector-setup/">Data-source Connector Setup</a>.</p></div>


<nav class="heal-category-sections" aria-label="In this section" data-search-exclude><section class="heal-category-section"><div class="heal-category-section-title"><div class="heal-category-section-name">In this section</div><span>8 articles</span></div><div class="heal-category-links"><a href="../data-source-connector-sap/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>SAP Connector</span></a><a href="../data-source-connector-sap-hana/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>SAP HANA Connector</span></a><a href="../data-source-connector-dynatrace/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Dynatrace Connector</span></a><a href="../data-source-connector-kubernetes/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Kubernetes Connector</span></a><a href="../data-source-connector-azure/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Azure Connector</span></a><a href="../data-source-connector-aws/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>AWS Connector</span></a><a href="../data-source-connector-appdynamics/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>AppDynamics Connector</span></a><a href="../data-source-connector-elasticsearch/"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg><span>Elasticsearch Connector</span></a></div></section></nav>
