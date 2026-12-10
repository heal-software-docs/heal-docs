---
title: "vADC KPI reference"
description: "KPI names, identifiers, units and descriptions for vADC in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.884Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a6fbf013-06ec-48a3-8796-0a84451b8e1a"
---

Component key: `vADC`. Inventory type: Other.

## CPU {#cpu}

Category identifier: `WAF_vADC_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP CPU Utilization (1 Second) | `WAF_vADC_mpCpuStatsUtil1Second` | Percentage | CPU utilization percentage averaged over the last 1-second interval on the Management Processor (MP). |
| MP CPU Utilization (4 Seconds) | `WAF_vADC_mpCpuStatsUtil4Seconds` | Percentage | CPU utilization percentage averaged over the last 4-second interval on the Management Processor (MP). |
| MP CPU Utilization (64 Seconds) | `WAF_vADC_mpCpuStatsUtil64Seconds` | Percentage | Average CPU utilization of the Management Processor (MP) over the last 64 seconds for long-term trend monitoring. |
| SP Stats Cpu Util 4 Seconds | `WAF_vADC_spStatsCpuUtil4Seconds` | Percentage | CPU utilization averaged over the last 4 seconds |

## HTTP {#http}

Category identifier: `WAF_vADC_Http`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Server Stats Table | `WAF_vADC_httpEnhPerServStatsTable` | Count | A table for HTTP statistics per virtual service. E.g. client requests, http 1.0/1.1/2 ratio, H2 statistics |
| Connection Management Table | `WAF_vADC_connmngEnhPerServStatsTable` | Count | A table for connection management statistics per virtual service.E.g.number of client requests, number of server connections |
| FastView Table | `WAF_vADC_fastviewEnhPerServStatsTable` | Count | A table for FastView statistics per virtual service. |
| Cach Table | `WAF_vADC_cachPerServStatTable` | Count | A table for caching statistics per virtual service. E.g. number of objects served from cache |
| Compression Table | `WAF_vADC_compStatPerServTable` | Count | A table for compression statistics per virtual service. E.g. throughput compression ratio |
| Security Policy Table | `WAF_vADC_secPolPerServStatsTable` | Count | A table for security policy statistics per virtual service. E.g. Bandwidth current and peak value, PPS, CPS and Latency |
| Real Server Status | `WAF_vADC_slbEnhStatVirtServiceRealStatus` | Count | The runtime Real Server Status per Virtual service.(0)Up, (1)Down, (2)Admin-Down, (3)Warning,(4)Shutdown, (5)Error |
| HTTP2 Connection Count | `WAF_vADC_httpStatSummHTTP20ConnectionCount` | Count | HTTP 2.0 connection count. |
| HTTP1.1 Connection Count | `WAF_vADC_httpStatSummHTTP11ConnectionCount` | Count | HTTP 1.1 connection count. |
| HTTP2 Connection Peak | `WAF_vADC_httpStatSummHTTP20ConnectionPeak` | Count | HTTP 2.0 connection count peak. |
| HTTP1.1 Connection Peak | `WAF_vADC_httpStatSummHTTP11ConnectionPeak` | Count | HTTP 1.1 connection count peak. |
| HTTP2 Request Count | `WAF_vADC_httpStatSummHTTP20RequestCount` | Count | HTTP 2.0 request count. |
| HTTP1.1 Request Count | `WAF_vADC_httpStatSummHTTP11RequestCount` | Count | HTTP 1.1 request count. |
| HTTP Trans Per Second | `WAF_vADC_httpTransSummTransRate` | Count | HTTP transactions per second. |

## Memory {#memory}

Category identifier: `WAF_vADC_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| MP Total Memory | `WAF_vADC_MpMemStatsTotal` | Bytes | Total memory capacity available in the Management Processor (MP). |
| MP Free Memory | `WAF_vADC_MpMemStatsFree` | Bytes | Free memory currently available in the Management Processor (MP). |
| SP Mem Use Stats Mem Use From 1st Margin | `WAF_vADC_spMemUseStatsMemUseFrom1stMargin` | Percentage | Indicates memory usage relative to the first configured memory utilization threshold (margin) |

## Real Server {#real-server}

