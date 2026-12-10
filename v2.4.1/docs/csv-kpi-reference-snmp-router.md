---
title: "SNMP Router KPI reference"
description: "KPI names, identifiers, units and descriptions for SNMP_ROUTER in the HEAL component inventory."
reading_time: 8
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.825Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5c9df8e0-f846-4c2c-9565-ba33196d9587"
---

Component key: `SNMP_ROUTER`. Inventory type: Network.

See also: [Infrastructure Monitoring Overview](heal-apm-infrastructure-monitoring-overview.md).

## IP MIB {#ip-mib}

Category identifier: `ROUTER_IP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpinmsgs | `ROUTER_IP_MIB_icmpInMsgs` | Number | Number of ICMP messages received |
| Ip Mib Icmpinerrors | `ROUTER_IP_MIB_icmpInErrors` | Number | Number of ICMP messages received with errors |
| Ip Mib Icmpindestunreachs | `ROUTER_IP_MIB_icmpInDestUnreachs` | Number | Number of ICMP destination unreachable messages received |
| Ip Mib Icmpintimeexcds | `ROUTER_IP_MIB_icmpInTimeExcds` | Number | Number of ICMP time exceeded messages received |
| Ip Mib Icmpinparmprobs | `ROUTER_IP_MIB_icmpInParmProbs` | Number | Number of messages received that describe ICMP parameter problems |
| Ip Mib Icmpinsrcquenchs | `ROUTER_IP_MIB_icmpInSrcQuenchs` | Number | Number of ICMP source quench messages received |
| Ip Mib Icmpinredirects | `ROUTER_IP_MIB_icmpInRedirects` | Number | Number of ICMP redirect messages received |
| Ip Mib Icmpinechos | `ROUTER_IP_MIB_icmpInEchos` | Number | Number of messages received that describe ICMP echo requests |
| Ip Mib Icmpinechoreps | `ROUTER_IP_MIB_icmpInEchoReps` | Number | Number of messages received that describe ICMP echo replies |
| Ip Mib Icmpintimestamps | `ROUTER_IP_MIB_icmpInTimestamps` | Number | Number of messages received that describe ICMP timestamp requests |

## IP MIB I {#ip-mib-i}

Category identifier: `ROUTER_IP_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpintimestampreps | `ROUTER_IP_MIB_icmpInTimestampReps` | Number | Number of messages that relate to ICMP timestamp replies |
| Ip Mib Icmpinaddrmasks | `ROUTER_IP_MIB_icmpInAddrMasks` | Number | Number of ICMP address mask request messages received |
| Ip Mib Icmpinaddrmaskreps | `ROUTER_IP_MIB_icmpInAddrMaskReps` | Number | Number of ICMP address mask reply messages received |
| Ip Mib Icmpoutmsgs | `ROUTER_IP_MIB_icmpOutMsgs` | Number | Number of ICMP messages that were attempted to be sent |
| Ip Mib Icmpouterrors | `ROUTER_IP_MIB_icmpOutErrors` | Number | Number of ICMP messages that were not sent due to problems |
| Ip Mib Icmpoutdestunreachs | `ROUTER_IP_MIB_icmpOutDestUnreachs` | Number | Number of ICMP destination unreachable messages sent |
| Ip Mib Icmpouttimeexcds | `ROUTER_IP_MIB_icmpOutTimeExcds` | Number | Number of ICMP time exceeded messages sent |
| Ip Mib Icmpoutparmprobs | `ROUTER_IP_MIB_icmpOutParmProbs` | Number | Number of messages sent that relate to ICMP parameter problems |

## IP MIB II {#ip-mib-ii}

Category identifier: `ROUTER_IP_MIB_II`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpoutsrcquenchs | `ROUTER_IP_MIB_icmpOutSrcQuenchs` | Number | Number of ICMP source quench messages sent |
| Ip Mib Icmpoutredirects | `ROUTER_IP_MIB_icmpOutRedirects` | Number | Number of ICMP redirect messages sent |
| Ip Mib Icmpoutechos | `ROUTER_IP_MIB_icmpOutEchos` | Number | Number of messages sent that relate to ICMP echo requests |
| Ip Mib Icmpoutechoreps | `ROUTER_IP_MIB_icmpOutEchoReps` | Number | Number of number of messages sent that relate to ICMP echo replies |
| Ip Mib Icmpouttimestamps | `ROUTER_IP_MIB_icmpOutTimestamps` | Number | Number of request messages sent for ICMP timestamps |
| Ip Mib Icmpouttimestampreps | `ROUTER_IP_MIB_icmpOutTimestampReps` | Number | Number of ICMP timestamp reply messages sent |
| Ip Mib Icmpoutaddrmasks | `ROUTER_IP_MIB_icmpOutAddrMasks` | Number | Number of ICMP address mask request messages sent |
| Ip Mib Icmpoutaddrmaskreps | `ROUTER_IP_MIB_icmpOutAddrMaskReps` | Number | Number of ICMP address mask reply messages sent |

