---
title: "SNMP LB KPI reference"
description: "KPI names, identifiers, units and descriptions for SNMP_LB in the HEAL component inventory."
reading_time: 8
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.061Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d251284e-0dbb-44c4-acf3-8d2bf5bdf84a"
---

Component key: `SNMP_LB`. Inventory type: LoadBalancer.

Related guide: [SNMP Load Balancer](supported-technologies-snmp-load-balancer.md).

This profile uses the `SNMP_LB` key. The linked technology article uses the separate `SNMP-LoadBalancer` key.

## IF MIB {#if-mib}

Category identifier: `LB_IF_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| If Mib ifInOctets | `LB_IF_MIB_ifInOctets` | Number | Number of octets (bytes) received on the interface. |
| If Mib ifInUcastPkts | `LB_IF_MIB_ifInUcastPkts` | Number | Number of unicast packets received on the interface. |
| If Mib ifInDiscards | `LB_IF_MIB_ifInDiscards` | Number | Number of inbound packets that were discarded by the interface due to errors. |
| If Mib ifInErrors | `LB_IF_MIB_ifInErrors` | Number | Number of inbound packets that contained errors and were dropped. |
| If Mib ifOutDiscards | `LB_IF_MIB_ifOutDiscards` | Number | Number of outbound packets that were discarded by the interface due to errors. |
| If Mib ifOutErrors | `LB_IF_MIB_ifOutErrors` | Number | Number of outbound packets that contained errors and were dropped. |

## IP MIB {#ip-mib}

Category identifier: `LB_IP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpinmsgs | `LB_IP_MIB_icmpInMsgs` | Number | Number of ICMP messages received |
| Ip Mib Icmpinerrors | `LB_IP_MIB_icmpInErrors` | Number | Number of ICMP messages received with errors |
| Ip Mib Icmpindestunreachs | `LB_IP_MIB_icmpInDestUnreachs` | Number | Number of ICMP destination unreachable messages received |
| Ip Mib Icmpintimeexcds | `LB_IP_MIB_icmpInTimeExcds` | Number | Number of ICMP time exceeded messages received |
| Ip Mib Icmpinparmprobs | `LB_IP_MIB_icmpInParmProbs` | Number | Number of messages received that describe ICMP parameter problems |
| Ip Mib Icmpinsrcquenchs | `LB_IP_MIB_icmpInSrcQuenchs` | Number | Number of ICMP source quench messages received |
| Ip Mib Icmpinredirects | `LB_IP_MIB_icmpInRedirects` | Number | Number of ICMP redirect messages received |
| Ip Mib Icmpinechos | `LB_IP_MIB_icmpInEchos` | Number | Number of messages received that describe ICMP echo requests |
| Ip Mib Icmpinechoreps | `LB_IP_MIB_icmpInEchoReps` | Number | Number of messages received that describe ICMP echo replies |
| Ip Mib Icmpintimestamps | `LB_IP_MIB_icmpInTimestamps` | Number | Number of messages received that describe ICMP timestamp requests |

## IP MIB I {#ip-mib-i}