Category identifier: `WAF_vADC_Real_Server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `WAF_vADC_slbStatEnhRServerCurrSessions` | Count | Real-Server current sessions. |
| Total Sessions | `WAF_vADC_slbStatEnhRServerTotalSessions` | Count | Real-Server total sessions |
| Server Down | `WAF_vADC_slbStatEnhRServerFailures` | Count | The total number of times that the real server is claimed down. |
| Highest Sessions | `WAF_vADC_slbStatEnhRServerHighestSessions` | Count | The highest sessions that has been handled by the real server. |
| Max Connections | `WAF_vADC_slbCurCfgRealServerMaxConns` | Count | The Maximum allowed number of concurrent connections per real server in the configuration |

## Session {#session}

Category identifier: `WAF_vADC_Session`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `WAF_vADC_slbStatSpMainCurBindings` | Count | Current number of session on the SP |
| Average Sessions | `WAF_vADC_slbStatSpMainCurBindings64Seconds` | Count | Average current number of sessions on the SP |
| Current Ax Sessions | `WAF_vADC_slbStatSpMaintCurAxBindings` | Count | The current number of Ax sessions on the SP |
| Average Ax Sessions | `WAF_vADC_slbStatSpMaintCurAxBindings64Seconds` | Count | The 64 second average current number of Ax sessions on the SP |
| Peak Ax Sessions | `WAF_vADC_slbStatSpMaintPeakAxBindings` | Count | The peak number of Ax sessions on the SP |
| Current Sessions | `WAF_vADC_slbStatSpMaintCurBindings` | Count | The Current Number of session in the session table |
| Average Sessions | `WAF_vADC_slbStatMaintCurBindings64` | Count | The Current Number of session in the session table in the last 64 seconds |
| Maximum Entries | `WAF_vADC_slbStatMaintMaximumSessions` | Count | The maximum number entries in the session table. |
| IPv6 Current Sessions | `WAF_vADC_slbStatMaintIp6CurrSessions` | Count | The number of sessions for ipv6. |
| Current Entries | `WAF_vADC_switchCapSLBSessionsCurrEnt` | Count | Current number of entries for SLB sessions in device. |

## SSL {#ssl}

Category identifier: `WAF_vADC_SSL`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `WAF_vADC_sslSlbStatCurSessions` | Count | The current number of different TCP sessions using SSL service. |
| Total Sessions | `WAF_vADC_sslSlbStatTotalSessions` | Count | The total number of different TCP sessions using SSL service. |
| Highest Sessions | `WAF_vADC_sslSlbStatHighestSessions` | Count | The high water mark of current sessions of different TCP sessions using SSL service. |
| New Hand Shakes | `WAF_vADC_sslOffNewHandShake` | Count | Number of new SSL handshakes between clients and AAS per second. |
| Reused Hand Shakes | `WAF_vADC_sslOffReusedHandShake` | Count | Number of existing SSL handshakes reused by clients to communicate with AAS per second. |
| Server Stats Table | `WAF_vADC_sslOffPerEnhServStatsTable` | Count | SSL Stats for VIRT |
| Expired Cert Per Second | `WAF_vADC_sslOffPerExpiredCertificates` | Count | SSL expired certificates session per second. |
| Untrusted Cert Per Second | `WAF_vADC_sslOffPerUntrustedCertificates` | Count | SSL untrusted certificates session per second. |

## Status {#status}

Category identifier: `WAF_vADC_Status`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Backend Service Status | `WAF_vADC_slbEnhVirtSpecificServicesInfoStatus` | Count | Operational status of a specific backend service under a virtual service, such as up, down, or disabled. |

## TCP MIB {#tcp-mib}

Category identifier: `WAF_vADC_TCP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tcp Mib Tcpactiveopens | `WAF_vADC_MIB_tcpActiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-SENT state from the CLOSED state. |
| Tcp Mib Tcpattemptfails | `WAF_vADC_MIB_tcpAttemptFails` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the SYN-SENT state or the SYN-RCVD state plus the number of times that TCP connections have made a direct transition to the LISTEN state from the SYN-RCVD state |
| Tcp Mib Tcpcurrestab | `WAF_vADC_MIB_tcpCurrEstab` | Number | The number of TCP connections for which the current state is either ESTABLISHED or CLOSE-WAIT |
| Tcp Mib Tcpestabresets | `WAF_vADC_MIB_tcpEstabResets` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the ESTABLISHED state or the CLOSE-WAIT state. |
| Tcp Mib Tcphcinsegs | `WAF_vADC_MIB_tcpHCInSegs` | Number | The total number of segments received including those received in error. This count includes segments received |
| Tcp Mib Tcphcoutsegs | `WAF_vADC_MIB_tcpHCOutSegs` | Number | including those on current connections but excluding those containing only retransmitted octets. The total number of segments sent |
| Tcp Mib Tcpinerrs | `WAF_vADC_MIB_tcpInErrs` | Number | The total number of segments received in error (e.g. bad TCP checksums) |
| Tcp Mib Tcpinsegs | `WAF_vADC_MIB_tcpInSegs` | Number | The total number of segments received including those received in error. |
| Tcp Mib Tcpoutrsts | `WAF_vADC_MIB_tcpOutRsts` | Number | he number of TCP segments sent containing the RST flag. Discontinuities in the value of this counter are indicated via discontinuities in the value of sysUpTime |
| Tcp Mib Tcpoutsegs | `WAF_vADC_MIB_tcpOutSegs` | Number | The total number of segments sent including those on current connections but excluding those containing only retransmitted octets. |
| Tcp Mib Tcppassiveopens | `WAF_vADC_MIB_tcpPassiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-RCVD state from the LISTEN state |
| Tcp Mib Tcpretranssegs | `WAF_vADC_MIB_tcpRetransSegs` | Number | The total number of segments retransmitted that is the number of TCP segments transmitted containing one or more previously transmitted octets |
| Tcp Mib Tcprtomax | `WAF_vADC_MIB_tcpRtoMax` | Number | The maximum value permitted by a TCP implementation for the retransmission timeout. measured in milliseconds |
| Tcp Mib Tcprtomin | `WAF_vADC_MIB_tcpRtoMin` | Milliseconds | The minimum value permitted by a TCP implementation for the retransmission timeout .measured in milliseconds |

## Virtual Server {#virtual-server}

Category identifier: `WAF_vADC_Virtual_Server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `WAF_vADC_slbStatEnhVServerCurrSessions` | Count | The number of sessions that are currently handled by the virtual server. |
| Total Sessions | `WAF_vADC_slbStatEnhVServerTotalSessions` | Count | The total number of sessions that are handled by the virtual server. |
| Highest Sessions | `WAF_vADC_slbStatEnhVServerHighestSessions` | Count | The highest sessions that have been handled by the virtual server. |
| Sessions Per Second | `WAF_vADC_slbStatEnhVServerSessionsPerSec` | Count | Number of Sessions handled by the virtual server per second. |
| Server Bytes Per Sec | `WAF_vADC_slbStatEnhVServerOctetsPerSec` | Count | Number of Octets received and transmitted by the virtual server per second. |
