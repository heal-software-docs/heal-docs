---
title: "HEAL Audit Report"
description: "Check which agents and instances send data to HEAL"
reading_time: 3
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T07:04:33.952Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "72f3b676-1884-4485-80e4-87fb95d1ab98"
---

The HEAL audit report compares what is configured in HEAL for an account with the data that HEAL received in the last 24 hours. Use it to find agents that are down, component instances that send no data, and trace sources that are not configured yet.

The report is a spreadsheet, not a screen in the HEAL UI. Ask your HEAL administrator for it. Administrators find the steps in the deployment guide, under [To generate the HEAL audit report](deploy-heal-v2-4-2-december-end-release.md#audit-report).

## <span id="read-audit-report"></span>To read the report {#to-read-the-report}

The file has three sheets:

| Sheet | What it shows |
| --- | --- |
| Audit Report | For each component instance: whether its agents are up, and whether its KPIs and transactions arrive. |
| JIM Coverage | For each Java-based component instance: whether it has a JIM agent, and whether its transactions arrive. |
| Unconfigured Jaeger Sources | The services and agents that send traces, but are not fully configured in HEAL. |

A report for one application or one service limits only the first sheet. The other two sheets always cover the whole account. The times are in the time zone of the account.

### <span id="audit-report-sheet"></span>Audit Report {#audit-report}

The first lines show the account, the period and the number of records. Below them, there is one row for each agent of a component instance. In the extracts, the values that need your attention are highlighted.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-audit-sheet-main.png" alt="Extract of the Audit Report sheet with the columns Service, HostName, ComponentInstance, AgentType, AgentHeartbeatStatus, KpiDataCollection and TransactionCollection. The values Down, No, Partial and None are highlighted."><figcaption class="fd-image-caption">Extract of the Audit Report sheet</figcaption></figure>

These values show the state:

| Column | Value | Meaning |
| --- | --- | --- |
| AgentType | None | The component instance has no agent. |
| AgentHeartbeatStatus | Up | The last heartbeat of the agent is not older than 60 minutes. |
|  | Down | The last heartbeat is older than 60 minutes. |
|  | No Data | HEAL found no heartbeat of the agent. |
| KpiDataCollection | Yes | All the configured KPIs of the instance arrive. |
|  | Partial | Only some of the configured KPIs arrive. |
|  | No | No KPI arrived in the last 60 minutes. |
|  | N-A | It does not apply. For example, this agent collects no KPIs. |
| TransactionCollection | Yes | Transactions arrived in the period. |
|  | No | No transaction arrived in the period. |
|  | N-A | It does not apply. For example, this agent collects no transactions. |

`AgentLastHeartbeatTime`, `KpiLastDataTime` and `TxnLastDataTime` show when the last data arrived. `KpiCollectionDelay` and `TxnCollectionDelay` show how old it is, for example `7 min`. A dash means that there is no value.

The limits of 24 hours and 60 minutes are default values. Your HEAL administrator can change them.

### <span id="jim-coverage-sheet"></span>JIM Coverage {#jim-coverage}

This sheet lists only the Java-based component instances, for example Apache Tomcat, JBoss or WebLogic.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-audit-sheet-jim.png" alt="Extract of the JIM Coverage sheet with the columns Service, ComponentType, ComponentInstance, JimConfigured, Jim Agent, TxnCollecting and LastTxnCollectedTime. The value No is highlighted in JimConfigured and in TxnCollecting."><figcaption class="fd-image-caption">Extract of the JIM Coverage sheet</figcaption></figure>

These columns show the state:

| Column | Meaning |
| --- | --- |
| JimConfigured | `Yes` if the instance has a JIM agent, otherwise `No`. |
| Jim Agent | The identifier of the JIM agent. |
| TxnCollecting | `Yes` or `No`: whether transactions arrive from this instance. `N-A` if it has no JIM agent. |
| LastTxnCollectedTime | The time of the last transaction. |

### <span id="unconfigured-jaeger-sources-sheet"></span>Unconfigured Jaeger Sources {#unconfigured-jaeger-sources}

Each row is a source that sends traces to Jaeger. If the service and the agent of a source are both configured in HEAL, the source is not in the list.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/v242-audit-sheet-jaeger.png" alt="Extract of the Unconfigured Jaeger Sources sheet with all its columns. The value No is highlighted in Service Configured In HEAL and in Agent Configured In HEAL."><figcaption class="fd-image-caption">Extract of the Unconfigured Jaeger Sources sheet</figcaption></figure>

These are the columns:

| Column | Meaning |
| --- | --- |
| Jaeger Service UID, Jaeger Agent UID, TargetIP | The service, the agent and the server that send the traces. |
| Service Configured In HEAL, Agent Configured In HEAL | Which of the two is missing in HEAL. |
| Application Name In HEAL, Service Name In HEAL, Instances Mapped In HEAL | What HEAL already knows about this source. |

## <span id="act-on-audit-report"></span>To correct the problems {#to-correct-the-problems}

Use this table to decide what to do:

| Result | What to do |
| --- | --- |
| `None` in AgentType | If HEAL must monitor this instance, install an agent and map it to the instance. |
| `Down` or `No Data` in AgentHeartbeatStatus | On the host, check that the agent runs and that it can reach HEAL. |
| `No` or `Partial` in KpiDataCollection | Check that the agent is up. Then check its connection to the component: the address, the port, the user and the permissions. |
| `No` in TransactionCollection or TxnCollecting | Check whether the application had traffic. If it had, check the agent that collects the transactions. |
| `No` in JimConfigured | If HEAL must collect the transactions of this instance, install a JIM agent. |
| A row in Unconfigured Jaeger Sources | Add the missing service or agent in the Control Center. |
