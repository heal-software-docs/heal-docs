---
title: "SNMP Storage"
description: "SNMP storage device monitoring via scripted SNMP queries."
reading_time: 8
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:12.688Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5e065950-be75-4c74-87df-479a1ba4b96f"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| DB Server | SNMP\_STORAGE | SNMPv1, SNMPv2c, SNMPv3 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

SNMP Storage devices are monitored using custom scripts executed by HEAL’s Component Agent. These scripts utilize SNMP queries to collect various performance metrics and operational statistics from the storage devices, such as storage utilization, throughput, and error rates.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| SNMP\_STORAGE | Ip Mib Icmpinmsgs | STORAGE\_IP\_MIB\_icmpInMsgs | Number of ICMP messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpinerrors | STORAGE\_IP\_MIB\_icmpInErrors | Number of ICMP messages received with errors | Number |
| SNMP\_STORAGE | Ip Mib Icmpindestunreachs | STORAGE\_IP\_MIB\_icmpInDestUnreachs | Number of ICMP destination unreachable messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpintimeexcds | STORAGE\_IP\_MIB\_icmpInTimeExcds | Number of ICMP time exceeded messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpinparmprobs | STORAGE\_IP\_MIB\_icmpInParmProbs | Number of messages received that describe ICMP parameter problems | Number |
| SNMP\_STORAGE | Ip Mib Icmpinsrcquenchs | STORAGE\_IP\_MIB\_icmpInSrcQuenchs | Number of ICMP source quench messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpinredirects | STORAGE\_IP\_MIB\_icmpInRedirects | Number of ICMP redirect messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpinechos | STORAGE\_IP\_MIB\_icmpInEchos | Number of messages received that describe ICMP echo requests | Number |
| SNMP\_STORAGE | Ip Mib Icmpinechoreps | STORAGE\_IP\_MIB\_icmpInEchoReps | Number of messages received that describe ICMP echo replies | Number |
| SNMP\_STORAGE | Ip Mib Icmpintimestamps | STORAGE\_IP\_MIB\_icmpInTimestamps | Number of messages received that describe ICMP timestamp requests | Number |
| SNMP\_STORAGE | Ip Mib Icmpintimestampreps | STORAGE\_IP\_MIB\_icmpInTimestampReps | Number of messages that relate to ICMP timestamp replies | Number |
| SNMP\_STORAGE | Ip Mib Icmpinaddrmasks | STORAGE\_IP\_MIB\_icmpInAddrMasks | Number of ICMP address mask request messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpinaddrmaskreps | STORAGE\_IP\_MIB\_icmpInAddrMaskReps | Number of ICMP address mask reply messages received | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutmsgs | STORAGE\_IP\_MIB\_icmpOutMsgs | Number of ICMP messages that were attempted to be sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpouterrors | STORAGE\_IP\_MIB\_icmpOutErrors | Number of ICMP messages that were not sent due to problems | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutdestunreachs | STORAGE\_IP\_MIB\_icmpOutDestUnreachs | Number of ICMP destination unreachable messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpouttimeexcds | STORAGE\_IP\_MIB\_icmpOutTimeExcds | Number of ICMP time exceeded messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutparmprobs | STORAGE\_IP\_MIB\_icmpOutParmProbs | Number of messages sent that relate to ICMP parameter problems | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutsrcquenchs | STORAGE\_IP\_MIB\_icmpOutSrcQuenchs | Number of ICMP source quench messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutredirects | STORAGE\_IP\_MIB\_icmpOutRedirects | Number of ICMP redirect messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutechos | STORAGE\_IP\_MIB\_icmpOutEchos | Number of messages sent that relate to ICMP echo requests | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutechoreps | STORAGE\_IP\_MIB\_icmpOutEchoReps | Number of number of messages sent that relate to ICMP echo replies | Number |
| SNMP\_STORAGE | Ip Mib Icmpouttimestamps | STORAGE\_IP\_MIB\_icmpOutTimestamps | Number of request messages sent for ICMP timestamps | Number |
| SNMP\_STORAGE | Ip Mib Icmpouttimestampreps | STORAGE\_IP\_MIB\_icmpOutTimestampReps | Number of ICMP timestamp reply messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutaddrmasks | STORAGE\_IP\_MIB\_icmpOutAddrMasks | Number of ICMP address mask request messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpoutaddrmaskreps | STORAGE\_IP\_MIB\_icmpOutAddrMaskReps | Number of ICMP address mask reply messages sent | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsinmsgs Ipv4 | STORAGE\_IP\_MIB\_icmpStatsInMsgs\_ipv4 | Number of ICMP status incoming messages ipv4 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsinmsgs Ipv6 | STORAGE\_IP\_MIB\_icmpStatsInMsgs\_ipv6 | Number of ICMP status incoming messages ipv6 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsinerrors Ipv4 | STORAGE\_IP\_MIB\_icmpStatsInErrors\_ipv4 | Number of ICMP status incoming errors ipv4 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsinerrors Ipv6 | STORAGE\_IP\_MIB\_icmpStatsInErrors\_ipv6 | Number of ICMP status incoming errors ipv6 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsoutmsgs Ipv4 | STORAGE\_IP\_MIB\_icmpStatsOutMsgs\_ipv4 | Number of ICMP status outgoing messages ipv4 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsoutmsgs Ipv6 | STORAGE\_IP\_MIB\_icmpStatsOutMsgs\_ipv6 | Number of ICMP status outgoing messages ipv6 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsouterrors Ipv4 | STORAGE\_IP\_MIB\_icmpStatsOutErrors\_ipv4 | Number of ICMP status outgoing errors ipv4 | Number |
| SNMP\_STORAGE | Ip Mib Icmpstatsouterrors Ipv6 | STORAGE\_IP\_MIB\_icmpStatsOutErrors\_ipv6 | Number of ICMP status outgoing errors ipv6 | Milliseconds |
| SNMP\_STORAGE | Tcp Mib Tcprtomin | STORAGE\_TCP\_MIB\_tcpRtoMin | The minimum value permitted by a TCP implementation for the retransmission timeout .measured in milliseconds | Milliseconds |
| SNMP\_STORAGE | Tcp Mib Tcprtomax | STORAGE\_TCP\_MIB\_tcpRtoMax | The maximum value permitted by a TCP implementation for the retransmission timeout. measured in milliseconds | Number |
| SNMP\_STORAGE | Tcp Mib Tcpactiveopens | STORAGE\_TCP\_MIB\_tcpActiveOpens | The number of times TCP connections have made a direct transition to the SYN-SENT state from the CLOSED state. | Number |
| SNMP\_STORAGE | Tcp Mib Tcppassiveopens | STORAGE\_TCP\_MIB\_tcpPassiveOpens | The number of times TCP connections have made a direct transition to the SYN-RCVD state from the LISTEN state | Number |
| SNMP\_STORAGE | Tcp Mib Tcpattemptfails | STORAGE\_TCP\_MIB\_tcpAttemptFails | The number of times that TCP connections have made a direct transition to the CLOSED state from either the SYN-SENT state or the SYN-RCVD state plus the number of times that TCP connections have made a direct transition to the LISTEN state from the SYN-RCVD state | Number |
| SNMP\_STORAGE | Tcp Mib Tcpestabresets | STORAGE\_TCP\_MIB\_tcpEstabResets | The number of times that TCP connections have made a direct transition to the CLOSED state from either the ESTABLISHED state or the CLOSE-WAIT state. | Number |
| SNMP\_STORAGE | Tcp Mib Tcpcurrestab | STORAGE\_TCP\_MIB\_tcpCurrEstab | The number of TCP connections for which the current state is either ESTABLISHED or CLOSE-WAIT | Number |
| SNMP\_STORAGE | Tcp Mib Tcpinsegs | STORAGE\_TCP\_MIB\_tcpInSegs | The total number of segments received including those received in error. | Number |
| SNMP\_STORAGE | Tcp Mib Tcpoutsegs | STORAGE\_TCP\_MIB\_tcpOutSegs | The total number of segments sent including those on current connections but excluding those containing only retransmitted octets. | Number |
| SNMP\_STORAGE | Tcp Mib Tcpretranssegs | STORAGE\_TCP\_MIB\_tcpRetransSegs | The total number of segments retransmitted that is the number of TCP segments transmitted containing one or more previously transmitted octets | Number |
| SNMP\_STORAGE | Tcp Mib Tcpinerrs | STORAGE\_TCP\_MIB\_tcpInErrs | The total number of segments received in error (e.g. bad TCP checksums) | Number |
| SNMP\_STORAGE | Tcp Mib Tcpoutrsts | STORAGE\_TCP\_MIB\_tcpOutRsts | he number of TCP segments sent containing the RST flag. Discontinuities in the value of this counter are indicated via discontinuities in the value of sysUpTime | Number |
| SNMP\_STORAGE | Tcp Mib Tcphcinsegs | STORAGE\_TCP\_MIB\_tcpHCInSegs | The total number of segments received including those received in error. This count includes segments received | Number |
| SNMP\_STORAGE | Tcp Mib Tcphcoutsegs | STORAGE\_TCP\_MIB\_tcpHCOutSegs | including those on current connections but excluding those containing only retransmitted octets. The total number of segments sent | Number |
| SNMP\_STORAGE | Udp Mib Udpindatagrams | STORAGE\_UDP\_MIB\_udpInDatagrams | The total number of UDP datagrams delivered to UDP user | Number |
| SNMP\_STORAGE | Udp Mib Udpnoports | STORAGE\_UDP\_MIB\_udpNoPorts | The total number of received UDP datagrams for which there was no application at the destination port. | Number |
| SNMP\_STORAGE | Udp Mib Udpinerrors | STORAGE\_UDP\_MIB\_udpInErrors | The number of received UDP datagrams that could not be delivered for reasons other than the lack of an application at the destination port | Number |
| SNMP\_STORAGE | Udp Mib Udpoutdatagrams | STORAGE\_UDP\_MIB\_udpOutDatagrams | The total number of UDP datagrams sent from this entity | Number |
| SNMP\_STORAGE | Udp Mib Udphcindatagrams | STORAGE\_UDP\_MIB\_udpHCInDatagrams | The total number of UDP datagrams delivered to UDP users for devices that can receive more than 1 million UDP datagrams per second. | Number |
| SNMP\_STORAGE | Udp Mib Udphcoutdatagrams | STORAGE\_UDP\_MIB\_udpHCOutDatagrams | The total number of UDP datagrams sent from this entity for devices that can transmit more than 1 million UDP datagrams per second | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinpkts | STORAGE\_SNMPv2\_MIB\_snmpInPkts | The total number of messages delivered to the SNMP entity from the transport service | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutpkts | STORAGE\_SNMPv2\_MIB\_snmpOutPkts | Number of SNMPv2 packets sent by the application. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinbadversions | STORAGE\_SNMPv2\_MIB\_snmpInBadVersions | Number of SNMP messages which were delivered to the SNMP entity and were for an unsupported SNMP version | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinbadcommunitynames | STORAGE\_SNMPv2\_MIB\_snmpInBadCommunityNames | Number of community-based SNMP messages delivered to the SNMP entity which used an SNMP community name not known to said entity | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinbadcommunityuses | STORAGE\_SNMPv2\_MIB\_snmpInBadCommunityUses | Number of community-based SNMP messages delivered to the SNMP entity which represented an SNMP operation that was not allowed for the SNMP community named in the message. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinasnparseerrs | STORAGE\_SNMPv2\_MIB\_snmpInASNParseErrs | The total number of ASN.1 or BER errors encountered bythe SNMP entity when decoding received SNMP messages. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpintoobigs | STORAGE\_SNMPv2\_MIB\_snmpInTooBigs | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was tooBig | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinnosuchnames | STORAGE\_SNMPv2\_MIB\_snmpInNoSuchNames | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was noSuchName | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinbadvalues | STORAGE\_SNMPv2\_MIB\_snmpInBadValues | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was badValue | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinreadonlys | STORAGE\_SNMPv2\_MIB\_snmpInReadOnlys | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was readOnly | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpingenerrs | STORAGE\_SNMPv2\_MIB\_snmpInGenErrs | The total number of SNMP PDUs which were delivered to the SNMP protocol entity and for which the value of the error-status field was genErr | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpintotalreqvars | STORAGE\_SNMPv2\_MIB\_snmpInTotalReqVars | The total number of MIB objects which have been retrieved successfully by the SNMP protocol entity as the result of receiving valid SNMP Get-Request and Get-Next PDUs | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpintotalsetvars | STORAGE\_SNMPv2\_MIB\_snmpInTotalSetVars | The total number of MIB objects which have been altered successfully by the SNMP protocol entity as the result of receiving valid SNMP Set-Request PDUs | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpingetrequests | STORAGE\_SNMPv2\_MIB\_snmpInGetRequests | The total number of SNMP Get-Request PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpingetnexts | STORAGE\_SNMPv2\_MIB\_snmpInGetNexts | The total number of SNMP Get-Nexts PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpinsetrequests | STORAGE\_SNMPv2\_MIB\_snmpInSetRequests | The total number of SNMP Set-Request PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpingetresponses | STORAGE\_SNMPv2\_MIB\_snmpInGetResponses | The total number of SNMP Get-Response PDUs which have been accepted and processed by the SNMP protocol entity | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpintraps | STORAGE\_SNMPv2\_MIB\_snmpInTraps | The total number of SNMP Trap PDUs which have been accepted and processed by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpouttoobigs | STORAGE\_SNMPv2\_MIB\_snmpOutTooBigs | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was tooBig | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutnosuchnames | STORAGE\_SNMPv2\_MIB\_snmpOutNoSuchNames | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was noSuchName | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutbadvalues | STORAGE\_SNMPv2\_MIB\_snmpOutBadValues | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was bad Value | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutgenerrs | STORAGE\_SNMPv2\_MIB\_snmpOutGenErrs | The total number of SNMP PDUs which were generated by the SNMP protocol entity and for which the value of the error-status field was genErr | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutgetrequests | STORAGE\_SNMPv2\_MIB\_snmpOutGetRequests | The total number of SNMP Get-Request PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutgetnexts | STORAGE\_SNMPv2\_MIB\_snmpOutGetNexts | The total number of SNMP Get-Next PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutsetrequests | STORAGE\_SNMPv2\_MIB\_snmpOutSetRequests | The total number of SNMP Set-Request PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpoutgetresponses | STORAGE\_SNMPv2\_MIB\_snmpOutGetResponses | The total number of SNMP Get-Response PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpouttraps | STORAGE\_SNMPv2\_MIB\_snmpOutTraps | The total number of SNMP Trap PDUs which have been generated by the SNMP protocol entity. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpsilentdrops | STORAGE\_SNMPv2\_MIB\_snmpSilentDrops | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the size of a reply containing an alternate Response Class PDU with an empty variable-bindings field was greater than either a local constraint or the maximum message size associated with the originator of the request. | Number |
| SNMP\_STORAGE | Snmpv2 Mib Snmpproxydrops | STORAGE\_SNMPv2\_MIB\_snmpProxyDrops | The total number of Confirmed Class PDUs delivered to the SNMP entity which were silently dropped because the transmission of the (possibly translated) message to a proxy target failed in a manner such that no Response Class PDU (such as a Response-PDU) could be returned | Number |
| SNMP\_STORAGE | If Mib ifInOctets | STORAGE\_IF\_MIB\_ifInOctets | Number of octets (bytes) received on the interface. | Number |
| SNMP\_STORAGE | If Mib ifInUcastPkts | STORAGE\_IF\_MIB\_ifInUcastPkts | Number of unicast packets received on the interface. | Number |
| SNMP\_STORAGE | If Mib ifInDiscards | STORAGE\_IF\_MIB\_ifInDiscards | Number of inbound packets that were discarded by the interface due to errors. | Number |
| SNMP\_STORAGE | If Mib ifInErrors | STORAGE\_IF\_MIB\_ifInErrors | Number of inbound packets that contained errors and were dropped. | Number |
| SNMP\_STORAGE | If Mib ifOutDiscards | STORAGE\_IF\_MIB\_ifOutDiscards | Number of outbound packets that were discarded by the interface due to errors. | Number |
| SNMP\_STORAGE | If Mib ifOutErrors | STORAGE\_IF\_MIB\_ifOutErrors | Number of outbound packets that contained errors and were dropped. | Number |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-snmp-devices.md)
-   [Supported technology](supported-technologies-snmp-storage.md)
