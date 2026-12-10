---
title: "Finacle"
description: "Custom-script monitoring of Finacle transaction and resource metrics."
reading_time: 2
updated: "Aug 6, 2026"
updated_iso: "2026-08-06T04:22:18.328Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "79fa86fc-325d-466c-a2f7-4c4527daffde"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| App Server | Finacle | 10 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

Finacle services are monitored using custom scripts. These scripts collect various performance and operational metrics, such as transaction times, error rates, and resource utilization. HEAL’s Component Agent gathers this data and sends it to the HEAL platform for detailed analysis and reporting.

## KPIs collected {#kpis-collected}

KPIs HEAL collects for Finacle services, as shown in Service Details.

| VERSION | KPI\_NAME | KPI\_DESCRIPTION | UNITS |
| --- | --- | --- | --- |
| 10 | Business Error | CBC Business Error Percentage For CBC LOG Monitoring | Percentage |
| 10 | Business Error Count | CBC Business Error Count For CBC LOG Monitoring | Count |
| 10 | Card Issuer Inoperative | CBC Card Issuer Inoperative For CBC LOG Monitoring | Count |
| 10 | Close Wait | Number of close\_wait connections for a given port | Count |
| 10 | Core Dump | Get coredump from the file. Take the diff of old and current values | Count |
| 10 | Duplicate Transaction | CBC Duplicate Transaction For CBC LOG Monitoring | Count |
| 10 | Established | Number of established connections for a given port | Count |
| 10 | Established Status | Check port is established | Count |
| 10 | Failure | CBC Failure Percentage For CBC LOG Monitoring | Percentage |
| 10 | Failure Count | CBC Failure Count For CBC LOG Monitoring | Count |
| 10 | File Watch | KPI shows file content as a hash | Text |
| 10 | Fin Wait | Number of fin wait connections for a given port | Count |
| 10 | Finacle Errors | Finacle server log error count | Count |
| 10 | Format Error | CBC Format Error for CBC LOG Monitoring | Count |
| 10 | Insufficient Funds | CBC Insufficient Funds for CBC LOG Monitoring | Count |
| 10 | Invalid Account Number | CBC Invalid Account Number for CBC LOG Monitoring | Count |
| 10 | Invalid Transaction Amount OR Currency | CBC Invalid Transaction Amount OR Currency for CBC LOG Monitoring | Count |
| 10 | Key Value | KPI shows configuration properties | Text |
| 10 | Li Server | Number of li servers | Count |
| 10 | Li Server BC Echo | Number of limo servers BC echo | Count |
| 10 | Li Server BC Echo Status | Li server BC echo availability | Count |
| 10 | Li Server BC Mon | Number of limo servers BC mon | Count |
| 10 | Li Server BC Mon Status | Li server BC mon availability | Count |
| 10 | Li Server GUP | Number of limo servers GUP | Count |
| 10 | Li Server GUP Status | Li server GUP availability | Count |
| 10 | Li Server SOD | Number of limo servers SOD | Count |
| 10 | Li Server SOD Status | Li server SOD availability | Count |
| 10 | Li Server Status | Li server availability | Count |
| 10 | Limo Server | Number of limo servers | Count |
| 10 | Limo Server Status | Limo server availability | Count |
| 10 | Listen Status | Check port is listening | Count |
| 10 | Maria Server | Number of maria servers | Count |
| 10 | Maria Server Status | Maria server availability | Count |
| 10 | Other Errors | CBC Other Errors for CBC LOG Monitoring | Count |
| 10 | Ping Status | Check machine availability. | Count |
| 10 | Success | CBC Success Percentage for CBC LOG Monitoring | Percentage |
| 10 | Success Count | CBC Success Count for CBC LOG Monitoring | Count |
| 10 | Sync Receive | The number of syncs that receive connections for a given port | Count |
| 10 | Sync Sent | Number of syncs sent connections for a given port | Count |
| 10 | System Malfunction | CBC System Malfunction for CBC LOG Monitoring | Count |
| 10 | System Timeouts | CBC System Timeouts Percentage for CBC LOG Monitoring | Percentage |
| 10 | System Timeouts Count | CBC System Timeouts Count for CBC LOG Monitoring | Count |
| 10 | Time Wait | Number of time wait for connections to a given port | Count |
| 10 | Total Count | CBC Total Count for CBC LOG Monitoring | Count |
| 10 | Transaction Not Permitted | Transaction Not Permitted for CBC LOG Monitoring | Count |
| 10 | Transaction Timed Out | CBC Transaction Timed Out for CBC LOG Monitoring | Count |
| 10 | UNISER Sigalarm | Number of instances of UNISER service | Count |
| 10 | URL Status | Check URL availability. | Count |

## Related documentation {#related-documentation}

-   [Control Center configuration](supporting-finacle-component.md)