## IP MIB III {#ip-mib-iii}

Category identifier: `ROUTER_IP_MIB_III`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ip Mib Icmpstatsinmsgs Ipv4 | `ROUTER_IP_MIB_icmpStatsInMsgs_ipv4` | Number | Number of ICMP status incoming messages ipv4 |
| Ip Mib Icmpstatsinmsgs Ipv6 | `ROUTER_IP_MIB_icmpStatsInMsgs_ipv6` | Number | Number of ICMP status incoming messages ipv6 |
| Ip Mib Icmpstatsinerrors Ipv4 | `ROUTER_IP_MIB_icmpStatsInErrors_ipv4` | Number | Number of ICMP status incoming errors ipv4 |
| Ip Mib Icmpstatsinerrors Ipv6 | `ROUTER_IP_MIB_icmpStatsInErrors_ipv6` | Number | Number of ICMP status incoming errors ipv6 |
| Ip Mib Icmpstatsoutmsgs Ipv4 | `ROUTER_IP_MIB_icmpStatsOutMsgs_ipv4` | Number | Number of ICMP status outgoing messages ipv4 |
| Ip Mib Icmpstatsoutmsgs Ipv6 | `ROUTER_IP_MIB_icmpStatsOutMsgs_ipv6` | Number | Number of ICMP status outgoing messages ipv6 |
| Ip Mib Icmpstatsouterrors Ipv4 | `ROUTER_IP_MIB_icmpStatsOutErrors_ipv4` | Number | Number of ICMP status outgoing errors ipv4 |
| Ip Mib Icmpstatsouterrors Ipv6 | `ROUTER_IP_MIB_icmpStatsOutErrors_ipv6` | Milliseconds | Number of ICMP status outgoing errors ipv6 |

## SNMPv2 MIB {#snmpv2-mib}