Category identifier: `LB_IP_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpintimestampreps | `LB_IP_MIB_icmpInTimestampReps` | Number | Number of messages that relate to ICMP timestamp replies |
| Ip Mib Icmpinaddrmasks | `LB_IP_MIB_icmpInAddrMasks` | Number | Number of ICMP address mask request messages received |
| Ip Mib Icmpinaddrmaskreps | `LB_IP_MIB_icmpInAddrMaskReps` | Number | Number of ICMP address mask reply messages received |
| Ip Mib Icmpoutmsgs | `LB_IP_MIB_icmpOutMsgs` | Number | Number of ICMP messages that were attempted to be sent |
| Ip Mib Icmpouterrors | `LB_IP_MIB_icmpOutErrors` | Number | Number of ICMP messages that were not sent due to problems |
| Ip Mib Icmpoutdestunreachs | `LB_IP_MIB_icmpOutDestUnreachs` | Number | Number of ICMP destination unreachable messages sent |
| Ip Mib Icmpouttimeexcds | `LB_IP_MIB_icmpOutTimeExcds` | Number | Number of ICMP time exceeded messages sent |
| Ip Mib Icmpoutparmprobs | `LB_IP_MIB_icmpOutParmProbs` | Number | Number of messages sent that relate to ICMP parameter problems |

## IP MIB II {#ip-mib-ii}

Category identifier: `LB_IP_MIB_II`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpoutsrcquenchs | `LB_IP_MIB_icmpOutSrcQuenchs` | Number | Number of ICMP source quench messages sent |
| Ip Mib Icmpoutredirects | `LB_IP_MIB_icmpOutRedirects` | Number | Number of ICMP redirect messages sent |
| Ip Mib Icmpoutechos | `LB_IP_MIB_icmpOutEchos` | Number | Number of messages sent that relate to ICMP echo requests |
| Ip Mib Icmpoutechoreps | `LB_IP_MIB_icmpOutEchoReps` | Number | Number of number of messages sent that relate to ICMP echo replies |
| Ip Mib Icmpouttimestamps | `LB_IP_MIB_icmpOutTimestamps` | Number | Number of request messages sent for ICMP timestamps |
| Ip Mib Icmpouttimestampreps | `LB_IP_MIB_icmpOutTimestampReps` | Number | Number of ICMP timestamp reply messages sent |
| Ip Mib Icmpoutaddrmasks | `LB_IP_MIB_icmpOutAddrMasks` | Number | Number of ICMP address mask request messages sent |
| Ip Mib Icmpoutaddrmaskreps | `LB_IP_MIB_icmpOutAddrMaskReps` | Number | Number of ICMP address mask reply messages sent |

## IP MIB III {#ip-mib-iii}

Category identifier: `LB_IP_MIB_III`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpstatsinmsgs Ipv4 | `LB_IP_MIB_icmpStatsInMsgs_ipv4` | Number | Number of ICMP status incoming messages ipv4 |
| Ip Mib Icmpstatsinmsgs Ipv6 | `LB_IP_MIB_icmpStatsInMsgs_ipv6` | Number | Number of ICMP status incoming messages ipv6 |
| Ip Mib Icmpstatsinerrors Ipv4 | `LB_IP_MIB_icmpStatsInErrors_ipv4` | Number | Number of ICMP status incoming errors ipv4 |
| Ip Mib Icmpstatsinerrors Ipv6 | `LB_IP_MIB_icmpStatsInErrors_ipv6` | Number | Number of ICMP status incoming errors ipv6 |
| Ip Mib Icmpstatsoutmsgs Ipv4 | `LB_IP_MIB_icmpStatsOutMsgs_ipv4` | Number | Number of ICMP status outgoing messages ipv4 |
| Ip Mib Icmpstatsoutmsgs Ipv6 | `LB_IP_MIB_icmpStatsOutMsgs_ipv6` | Number | Number of ICMP status outgoing messages ipv6 |
| Ip Mib Icmpstatsouterrors Ipv4 | `LB_IP_MIB_icmpStatsOutErrors_ipv4` | Number | Number of ICMP status outgoing errors ipv4 |
| Ip Mib Icmpstatsouterrors Ipv6 | `LB_IP_MIB_icmpStatsOutErrors_ipv6` | Milliseconds | Number of ICMP status outgoing errors ipv6 |

## SNMPv2 MIB {#snmpv2-mib}

Category identifier: `LB_SNMPv2_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpinpkts | `LB_SNMPv2_MIB_snmpInPkts` | Number | The total number of messages delivered to the SNMP entity from the transport service |
| Snmpv2 Mib Snmpoutpkts | `LB_SNMPv2_MIB_snmpOutPkts` | Number | Number of SNMPv2 packets sent by the application. |
| Snmpv2 Mib Snmpinbadversions | `LB_SNMPv2_MIB_snmpInBadVersions` | Number | Number of SNMP messages which were delivered to the SNMP entity and were for an unsupported SNMP version |
| Snmpv2 Mib Snmpinbadcommunitynames | `LB_SNMPv2_MIB_snmpInBadCommunityNames` | Number | Number of community-based SNMP messages delivered to the SNMP entity which used an SNMP community name not known to said entity |
| Snmpv2 Mib Snmpinbadcommunityuses | `LB_SNMPv2_MIB_snmpInBadCommunityUses` | Number | Number of community-based SNMP messages delivered to the SNMP entity which represented an SNMP operation that was not allowed for the SNMP community named in the message. |
| Snmpv2 Mib Snmpinasnparseerrs | `LB_SNMPv2_MIB_snmpInASNParseErrs` | Number | The total number of ASN.1 or BER errors encountered bythe SNMP entity when decoding received SNMP messages. |
| Snmpv2 Mib Snmpintoobigs | `LB_SNMPv2_MIB_snmpInTooBigs` | Number | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was tooBig |
| Snmpv2 Mib Snmpinnosuchnames | `LB_SNMPv2_MIB_snmpInNoSuchNames` | Number | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was noSuchName |
| Snmpv2 Mib Snmpinbadvalues | `LB_SNMPv2_MIB_snmpInBadValues` | Number | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was badValue |
| Snmpv2 Mib Snmpinreadonlys | `LB_SNMPv2_MIB_snmpInReadOnlys` | Number | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was readOnly |

