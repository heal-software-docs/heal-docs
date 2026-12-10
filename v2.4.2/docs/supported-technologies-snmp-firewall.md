---
title: "SNMP Firewall"
description: "Firewall monitoring via SNMP v1/v2/v3 queries from the Component Agent."
reading_time: 8
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.091Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "64ad7832-62ab-4f43-9d5d-ff0e91fd89ba"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Network Devices | SNMP\_FIREWALL | SNMPV.1/SNMPV.2/V3 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

SNMP Firewalls are monitored using SNMP queries executed by HEAL’s Component Agent. These queries collect performance metrics and operational statistics, such as traffic statistics, rule hits, and error rates.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| SNMP\_FIREWALL | Ip Mib Icmpinmsgs | FIREWALL\_IP\_MIB\_icmpInMsgs | Number of ICMP messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinerrors | FIREWALL\_IP\_MIB\_icmpInErrors | Number of ICMP messages received with errors | Number |
| SNMP\_FIREWALL | Ip Mib Icmpindestunreachs | FIREWALL\_IP\_MIB\_icmpInDestUnreachs | Number of ICMP destination unreachable messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpintimeexcds | FIREWALL\_IP\_MIB\_icmpInTimeExcds | Number of ICMP time exceeded messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinparmprobs | FIREWALL\_IP\_MIB\_icmpInParmProbs | Number of messages received that describe ICMP parameter problems | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinsrcquenchs | FIREWALL\_IP\_MIB\_icmpInSrcQuenchs | Number of ICMP source quench messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinredirects | FIREWALL\_IP\_MIB\_icmpInRedirects | Number of ICMP redirect messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinechos | FIREWALL\_IP\_MIB\_icmpInEchos | Number of messages received that describe ICMP echo requests | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinechoreps | FIREWALL\_IP\_MIB\_icmpInEchoReps | Number of messages received that describe ICMP echo replies | Number |
| SNMP\_FIREWALL | Ip Mib Icmpintimestamps | FIREWALL\_IP\_MIB\_icmpInTimestamps | Number of messages received that describe ICMP timestamp requests | Number |
| SNMP\_FIREWALL | Ip Mib Icmpintimestampreps | FIREWALL\_IP\_MIB\_icmpInTimestampReps | Number of messages that relate to ICMP timestamp replies | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinaddrmasks | FIREWALL\_IP\_MIB\_icmpInAddrMasks | Number of ICMP address mask request messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpinaddrmaskreps | FIREWALL\_IP\_MIB\_icmpInAddrMaskReps | Number of ICMP address mask reply messages received | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutmsgs | FIREWALL\_IP\_MIB\_icmpOutMsgs | Number of ICMP messages that were attempted to be sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpouterrors | FIREWALL\_IP\_MIB\_icmpOutErrors | Number of ICMP messages that were not sent due to problems | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutdestunreachs | FIREWALL\_IP\_MIB\_icmpOutDestUnreachs | Number of ICMP destination unreachable messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpouttimeexcds | FIREWALL\_IP\_MIB\_icmpOutTimeExcds | Number of ICMP time exceeded messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutparmprobs | FIREWALL\_IP\_MIB\_icmpOutParmProbs | Number of messages sent that relate to ICMP parameter problems | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutsrcquenchs | FIREWALL\_IP\_MIB\_icmpOutSrcQuenchs | Number of ICMP source quench messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutredirects | FIREWALL\_IP\_MIB\_icmpOutRedirects | Number of ICMP redirect messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutechos | FIREWALL\_IP\_MIB\_icmpOutEchos | Number of messages sent that relate to ICMP echo requests | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutechoreps | FIREWALL\_IP\_MIB\_icmpOutEchoReps | Number of number of messages sent that relate to ICMP echo replies | Number |
| SNMP\_FIREWALL | Ip Mib Icmpouttimestamps | FIREWALL\_IP\_MIB\_icmpOutTimestamps | Number of request messages sent for ICMP timestamps | Number |
| SNMP\_FIREWALL | Ip Mib Icmpouttimestampreps | FIREWALL\_IP\_MIB\_icmpOutTimestampReps | Number of ICMP timestamp reply messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutaddrmasks | FIREWALL\_IP\_MIB\_icmpOutAddrMasks | Number of ICMP address mask request messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpoutaddrmaskreps | FIREWALL\_IP\_MIB\_icmpOutAddrMaskReps | Number of ICMP address mask reply messages sent | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsinmsgs Ipv4 | FIREWALL\_IP\_MIB\_icmpStatsInMsgs\_ipv4 | Number of ICMP status incoming messages ipv4 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsinmsgs Ipv6 | FIREWALL\_IP\_MIB\_icmpStatsInMsgs\_ipv6 | Number of ICMP status incoming messages ipv6 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsinerrors Ipv4 | FIREWALL\_IP\_MIB\_icmpStatsInErrors\_ipv4 | Number of ICMP status incoming errors ipv4 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsinerrors Ipv6 | FIREWALL\_IP\_MIB\_icmpStatsInErrors\_ipv6 | Number of ICMP status incoming errors ipv6 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsoutmsgs Ipv4 | FIREWALL\_IP\_MIB\_icmpStatsOutMsgs\_ipv4 | Number of ICMP status outgoing messages ipv4 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsoutmsgs Ipv6 | FIREWALL\_IP\_MIB\_icmpStatsOutMsgs\_ipv6 | Number of ICMP status outgoing messages ipv6 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsouterrors Ipv4 | FIREWALL\_IP\_MIB\_icmpStatsOutErrors\_ipv4 | Number of ICMP status outgoing errors ipv4 | Number |
| SNMP\_FIREWALL | Ip Mib Icmpstatsouterrors Ipv6 | FIREWALL\_IP\_MIB\_icmpStatsOutErrors\_ipv6 | Number of ICMP status outgoing errors ipv6 | Milliseconds |
| SNMP\_FIREWALL | Tcp Mib Tcprtomin | FIREWALL\_TCP\_MIB\_tcpRtoMin | The minimum value permitted by a TCP implementation for the retransmission timeout .measured in milliseconds | Milliseconds |
| SNMP\_FIREWALL | Tcp Mib Tcprtomax | FIREWALL\_TCP\_MIB\_tcpRtoMax | The maximum value permitted by a TCP implementation for the retransmission timeout. measured in milliseconds | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpactiveopens | FIREWALL\_TCP\_MIB\_tcpActiveOpens | The number of times TCP connections have made a direct transition to the SYN-SENT state from the CLOSED state. | Number |
| SNMP\_FIREWALL | Tcp Mib Tcppassiveopens | FIREWALL\_TCP\_MIB\_tcpPassiveOpens | The number of times TCP connections have made a direct transition to the SYN-RCVD state from the LISTEN state | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpattemptfails | FIREWALL\_TCP\_MIB\_tcpAttemptFails | The number of times that TCP connections have made a direct transition to the CLOSED state from either the SYN-SENT state or the SYN-RCVD state plus the number of times that TCP connections have made a direct transition to the LISTEN state from the SYN-RCVD state | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpestabresets | FIREWALL\_TCP\_MIB\_tcpEstabResets | The number of times that TCP connections have made a direct transition to the CLOSED state from either the ESTABLISHED state or the CLOSE-WAIT state. | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpcurrestab | FIREWALL\_TCP\_MIB\_tcpCurrEstab | The number of TCP connections for which the current state is either ESTABLISHED or CLOSE-WAIT | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpinsegs | FIREWALL\_TCP\_MIB\_tcpInSegs | The total number of segments received including those received in error. | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpoutsegs | FIREWALL\_TCP\_MIB\_tcpOutSegs | The total number of segments sent including those on current connections but excluding those containing only retransmitted octets. | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpretranssegs | FIREWALL\_TCP\_MIB\_tcpRetransSegs | The total number of segments retransmitted that is the number of TCP segments transmitted containing one or more previously transmitted octets | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpinerrs | FIREWALL\_TCP\_MIB\_tcpInErrs | The total number of segments received in error (e.g. bad TCP checksums) | Number |
| SNMP\_FIREWALL | Tcp Mib Tcpoutrsts | FIREWALL\_TCP\_MIB\_tcpOutRsts | he number of TCP segments sent containing the RST flag. Discontinuities in the value of this counter are indicated via discontinuities in the value of sysUpTime | Number |
| SNMP\_FIREWALL | Tcp Mib Tcphcinsegs | FIREWALL\_TCP\_MIB\_tcpHCInSegs | The total number of segments received including those received in error. This count includes segments received | Number |
| SNMP\_FIREWALL | Tcp Mib Tcphcoutsegs | FIREWALL\_TCP\_MIB\_tcpHCOutSegs | including those on current connections but excluding those containing only retransmitted octets. The total number of segments sent | Number |
| SNMP\_FIREWALL | Udp Mib Udpindatagrams | FIREWALL\_UDP\_MIB\_udpInDatagrams | The total number of UDP datagrams delivered to UDP user | Number |
| SNMP\_FIREWALL | Udp Mib Udpnoports | FIREWALL\_UDP\_MIB\_udpNoPorts | The total number of received UDP datagrams for which there was no application at the destination port. | Number |
| SNMP\_FIREWALL | Udp Mib Udpinerrors | FIREWALL\_UDP\_MIB\_udpInErrors | The number of received UDP datagrams that could not be delivered for reasons other than the lack of an application at the destination port | Number |
| SNMP\_FIREWALL | Udp Mib Udpoutdatagrams | FIREWALL\_UDP\_MIB\_udpOutDatagrams | The total number of UDP datagrams sent from this entity | Number |
| SNMP\_FIREWALL | Udp Mib Udphcindatagrams | FIREWALL\_UDP\_MIB\_udpHCInDatagrams | The total number of UDP datagrams delivered to UDP users for devices that can receive more than 1 million UDP datagrams per second. | Number |
| SNMP\_FIREWALL | Udp Mib Udphcoutdatagrams | FIREWALL\_UDP\_MIB\_udpHCOutDatagrams | The total number of UDP datagrams sent from this entity for devices that can transmit more than 1 million UDP datagrams per second | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinpkts | FIREWALL\_SNMPv2\_MIB\_snmpInPkts | The total number of messages delivered to the SNMP entity from the transport service | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutpkts | FIREWALL\_SNMPv2\_MIB\_snmpOutPkts | Number of SNMPv2 packets sent by the application. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinbadversions | FIREWALL\_SNMPv2\_MIB\_snmpInBadVersions | Number of SNMP messages which were delivered to the SNMP entity and were for an unsupported SNMP version | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinbadcommunitynames | FIREWALL\_SNMPv2\_MIB\_snmpInBadCommunityNames | Number of community-based SNMP messages delivered to the SNMP entity which used an SNMP community name not known to said entity | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinbadcommunityuses | FIREWALL\_SNMPv2\_MIB\_snmpInBadCommunityUses | Number of community-based SNMP messages delivered to the SNMP entity which represented an SNMP operation that was not allowed for the SNMP community named in the message. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinasnparseerrs | FIREWALL\_SNMPv2\_MIB\_snmpInASNParseErrs | The total number of ASN.1 or BER errors encountered bythe SNMP entity when decoding received SNMP messages. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpintoobigs | FIREWALL\_SNMPv2\_MIB\_snmpInTooBigs | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was tooBig | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinnosuchnames | FIREWALL\_SNMPv2\_MIB\_snmpInNoSuchNames | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was noSuchName | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinbadvalues | FIREWALL\_SNMPv2\_MIB\_snmpInBadValues | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was badValue | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinreadonlys | FIREWALL\_SNMPv2\_MIB\_snmpInReadOnlys | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was readOnly | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpingenerrs | FIREWALL\_SNMPv2\_MIB\_snmpInGenErrs | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was genErr | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpintotalreqvars | FIREWALL\_SNMPv2\_MIB\_snmpInTotalReqVars | The total number of MIB objects which have been retrieved successfully by the SNMP protocol entity as the result of receiving valid SNMP Get-Request and Get-Next PDUs | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpintotalsetvars | FIREWALL\_SNMPv2\_MIB\_snmpInTotalSetVars | The total number of MIB objects which have been altered successfully by the SNMP protocol entity as the result of receiving valid SNMP Set-Request PDUs | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpingetrequests | FIREWALL\_SNMPv2\_MIB\_snmpInGetRequests | The total number of SNMP Get-Request PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpingetnexts | FIREWALL\_SNMPv2\_MIB\_snmpInGetNexts | The total number of SNMP Get-Nexts PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpinsetrequests | FIREWALL\_SNMPv2\_MIB\_snmpInSetRequests | The total number of SNMP Set-Request PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpingetresponses | FIREWALL\_SNMPv2\_MIB\_snmpInGetResponses | The total number of SNMP Get-Response PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpintraps | FIREWALL\_SNMPv2\_MIB\_snmpInTraps | The total number of SNMP Trap PDUs which have been accepted and processed by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpouttoobigs | FIREWALL\_SNMPv2\_MIB\_snmpOutTooBigs | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was tooBig | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutnosuchnames | FIREWALL\_SNMPv2\_MIB\_snmpOutNoSuchNames | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was noSuchName | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutbadvalues | FIREWALL\_SNMPv2\_MIB\_snmpOutBadValues | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was bad Value | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutgenerrs | FIREWALL\_SNMPv2\_MIB\_snmpOutGenErrs | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was genErr | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutgetrequests | FIREWALL\_SNMPv2\_MIB\_snmpOutGetRequests | The total number of SNMP Get-Request PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutgetnexts | FIREWALL\_SNMPv2\_MIB\_snmpOutGetNexts | The total number of SNMP Get-Next PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutsetrequests | FIREWALL\_SNMPv2\_MIB\_snmpOutSetRequests | The total number of SNMP Set-Request PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpoutgetresponses | FIREWALL\_SNMPv2\_MIB\_snmpOutGetResponses | The total number of SNMP Get-Response PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpouttraps | FIREWALL\_SNMPv2\_MIB\_snmpOutTraps | The total number of SNMP Trap PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpsilentdrops | FIREWALL\_SNMPv2\_MIB\_snmpSilentDrops | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the size of a reply containing an alternate Response Class PDU with an empty variable-bindings field was greater than either a local constraint or the maximum message size associated with the originator of the request. | Number |
| SNMP\_FIREWALL | Snmpv2 Mib Snmpproxydrops | FIREWALL\_SNMPv2\_MIB\_snmpProxyDrops | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the transmission of the (possibly translated) message to a proxy target failed in a manner such that no Response Class PDU (such as a Response-PDU) could be returned | Number |
| SNMP\_FIREWALL | If Mib ifInOctets | FIREWALL\_IF\_MIB\_ifInOctets | Number of octets (bytes) received on the interface. | Number |
| SNMP\_FIREWALL | If Mib ifInUcastPkts | FIREWALL\_IF\_MIB\_ifInUcastPkts | Number of unicast packets received on the interface. | Number |
| SNMP\_FIREWALL | If Mib ifInDiscards | FIREWALL\_IF\_MIB\_ifInDiscards | Number of inbound packets that were discarded by the interface due to errors. | Number |
| SNMP\_FIREWALL | If Mib ifInErrors | FIREWALL\_IF\_MIB\_ifInErrors | Number of inbound packets that contained errors and were dropped. | Number |
| SNMP\_FIREWALL | If Mib ifOutDiscards | FIREWALL\_IF\_MIB\_ifOutDiscards | Number of outbound packets that were discarded by the interface due to errors. | Number |
| SNMP\_FIREWALL | If Mib ifOutErrors | FIREWALL\_IF\_MIB\_ifOutErrors | Number of outbound packets that contained errors and were dropped. | Number |
| SNMP\_FIREWALL | HTTP Requests | FIREWALL\_HTTP\_Requests | HTTP Requests | Count |
| SNMP\_FIREWALL | Client side Throughput In | FIREWALL\_Client-side-Throughput-In | Client side Throughput In | Bytes |
| SNMP\_FIREWALL | Client side Throughput Out | FIREWALL\_Client-side-Throughput-Out | Client side Throughput Out | Bytes |
| SNMP\_FIREWALL | Server side Throughput In | FIREWALL\_Server-side-Throughput-In | Server side Throughput In | Bytes |
| SNMP\_FIREWALL | Server side Throughput Out | FIREWALL\_Server-side-Throughput-Out | Server side Throughput Out | Bytes |
| SNMP\_FIREWALL | Active Connections Client | FIREWALL\_Active-Connections-Client | Active Connections Client  | Count |
| SNMP\_FIREWALL | Active Connections Server | FIREWALL\_Active-Connections-Server | Active Connections Server | Count |
| SNMP\_FIREWALL | Active Connections SSL Client | FIREWALL\_Active-Connections-ssl-Client | Active Connections SSL Client | Count |
| SNMP\_FIREWALL | Active Connections SSL Server | FIREWALL\_Active-Connections-ssl-Server | Active Connections SSL Server | Count |
| SNMP\_FIREWALL | New Connections Client  | FIREWALL\_New-Connections-Client | New Connections Client | Count |
| SNMP\_FIREWALL | New Connections Server | FIREWALL\_New-Connections-Server | New Connections Server | Count |
| SNMP\_FIREWALL | Total New Connections Client | FIREWALL\_Total-New-Connections-Client | Total New Connections Client | Count |
| SNMP\_FIREWALL | Total New Connections Server | FIREWALL\_Total-New-Connections-Server | Total New Connections Server | Count |
| SNMP\_FIREWALL | Client SSL Stat Tot Native Conns | FIREWALL\_sysClientsslStatToNativeConns | Client SSL Stat Tot Native Connections | Count |
| SNMP\_FIREWALL | Client SSL Stat Tot Compat Conns | FIREWALL\_sysClientsslStatTotCompatConns | Client SSL Stat Tot Compat Connections | Count |
| SNMP\_FIREWALL | Server SSL Stat Tot Native Conns | FIREWALL\_sysServersslStatTotNativeConns | Server SSL Stat Tot Native Connections | Count |
| SNMP\_FIREWALL | Server SSL Stat Tot Compat Conns | FIREWALL\_sysServersslStatTotCompatConns | Server SSL Stat Tot Compat Connections | Count |
| SNMP\_FIREWALL | Sys Global Host Cpu User 1m | FIREWALL\_sysGlobalHostCpuUser1m | System Global Host Cpu User 1m | Count |
| SNMP\_FIREWALL | Sys Global Host Cpu System 1m | FIREWALL\_sysGlobalHostCpuSystem1m | System Global Host Cpu System 1m | Count |
| SNMP\_FIREWALL | Sys Global Host Cpu Io wait 1m | FIREWALL\_sysGlobalHostCpuIowait1m | System Global Host Cpu Io wait 1m | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-snmp-devices.md)
-   [Supported technology](supported-technologies-snmp-firewall.md)
-   [Cisco Firepower Firewall](supported-technologies-cisco-firepower-firewall.md)
-   [Motadata Firewall](supported-technologies-motadata-firewall.md)