Category identifier: `ROUTER_SNMPv2_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpinpkts | `ROUTER_SNMPv2_MIB_snmpInPkts` | Number | The total number of messages delivered to the SNMP ROUTER entity from the transport service |
| Snmpv2 Mib Snmpoutpkts | `ROUTER_SNMPv2_MIB_snmpOutPkts` | Number | The total number of messages delivered to the SNMP ROUTER entity from the output transport service |
| Snmpv2 Mib Snmpinbadversions | `ROUTER_SNMPv2_MIB_snmpInBadVersions` | Number | Number of SNMP ROUTER messages which were delivered to the SNMP ROUTER entity and were for an unsupported SNMP ROUTER version |
| Snmpv2 Mib Snmpinbadcommunitynames | `ROUTER_SNMPv2_MIB_snmpInBadCommunityNames` | Number | Number of community-based SNMP ROUTER messages delivered to the SNMP ROUTER entity which used an SNMP ROUTER community name not known to said entity |
| Snmpv2 Mib Snmpinbadcommunityuses | `ROUTER_SNMPv2_MIB_snmpInBadCommunityUses` | Number | Number of community-based SNMP ROUTER messages delivered to the SNMP ROUTER entity which represented an SNMP ROUTER operation that was not allowed for the SNMP ROUTER community named in the message. |
| Snmpv2 Mib Snmpinasnparseerrs | `ROUTER_SNMPv2_MIB_snmpInASNParseErrs` | Number | The total number of ASN.1 or BER errors encountered bythe SNMP ROUTER entity when decoding received SNMP ROUTER messages. |
| Snmpv2 Mib Snmpintoobigs | `ROUTER_SNMPv2_MIB_snmpInTooBigs` | Number | The total number of SNMP ROUTER PDUs which were delivered to the SNMP ROUTER protocol entity and for which the value of the error-status field was tooBig |
| Snmpv2 Mib Snmpinnosuchnames | `ROUTER_SNMPv2_MIB_snmpInNoSuchNames` | Number | The total number of SNMP ROUTER PDUs which were delivered to the SNMP ROUTER protocol entity and for which the value of the error-status field was noSuchName |
| Snmpv2 Mib Snmpinbadvalues | `ROUTER_SNMPv2_MIB_snmpInBadValues` | Number | The total number of SNMP ROUTER PDUs which were delivered to the SNMP ROUTER protocol entity and for which the value of the error-status field was badValue |
| Snmpv2 Mib Snmpinreadonlys | `ROUTER_SNMPv2_MIB_snmpInReadOnlys` | Number | The total number of SNMP ROUTER PDUs which were delivered to the SNMP ROUTER protocol entity and for which the value of the error-status field was readOnly |

## SNMPv2 MIB I {#snmpv2-mib-i}

Category identifier: `ROUTER_SNMPv2_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpingenerrs | `ROUTER_SNMPv2_MIB_snmpInGenErrs` | Number | The total number of SNMP ROUTER PDUs which were delivered to the SNMP ROUTER protocol entity and for which the value of the error-status field was genErr |
| Snmpv2 Mib Snmpintotalreqvars | `ROUTER_SNMPv2_MIB_snmpInTotalReqVars` | Number | The total number of MIB objects which have been retrieved successfully by the SNMP ROUTER protocol entity as the result of receiving valid SNMP ROUTER Get-Request and Get-Next PDUs |
| Snmpv2 Mib Snmpintotalsetvars | `ROUTER_SNMPv2_MIB_snmpInTotalSetVars` | Number | The total number of MIB objects which have been altered successfully by the SNMP ROUTER protocol entity as the result of receiving valid SNMP ROUTER Set-Request PDUs |
| Snmpv2 Mib Snmpingetrequests | `ROUTER_SNMPv2_MIB_snmpInGetRequests` | Number | The total number of SNMP ROUTER Get-Request PDUs which have been accepted and processed by the SNMP ROUTER protocol entity |
| Snmpv2 Mib Snmpingetnexts | `ROUTER_SNMPv2_MIB_snmpInGetNexts` | Number | The total number of SNMP ROUTER Get-Nexts PDUs which have been accepted and processed by the SNMP ROUTER protocol entity |
| Snmpv2 Mib Snmpinsetrequests | `ROUTER_SNMPv2_MIB_snmpInSetRequests` | Number | The total number of SNMP ROUTER Set-Request PDUs which have been accepted and processed by the SNMP ROUTER protocol entity |
| Snmpv2 Mib Snmpingetresponses | `ROUTER_SNMPv2_MIB_snmpInGetResponses` | Number | The total number of SNMP ROUTER Get-Response PDUs which have been accepted and processed by the SNMP ROUTER protocol entity |
| Snmpv2 Mib Snmpintraps | `ROUTER_SNMPv2_MIB_snmpInTraps` | Number | The total number of SNMP ROUTER Trap PDUs which have been accepted and processed by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpouttoobigs | `ROUTER_SNMPv2_MIB_snmpOutTooBigs` | Number | The total number of SNMP ROUTER PDUs which were generated by the SNMP ROUTER protocol entity and for which the value of the error-status field was tooBig |
| Snmpv2 Mib Snmpoutnosuchnames | `ROUTER_SNMPv2_MIB_snmpOutNoSuchNames` | Number | The total number of SNMP ROUTER PDUs which were generated by the SNMP ROUTER protocol entity and for which the value of the error-status field was noSuchName |

## SNMPv2 MIB II {#snmpv2-mib-ii}

Category identifier: `ROUTER_SNMPv2_MIB_II`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Snmpv2 Mib Snmpoutbadvalues | `ROUTER_SNMPv2_MIB_snmpOutBadValues` | Number | The total number of SNMP ROUTER PDUs which were generated by the SNMP ROUTER protocol entity and for which the value of the error-status field was bad Value |
| Snmpv2 Mib Snmpoutgenerrs | `ROUTER_SNMPv2_MIB_snmpOutGenErrs` | Number | The total number of SNMP ROUTER PDUs which were generated by the SNMP ROUTER protocol entity and for which the value of the error-status field was genErr |
| Snmpv2 Mib Snmpoutgetrequests | `ROUTER_SNMPv2_MIB_snmpOutGetRequests` | Number | The total number of SNMP ROUTER Get-Request PDUs which have been generated by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpoutgetnexts | `ROUTER_SNMPv2_MIB_snmpOutGetNexts` | Number | The total number of SNMP ROUTER Get-Next PDUs which have been generated by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpoutsetrequests | `ROUTER_SNMPv2_MIB_snmpOutSetRequests` | Number | The total number of SNMP ROUTER Set-Request PDUs which have been generated by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpoutgetresponses | `ROUTER_SNMPv2_MIB_snmpOutGetResponses` | Number | The total number of SNMP ROUTER Get-Response PDUs which have been generated by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpouttraps | `ROUTER_SNMPv2_MIB_snmpOutTraps` | Number | The total number of SNMP ROUTER Trap PDUs which have been generated by the SNMP ROUTER protocol entity. |
| Snmpv2 Mib Snmpsilentdrops | `ROUTER_SNMPv2_MIB_snmpSilentDrops` | Number | The total number of Confirmed Class PDUs delivered to the SNMP ROUTER entity which were silently dropped because the size of a reply containing an alternate Response Class PDU with an empty variable-bindings field was greater than either a local constraint or the maximum message size associated with the originator of the request. |
| Snmpv2 Mib Snmpproxydrops | `ROUTER_SNMPv2_MIB_snmpProxyDrops` | Number | The total number of Confirmed Class PDUs delivered to the SNMP ROUTER entity which were silently dropped because the transmission of the (possibly translated) message to a proxy target failed in a manner such that no Response Class PDU (such as a Response-PDU) could be returned |