## SNMPv2 MIB I {#snmpv2-mib-i}

Category identifier: `LB_SNMPv2_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpingenerrs | `LB_SNMPv2_MIB_snmpInGenErrs` | Number | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was genErr |
| Snmpv2 Mib Snmpintotalreqvars | `LB_SNMPv2_MIB_snmpInTotalReqVars` | Number | The total number of MIB objects which have been retrieved successfully by the SNMP protocol entity as the result of receiving valid SNMP Get-Request and Get-Next PDUs |
| Snmpv2 Mib Snmpintotalsetvars | `LB_SNMPv2_MIB_snmpInTotalSetVars` | Number | The total number of MIB objects which have been altered successfully by the SNMP protocol entity as the result of receiving valid SNMP Set-Request PDUs |
| Snmpv2 Mib Snmpingetrequests | `LB_SNMPv2_MIB_snmpInGetRequests` | Number | The total number of SNMP Get-Request PDUs which have been accepted and processed by the SNMP protocol entity |
| Snmpv2 Mib Snmpingetnexts | `LB_SNMPv2_MIB_snmpInGetNexts` | Number | The total number of SNMP Get-Nexts PDUs which have been accepted and processed by the SNMP protocol entity |
| Snmpv2 Mib Snmpinsetrequests | `LB_SNMPv2_MIB_snmpInSetRequests` | Number | The total number of SNMP Set-Request PDUs which have been accepted and processed by the SNMP protocol entity |
| Snmpv2 Mib Snmpingetresponses | `LB_SNMPv2_MIB_snmpInGetResponses` | Number | The total number of SNMP Get-Response PDUs which have been accepted and processed by the SNMP protocol entity |
| Snmpv2 Mib Snmpintraps | `LB_SNMPv2_MIB_snmpInTraps` | Number | The total number of SNMP Trap PDUs which have been accepted and processed by the SNMP protocol entity. |
| Snmpv2 Mib Snmpouttoobigs | `LB_SNMPv2_MIB_snmpOutTooBigs` | Number | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was tooBig |
| Snmpv2 Mib Snmpoutnosuchnames | `LB_SNMPv2_MIB_snmpOutNoSuchNames` | Number | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was noSuchName |

## SNMPv2 MIB II {#snmpv2-mib-ii}

Category identifier: `LB_SNMPv2_MIB_II`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpoutbadvalues | `LB_SNMPv2_MIB_snmpOutBadValues` | Number | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was bad Value |
| Snmpv2 Mib Snmpoutgenerrs | `LB_SNMPv2_MIB_snmpOutGenErrs` | Number | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was genErr |
| Snmpv2 Mib Snmpoutgetrequests | `LB_SNMPv2_MIB_snmpOutGetRequests` | Number | The total number of SNMP Get-Request PDUs which have been generated by the SNMP protocol entity. |
| Snmpv2 Mib Snmpoutgetnexts | `LB_SNMPv2_MIB_snmpOutGetNexts` | Number | The total number of SNMP Get-Next PDUs which have been generated by the SNMP protocol entity. |
| Snmpv2 Mib Snmpoutsetrequests | `LB_SNMPv2_MIB_snmpOutSetRequests` | Number | The total number of SNMP Set-Request PDUs which have been generated by the SNMP protocol entity. |
| Snmpv2 Mib Snmpoutgetresponses | `LB_SNMPv2_MIB_snmpOutGetResponses` | Number | The total number of SNMP Get-Response PDUs which have been generated by the SNMP protocol entity. |
| Snmpv2 Mib Snmpouttraps | `LB_SNMPv2_MIB_snmpOutTraps` | Number | The total number of SNMP Trap PDUs which have been generated by the SNMP protocol entity. |
| Snmpv2 Mib Snmpsilentdrops | `LB_SNMPv2_MIB_snmpSilentDrops` | Number | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the size of a reply containing an alternate Response Class PDU with an empty variable-bindings field was greater than either a local constraint or the maximum message size associated with the originator of the request. |
| Snmpv2 Mib Snmpproxydrops | `LB_SNMPv2_MIB_snmpProxyDrops` | Number | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the transmission of the (possibly translated) message to a proxy target failed in a manner such that no Response Class PDU (such as a Response-PDU) could be returned |

## TCP MIB {#tcp-mib}

Category identifier: `LB_TCP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tcp Mib Tcprtomin | `LB_TCP_MIB_tcpRtoMin` | Milliseconds | The minimum value permitted by a TCP implementation for the retransmission timeout .measured in milliseconds |
| Tcp Mib Tcprtomax | `LB_TCP_MIB_tcpRtoMax` | Number | The maximum value permitted by a TCP implementation for the retransmission timeout. measured in milliseconds |
| Tcp Mib Tcpactiveopens | `LB_TCP_MIB_tcpActiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-SENT state from the CLOSED state. |
| Tcp Mib Tcppassiveopens | `LB_TCP_MIB_tcpPassiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-RCVD state from the LISTEN state |
| Tcp Mib Tcpattemptfails | `LB_TCP_MIB_tcpAttemptFails` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the SYN-SENT state or the SYN-RCVD state plus the number of times that TCP connections have made a direct transition to the LISTEN state from the SYN-RCVD state |
| Tcp Mib Tcpestabresets | `LB_TCP_MIB_tcpEstabResets` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the ESTABLISHED state or the CLOSE-WAIT state. |
| Tcp Mib Tcpcurrestab | `LB_TCP_MIB_tcpCurrEstab` | Number | The number of TCP connections for which the current state is either ESTABLISHED or CLOSE-WAIT |

