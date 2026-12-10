---
title: "F5 Load Balancer"
description: "Monitor F5 Load Balancers through their API for performance metrics."
reading_time: 5
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.744Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "55a627ff-11ae-42ee-a6ed-ac8d48c0dda7"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Load Balancer | F5 Load Balancer | All |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

F5 Load Balancers are monitored using their API to gather performance metrics and operational statistics. HEAL’s Component Agent periodically queries the F5 API to collect data on traffic distribution, response times, and error rates, which is then sent to the HEAL platform for analysis and monitoring.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| F5 Load Balancer | CurSessions | node\_curSessions | The current number of active user sessions. | Count |
| F5 Load Balancer | Server Side Bits In | node\_serverside.bitsIn | The number of bits received by the server from the client. | Bytes |
| F5 Load Balancer | Server Side Bits Out | node\_serverside.bitsOut | The number of bits sent by the server to the client. | Bytes |
| F5 Load Balancer | Server Side Cur Conns | node\_serverside.curConns | The current number of connections to the server. | Count |
| F5 Load Balancer | Server Side Max Conns | node\_serverside.maxConns | The maximum number of connections to the server. | Count |
| F5 Load Balancer | Server Side Pkts In | node\_serverside.pktsIn | The number of packets received by the server from the client. | Count |
| F5 Load Balancer | Server Side Pkts Out | node\_serverside.pktsOut | The number of packets sent by the server to the client. | Count |
| F5 Load Balancer | Server Side Total Conns | node\_serverside.totConns | The total number of connections to the server. | Count |
| F5 Load Balancer | Total Requests | node\_totRequests | the total number of requests processed by the system. | Count |
| F5 Load Balancer | Active Member Cnt | pool\_activeMemberCnt | The maximum number of connections to the server. | Count |
| F5 Load Balancer | Available Member Cnt | pool\_availableMemberCnt | The total number of connections to the server. | Count |
| F5 Load Balancer | Connq All Age Edm | pool\_connqAll.ageEdm | The amount of time the service has been running. | Count |
| F5 Load Balancer | Connq All Age Ema | pool\_connqAll.ageEma | the average age of all messages in the connection queue. | Count |
| F5 Load Balancer | Connq All Age Head | pool\_connqAll.ageHead | the age of the oldest message in the connection queue. | Count |
| F5 Load Balancer | Connq All Age Max | pool\_connqAll.ageMax | the maximum age of all messages in the connection queue. | Count |
| F5 Load Balancer | Connq All Depth | pool\_connqAll.depth | the total number of messages in the connection queue. | Count |
| F5 Load Balancer | Connq All Serviced | pool\_connqAll.serviced | the total number of messages that have been serviced from the connection queue. | Count |
| F5 Load Balancer | Connq Age Edm | pool\_connq.ageEdm | the age of the earliest message in the connection queue for a specific entity. | Count |
| F5 Load Balancer | Connq Age Ema | pool\_connq.ageEma | the average age of all messages in the connection queue for a specific entity. | Count |
| F5 Load Balancer | Connq Age Head | pool\_connq.ageHead | the age of the oldest message in the connection queue for a specific entity. | Count |
| F5 Load Balancer | Connq Age Max | pool\_connq.ageMax | the maximum age of all messages in the connection queue for a specific entity. | Count |
| F5 Load Balancer | Connq Depth | pool\_connq.depth | the number of messages in the connection queue for a specific entity. | Count |
| F5 Load Balancer | Connq serviced | pool\_connq.serviced | the number of messages that have been serviced from the connection queue for a specific entity. | Count |
| F5 Load Balancer | Cur Prio Grp | pool\_curPriogrp | The current priority group. | Count |
| F5 Load Balancer | Cur Sessions | pool\_curSessions | The current number of active sessions. | Count |
| F5 Load Balancer | Highest Prio Grp | pool\_highestPriogrp | The priority group with the highest priority. | Count |
| F5 Load Balancer | Lowest Prio Grp | pool\_lowestPriogrp | The lowest priority group of messages that have not been processed yet. | Count |
| F5 Load Balancer | Member Cnt | pool\_memberCnt | the number of members in a group. | Count |
| F5 Load Balancer | Min Active Members | pool\_minActiveMembers | the minimum number of active members in a group. | Count |
| F5 Load Balancer | Server Side Bits In | pool\_serverside.bitsIn | The number of bits received by the server from the client. | Bytes |
| F5 Load Balancer | Server Side Bits Out | pool\_serverside.bitsOut | The number of bits sent by the server to the client. | Bytes |
| F5 Load Balancer | Server Side curConns | pool\_serverside.curConns | The current number of connections to the server. | Count |
| F5 Load Balancer | Server Side MaxConns | pool\_serverside.maxConns | The maximum number of connections to the server. | Count |
| F5 Load Balancer | Server Side Pkts In | pool\_serverside.pktsIn | The number of packets received by the server from the client. | Count |
| F5 Load Balancer | Server Side Pkts Out | pool\_serverside.pktsOut | The number of packets sent by the server to the client. | Count |
| F5 Load Balancer | Server Side totConns | pool\_serverside.totConns | The total number of connections to the server. | Count |
| F5 Load Balancer | totRequests | pool\_totRequests | the total number of requests sent to the system. | Count |
| F5 Load Balancer | Client Side Bits In | clientside.bitsIn | number of bits received by the client. | Bytes |
| F5 Load Balancer | Client Side Bits Out | clientside.bitsOut | number of bits sent by the client. | Bytes |
| F5 Load Balancer | Client Side curConns | clientside.curConns | current number of connections on the client side. | Count |
| F5 Load Balancer | Client Side evictedConns | clientside.evictedConns | number of client connections evicted from the pool. | Count |
| F5 Load Balancer | Client Side MaxConns | clientside.maxConns | maximum number of connections allowed on the client side. | Count |
| F5 Load Balancer | Client Side Pkts In | clientside.pktsIn | number of packets received by the client. | Count |
| F5 Load Balancer | Client Side Pkts Out | clientside.pktsOut | number of packets sent by the client. | Count |
| F5 Load Balancer | Client Side slowKilled | clientside.slowKilled | number of slow connections killed by the client. | Count |
| F5 Load Balancer | Client Side totConns | clientside.totConns | total number of connections on the client side. | Count |
| F5 Load Balancer | Cs Max ConnDur | csMaxConnDur | The maximum connection duration of all client sessions. | Milliseconds |
| F5 Load Balancer | Cs Mean ConnDur | csMeanConnDur | The mean connection duration of all client sessions. | Milliseconds |
| F5 Load Balancer | Cs Min ConnDur | csMinConnDur | The minimum connection duration of all client sessions. | Milliseconds |
| F5 Load Balancer | Ephemeral Bits In | ephemeral.bitsIn | The amount of data received by the server over ephemeral connections. | Bytes |
| F5 Load Balancer | Ephemeral Bits Out | ephemeral.bitsOut | The amount of data sent by the server over ephemeral connections. | Bytes |
| F5 Load Balancer | Ephemeral curConns | ephemeral.curConns | The current number of established ephemeral connections. | Count |
| F5 Load Balancer | Ephemeral evictedConns | ephemeral.evictedConns | The number of ephemeral connections that have been forcibly closed due to idle timeout or other reasons. | Count |
| F5 Load Balancer | Ephemeral MaxConns | ephemeral.maxConns | The maximum number of concurrent ephemeral connections allowed. | Count |
| F5 Load Balancer | Ephemeral Pkts In | ephemeral.pktsIn | The number of network packets received over ephemeral connections. | Count |
| F5 Load Balancer | Ephemeral Pkts Out | ephemeral.pktsOut | The number of network packets sent over ephemeral connections. | Count |
| F5 Load Balancer | Ephemeral Slow Killed | ephemeral.slowKilled | The number of ephemeral connections that were killed due to exceeding the configured slow query threshold. | Count |
| F5 Load Balancer | Ephemeral Total Conns | ephemeral.totConns | The total number of ephemeral connections established since the server was started. | Count |
| F5 Load Balancer | Five Min Avg Usage Ratio | fiveMinAvgUsageRatio | Calculates the average resource usage over the last five minutes. | Percentage |
| F5 Load Balancer | Five Sec Avg Usage Ratio | fiveSecAvgUsageRatio | Calculates the average resource usage over the last five seconds. | Percentage |
| F5 Load Balancer | One Min Avg Usage Ratio | oneMinAvgUsageRatio | The average ratio of CPU time used in the last minute as a percentage of total CPU time. | Percentage |
| F5 Load Balancer | Syncookie Accepts | syncookie.accepts | Number of accepted SYN cookies. | Count |
| F5 Load Balancer | Syncookie Hw Accepts | syncookie.hwAccepts | Number of accepted SYN cookies handled by hardware. | Count |
| F5 Load Balancer | Syncookie Hw Syncookies | syncookie.hwSyncookies | Number of SYN cookies handled by hardware. | Count |
| F5 Load Balancer | Syncookie Hw SyncookieInstance | syncookie.hwsyncookieInstance | Number of SYN cookies handled by a single instance of hardware. | Count |
| F5 Load Balancer | Syncookie Rejects | syncookie.rejects | Number of rejected SYN cookies. | Count |
| F5 Load Balancer | Syncookie Sw Syn cookie Instance | syncookie.swsyncookieInstance | Number of SYN cookies handled by software. | Count |
| F5 Load Balancer | Syncookie Syn cache Curr | syncookie.syncacheCurr | Current number of SYN cookies in the synchronization cache. | Count |
| F5 Load Balancer | Syncookie SyncacheOver | syncookie.syncacheOver | Number of times the synchronization cache overflowed. | Count |
| F5 Load Balancer | Syncookie Syncookies | syncookie.syncookies | Number of SYN cookies generated. | Count |
| F5 Load Balancer | Total Requests | totRequests | the total number of requests processed by the system. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-lb-f5.md)
-   [Control Center configuration](supporting-f5-load-balancer.md)
-   [Supported technology](supported-technologies-f5-load-balancer.md)
