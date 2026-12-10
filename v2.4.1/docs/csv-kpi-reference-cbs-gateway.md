---
title: "CBS Gateway KPI reference"
description: "KPI names, identifiers, units and descriptions for CBS Gateway in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.758Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "479138af-00ed-4dfa-850c-468e66e41f75"
---

Component key: `CBS Gateway`. Inventory type: Application Server.

See also: [KPI Metrics Exported](na-guide-kpi-metrics-exported.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## TCP Stats {#tcp-stats}

Category identifier: `TCP_Server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Sessions | `cbsg_totalSessionCount` | Count | The total number of sessions that are detected by the agent since agent startup |
| Min Session Establish Time | `cbsg_minSessionEstTime` | Microseconds | Minimum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) |
| Max Session Establish Time | `cbsg_maxSessionEstTime` | Microseconds | Maximum time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) |
| Avg Session Establish Time | `cbsg_avgSessionEstTime` | Microseconds | Average time taken for completing the TCP connection establishment (SYN, SYN+ACK, ACK) |
| Refused Sessions | `cbsg_refusedSessionCount` | Count | The total number of sessions that have been refused by server or client. |
| Refused By Server Sessions | `cbsg_refusedByServerSessionCount` | Count | The total number of sessions that have been refused by server. |
| Refused By Client Sessions | `cbsg_refusedByClientSessionCount` | Count | The total number of sessions that have been refused by client. |
| Reset Sessions | `cbsg_resetSessionCount` | Count | The total number of sessions that have been reset by the server or client. |
| Reset By Server Sessions | `cbsg_resetByServerSessionCount` | Count | The total number of sessions that have been reset by the server. |
| Reset By Client Sessions | `cbsg_resetByClientSessionCount` | Count | The total number of sessions that have been reset by the client. |
| Closed Sessions | `cbsg_closedSessionCount` | Count | The total number of sessions that have been closed or terminated normally by either the client or the server. |
| Closed By Server Sessions | `cbsg_closedByServerSessionCount` | Count | The number of sessions that have been closed or terminated by the server. |
| Closed By Client Sessions | `cbsg_closedByClientSessionCount` | Count | The number of sessions that have been closed or terminated by the client. |
| Incomplete Sessions | `cbsg_incompleteSessionCount` | Count | The number of sessions that have started but were not completed successfully. |
| Min Session Life Time | `cbsg_minSessionLifeTime` | Microseconds | The shortest duration for which TCP connections have remained active before being closed or terminated. |
| Max Session Life Time | `cbsg_maxSessionLifeTime` | Microseconds | The longest duration for which TCP connections have remained active before being closed or terminated. |
| Avg Session Life Time | `cbsg_avgSessionLifeTime` | Microseconds | The average duration for which TCP connections have remained active before being closed or terminated. |
| Tx Bytes | `cbsg_txBytes` | Bytes | The total amount of data transmitted from the server over a specific period. |
| Rx Bytes | `cbsg_rxBytes` | Bytes | The total amount of data received by the server over a specific period. |
| Current Sessions | `cbsg_currentSessionCount` | Count | The total number of active sessions that are currently being handled by the server. |
| Min Session Response Time | `cbsg_minSessionResTime` | Microseconds | The minimum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Max Session Response Time | `cbsg_maxSessionResTime` | Microseconds | The maximum time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Avg Session Response Time | `cbsg_avgSessionResTime` | Microseconds | The average time taken to respond to a request. This may be inaccurate if TCP server handles requests/responses asynchronously. |
| Duplicate Packets Transmitted | `cbsg_dupTxCount` | Count | Number of packets that were sent from server to client after clients acknowledgment |
| Duplicate Packets Received | `cbsg_dupRxCount` | Count | Number of packets that were sent from client to server after servers acknowledgment |
| Retransmitted Sent Packets | `cbsg_retransTxCount` | Count | Number of packets that were sent from server to client before clients acknowledgment |
| Retransmitted Received Packets | `cbsg_retransRxCount` | Count | Number of packets that were sent from client to server before servers acknowledgment |
| Duplicate Data Transmitted | `cbsg_dupTxBytes` | Bytes | Number of bytes that were sent from server to client after clients acknowledgment |
| Duplicate Data Received | `cbsg_dupRxBytes` | Bytes | Number of bytes that were sent from client to server after servers acknowledgment |