## TCP MIB {#tcp-mib}

Category identifier: `ROUTER_TCP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tcp Mib Tcprtomin | `ROUTER_TCP_MIB_tcpRtoMin` | Milliseconds | The minimum value permitted by a TCP implementation for the retransmission timeout .measured in milliseconds |
| Tcp Mib Tcprtomax | `ROUTER_TCP_MIB_tcpRtoMax` | Number | The maximum value permitted by a TCP implementation for the retransmission timeout. measured in milliseconds |
| Tcp Mib Tcpactiveopens | `ROUTER_TCP_MIB_tcpActiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-SENT state from the CLOSED state. |
| Tcp Mib Tcppassiveopens | `ROUTER_TCP_MIB_tcpPassiveOpens` | Number | The number of times TCP connections have made a direct transition to the SYN-RCVD state from the LISTEN state |
| Tcp Mib Tcpattemptfails | `ROUTER_TCP_MIB_tcpAttemptFails` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the SYN-SENT state or the SYN-RCVD state plus the number of times that TCP connections have made a direct transition to the LISTEN state from the SYN-RCVD state |
| Tcp Mib Tcpestabresets | `ROUTER_TCP_MIB_tcpEstabResets` | Number | The number of times that TCP connections have made a direct transition to the CLOSED state from either the ESTABLISHED state or the CLOSE-WAIT state. |
| Tcp Mib Tcpcurrestab | `ROUTER_TCP_MIB_tcpCurrEstab` | Number | The number of TCP connections for which the current state is either ESTABLISHED or CLOSE-WAIT |

## TCP MIB I {#tcp-mib-i}

Category identifier: `ROUTER_TCP_MIB_I`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Tcp Mib Tcpinsegs | `ROUTER_TCP_MIB_tcpInSegs` | Number | The total number of segments received including those received in error. |
| Tcp Mib Tcpoutsegs | `ROUTER_TCP_MIB_tcpOutSegs` | Number | The total number of segments sent including those on current connections but excluding those containing only retransmitted octets. |
| Tcp Mib Tcpretranssegs | `ROUTER_TCP_MIB_tcpRetransSegs` | Number | The total number of segments retransmitted that is the number of TCP segments transmitted containing one or more previously transmitted octets |
| Tcp Mib Tcpinerrs | `ROUTER_TCP_MIB_tcpInErrs` | Number | The total number of segments received in error (e.g. bad TCP checksums) |
| Tcp Mib Tcpoutrsts | `ROUTER_TCP_MIB_tcpOutRsts` | Number | he number of TCP segments sent containing the RST flag. Discontinuities in the value of this counter are indicated via discontinuities in the value of sysUpTime |
| Tcp Mib Tcphcinsegs | `ROUTER_TCP_MIB_tcpHCInSegs` | Number | The total number of segments received including those received in error. This count includes segments received |
| Tcp Mib Tcphcoutsegs | `ROUTER_TCP_MIB_tcpHCOutSegs` | Number | including those on current connections but excluding those containing only retransmitted octets. The total number of segments sent |

## UDP MIB {#udp-mib}

Category identifier: `ROUTER_UDP_MIB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Udp Mib Udpindatagrams | `ROUTER_UDP_MIB_udpInDatagrams` | Number | The total number of UDP datagrams delivered to UDP user |
| Udp Mib Udpnoports | `ROUTER_UDP_MIB_udpNoPorts` | Number | The total number of received UDP datagrams for which there was no application at the destination port. |
| Udp Mib Udpinerrors | `ROUTER_UDP_MIB_udpInErrors` | Number | The number of received UDP datagrams that could not be delivered for reasons other than the lack of an application at the destination port |
| Udp Mib Udpoutdatagrams | `ROUTER_UDP_MIB_udpOutDatagrams` | Number | The total number of UDP datagrams sent from this entity |
| Udp Mib Udphcindatagrams | `ROUTER_UDP_MIB_udpHCInDatagrams` | Number | The total number of UDP datagrams delivered to UDP users for devices that can receive more than 1 million UDP datagrams per second. |
| Udp Mib Udphcoutdatagrams | `ROUTER_UDP_MIB_udpHCOutDatagrams` | Number | The total number of UDP datagrams sent from this entity for devices that can transmit more than 1 million UDP datagrams per second |