## TCP MIB I {#tcp-mib-i}

Category identifier: `LB_TCP_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tcp Mib Tcpinsegs | `LB_TCP_MIB_tcpInSegs` | Number | The total number of segments received including those received in error. |
| Tcp Mib Tcpoutsegs | `LB_TCP_MIB_tcpOutSegs` | Number | The total number of segments sent including those on current connections but excluding those containing only retransmitted octets. |
| Tcp Mib Tcpretranssegs | `LB_TCP_MIB_tcpRetransSegs` | Number | The total number of segments retransmitted that is the number of TCP segments transmitted containing one or more previously transmitted octets |
| Tcp Mib Tcpinerrs | `LB_TCP_MIB_tcpInErrs` | Number | The total number of segments received in error (e.g. bad TCP checksums) |
| Tcp Mib Tcpoutrsts | `LB_TCP_MIB_tcpOutRsts` | Number | he number of TCP segments sent containing the RST flag. Discontinuities in the value of this counter are indicated via discontinuities in the value of sysUpTime |
| Tcp Mib Tcphcinsegs | `LB_TCP_MIB_tcpHCInSegs` | Number | The total number of segments received including those received in error. This count includes segments received |
| Tcp Mib Tcphcoutsegs | `LB_TCP_MIB_tcpHCOutSegs` | Number | including those on current connections but excluding those containing only retransmitted octets. The total number of segments sent |

## UDP MIB {#udp-mib}

Category identifier: `LB_UDP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Udp Mib Udpindatagrams | `LB_UDP_MIB_udpInDatagrams` | Number | The total number of UDP datagrams delivered to UDP user |
| Udp Mib Udpnoports | `LB_UDP_MIB_udpNoPorts` | Number | The total number of received UDP datagrams for which there was no application at the destination port. |
| Udp Mib Udpinerrors | `LB_UDP_MIB_udpInErrors` | Number | The number of received UDP datagrams that could not be delivered for reasons other than the lack of an application at the destination port |
| Udp Mib Udpoutdatagrams | `LB_UDP_MIB_udpOutDatagrams` | Number | The total number of UDP datagrams sent from this entity |
| Udp Mib Udphcindatagrams | `LB_UDP_MIB_udpHCInDatagrams` | Number | The total number of UDP datagrams delivered to UDP users for devices that can receive more than 1 million UDP datagrams per second. |
| Udp Mib Udphcoutdatagrams | `LB_UDP_MIB_udpHCOutDatagrams` | Number | The total number of UDP datagrams sent from this entity for devices that can transmit more than 1 million UDP datagrams per second |
