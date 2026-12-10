---
title: "Cisco ASR1006-X Router KPI reference"
description: "KPI names, identifiers, units and descriptions for Router_CiscoASR1006-X in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.105Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e598e083-1de6-4f6e-8f38-d0affaf643ad"
---

Component key: `Router_CiscoASR1006-X`. Inventory type: Network.

## Ethernet Statistics {#ethernet-statistics}

Category identifier: `Router_Cisco_ASR_Ethernet_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Misaligned Frames | `Router_Cisco_ASR_dot3StatsAlignmentErrors.1` | Count | Number of Ethernet alignment errors |
| FCS Errors | `Router_Cisco_ASR_dot3StatsFCSErrors.1` | Count | Number of Ethernet Frame Check Sequence errors |
| Single Collision Frames | `Router_Cisco_ASR_dot3StatsSingleCollisionFrames.1` | Count | Number of single collision Ethernet frames |
| Multiple Collision Frames | `Router_Cisco_ASR_dot3StatsMultipleCollisionFrames.1` | Count | Number of multiple collision Ethernet frames |
| Signal Quality Error Test Failures | `Router_Cisco_ASR_dot3StatsSQETestErrors.1` | Count | Number of SQE test errors |
| Deferred Transmissions | `Router_Cisco_ASR_dot3StatsDeferredTransmissions.1` | Count | Number of deferred transmissions |
| Late Collisions | `Router_Cisco_ASR_dot3StatsLateCollisions.1` | Count | Number of late Ethernet collisions |
| Excessive Collisions | `Router_Cisco_ASR_dot3StatsExcessiveCollisions.1` | Count | Number of excessive Ethernet collisions |
| Internal MAC Transmit Errors | `Router_Cisco_ASR_dot3StatsInternalMacTransmitErrors.1` | Count | Number of internal MAC transmit errors |
| Carrier Sense Errors | `Router_Cisco_ASR_dot3StatsCarrierSenseErrors.1` | Count | Number of carrier sense errors in Ethernet |
| Frame Too Long Errors | `Router_Cisco_ASR_dot3StatsFrameTooLongs.1` | Count | Number of Ethernet frames that are too long |
| Internal MAC Receive Errors | `Router_Cisco_ASR_dot3StatsInternalMacReceiveErrors.1` | Count | Number of internal MAC receive errors |
| Symbol Errors | `Router_Cisco_ASR_dot3StatsSymbolErrors.1` | Count | Number of Ethernet symbol errors |
| Pause Mode | `Router_Cisco_ASR_dot3PauseOperMode.1` | Count | Status of Ethernet Pause frame operation 1-unsupported – The interface does not support Pause frames. 2-disabled – Pause frame support is present but currently disabled. 3-asymmetricSendOnly – The interface can send Pause frames but does not respond to received Pause frames. 4-asymmetricReceiveOnly – The interface can receive Pause frames but does not send them. 5-symmetric – The interface can both send and receive Pause frames. |
| In Pause Frames | `Router_Cisco_ASR_dot3InPauseFrames.1` | Count | Number of incoming pause frames |
| Out Pause Frames | `Router_Cisco_ASR_dot3OutPauseFrames.1` | Count | Number of outgoing pause frames |

## Forwarding and Routing {#forwarding-and-routing}

Category identifier: `Router_Cisco_ASR_Forwarding_Routing`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| IP Forwarding | `Router_Cisco_ASR_ipForwarding.0` | Count | Indicates whether IP forwarding is enabled |
| IP Routing Discards | `Router_Cisco_ASR_ipRoutingDiscards.0` | Count | Number of discarded IP routing packets |
| Inet CIDR Route Discards | `Router_Cisco_ASR_inetCidrRouteDiscards.0` | Count | Number of discarded CIDR route packets |

## ICMP Statistics {#icmp-statistics}

Category identifier: `Router_Cisco_ASR_ICMP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Errors Received | `Router_Cisco_ASR_icmpInErrors.0` | Count | Total number of ICMP errors |
| Destination Unreachable | `Router_Cisco_ASR_icmpInDestUnreachs.0` | Count | ICMP messages indicating destination unreachable |
| Time Exceeded | `Router_Cisco_ASR_icmpInTimeExcds.0` | Count | ICMP time exceeded messages (TTL expired) |
| ICMP Incoming Parameter Problems | `Router_Cisco_ASR_icmpInParmProbs.0` | Count | ICMP messages indicating invalid parameter |
| Redirects Received | `Router_Cisco_ASR_icmpInRedirects.0` | Count | ICMP Redirect messages |
| Outgoing ICMP Errors | `Router_Cisco_ASR_icmpOutErrors.0` | Count | Total number of outgoing ICMP errors |
| Outgoing Destination Unreachable | `Router_Cisco_ASR_icmpOutDestUnreachs.0` | Count | ICMP outgoing Destination Unreachable messages |
| Outgoing Time Exceeded | `Router_Cisco_ASR_icmpOutTimeExcds.0` | Count | ICMP Time Exceeded messages |
| ICMP Outgoing Parameter Problems | `Router_Cisco_ASR_icmpOutParmProbs.0` | Count | ICMP outgoing Parameter Problem messages |
| ICMP Incoming Errors | `Router_Cisco_ASR_icmpStatsInErrors.ipv4` | Count | Total number of incoming ICMP errors |
| ICMP Outgoing Errors | `Router_Cisco_ASR_icmpStatsOutErrors.ipv4` | Count | Total number of outgoing ICMP errors |

## Interface Statistics {#interface-statistics}

Category identifier: `Router_Cisco_ASR_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Operational Status | `Router_Cisco_ASR_ifOperStatus` | Count | Interface actual operational state 1-up – Interface is operational and transmitting data. 2-down – Interface is not operational. 3-testing – Interface is in test mode. 4-unknown – Interface status is unknown. 5-dormant – Interface is waiting for an external event to become active. 6-notPresent – Interface is missing (e.g. removed or not installed). 7-lowerLayerDown – Interface itself is fine but a lower-layer dependency is down. |
| Incoming Bytes | `Router_Cisco_ASR_ifInOctets` | Bytes | Total inbound traffic in octets |
| Incoming Discards | `Router_Cisco_ASR_ifInDiscards` | Count | Dropped inbound packets before processing |
| Incoming Errors | `Router_Cisco_ASR_ifInErrors` | Count | Total inbound packet errors |
| Incoming Unknown Protocols | `Router_Cisco_ASR_ifInUnknownProtos` | Count | Packets received with unknown protocol |
| Outgoing Bytes | `Router_Cisco_ASR_ifOutOctets` | Bytes | Total outbound traffic in octets |
| Outgoing Discards | `Router_Cisco_ASR_ifOutDiscards` | Count | Dropped outbound packets before transmission |
| Outgoing Errors | `Router_Cisco_ASR_ifOutErrors` | Count | Total outbound packet errors |

## IP Interface Statistics {#ip-interface-statistics}

Category identifier: `Router_Cisco_ASR_IP_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Packets Received | `Router_Cisco_ASR_ipIfStatsInReceives.ipv4.1` | Count | Count of received packets |
| Incoming Octets | `Router_Cisco_ASR_ipIfStatsInOctets.ipv4.1` | Bytes | Total bytes received |
| Incoming Header Errors | `Router_Cisco_ASR_ipIfStatsInHdrErrors.ipv4.1` | Count | Errors related to packet headers |
| Incoming No Routes | `Router_Cisco_ASR_ipIfStatsInNoRoutes.ipv4.1` | Count | Number of packets received with no valid routes |
| Incoming Address Errors | `Router_Cisco_ASR_ipIfStatsInAddrErrors.ipv4.1` | Count | Count of address-related errors |
| Incoming Unknown Protocols | `Router_Cisco_ASR_ipIfStatsInUnknownProtos.ipv4.1` | Count | Packets received with unknown protocols |
| Incoming Truncated Packets | `Router_Cisco_ASR_ipIfStatsInTruncatedPkts.ipv4.1` | Count | Count of truncated packets |
| Reassembly Failures | `Router_Cisco_ASR_ipIfStatsReasmFails.ipv4.1` | Count | Failed reassembly operations |
| Incoming Packet Discards | `Router_Cisco_ASR_ipIfStatsInDiscards.ipv4.1` | Count | Discarded incoming packets |
| Outgoing Packet Requests | `Router_Cisco_ASR_ipIfStatsOutRequests.ipv4.1` | Count | Sent packets request |
| Outgoing Packet Discards | `Router_Cisco_ASR_ipIfStatsOutDiscards.ipv4.1` | Count | Discarded outgoing packets |
| Fragmentation Failures | `Router_Cisco_ASR_ipIfStatsOutFragFails.ipv4.1` | Count | Failed outgoing fragmentation |
| Outgoing Packet Transmissions | `Router_Cisco_ASR_ipIfStatsOutTransmits.ipv4.1` | Count | Count of transmitted packets |
| Outgoing Bytes Transmitted | `Router_Cisco_ASR_ipIfStatsOutOctets.ipv4.1` | Bytes | Total bytes transmitted |

## IP Statistics {#ip-statistics}

Category identifier: `Router_Cisco_ASR_IP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Router_Cisco_ASR_ipInReceives.0` | Count | Number of IP packets received |
| IncomingHeader Errors | `Router_Cisco_ASR_ipInHdrErrors.0` | Count | Number of IP packets with header errors |
| Incoming Address Errors | `Router_Cisco_ASR_ipInAddrErrors.0` | Count | Number of IP address errors in received packets |
| Incoming Unknown Protocols | `Router_Cisco_ASR_ipInUnknownProtos.0` | Count | Number of packets with unknown protocols |
| Incoming Discards | `Router_Cisco_ASR_ipInDiscards.0` | Count | Number of discarded IP packets |
| Incoming Delivered Packets | `Router_Cisco_ASR_ipInDelivers.0` | Count | Number of IP packets delivered |
| Outgoing Requests | `Router_Cisco_ASR_ipOutRequests.0` | Count | Number of IP output packets requested |
| Outgoing Discards | `Router_Cisco_ASR_ipOutDiscards.0` | Count | Number of discarded output IP packets |
| Outgoing No Routes | `Router_Cisco_ASR_ipOutNoRoutes.0` | Count | Number of output IP packets with no route |
| Reassembly Failures | `Router_Cisco_ASR_ipReasmFails.0` | Count | Number of failed reassembly attempts |
| Fragmentation Failures | `Router_Cisco_ASR_ipFragFails.0` | Count | Number of failed IP fragmentations |
| IP Address Spin Lock | `Router_Cisco_ASR_ipAddressSpinLock.0` | Count | Spin lock status for IP address updates |

## IP System Statistics {#ip-system-statistics}

Category identifier: `Router_Cisco_ASR_IP_System_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Router_Cisco_ASR_ipSystemStatsInReceives.ipv4` | Count | Number of received IP packets |
| Incoming Octets | `Router_Cisco_ASR_ipSystemStatsInOctets.ipv4` | Bytes | Number of received IP octets |
| Incoming Header Errors | `Router_Cisco_ASR_ipSystemStatsInHdrErrors.ipv4` | Count | Number of received IP packets with header errors |
| Incoming No Routes | `Router_Cisco_ASR_ipSystemStatsInNoRoutes.ipv4` | Count | Number of received IP packets with no route |
| Incoming Address Errors | `Router_Cisco_ASR_ipSystemStatsInAddrErrors.ipv4` | Count | Number of received IP packets with address errors |
| Incoming Unknown Protocols | `Router_Cisco_ASR_ipSystemStatsInUnknownProtos.ipv4` | Count | Number of packets with unknown protocols |
| Incoming Truncated Packets | `Router_Cisco_ASR_ipSystemStatsInTruncatedPkts.ipv4` | Count | Number of truncated packets received |
| Reassembly Failures | `Router_Cisco_ASR_ipSystemStatsReasmFails.ipv4` | Count | Number of failed reassembly attempts |
| Incoming Packet Discards | `Router_Cisco_ASR_ipSystemStatsInDiscards.ipv4` | Count | Number of discarded IP packets |
| Incoming Packet Delivery | `Router_Cisco_ASR_ipSystemStatsInDelivers.ipv4` | Count | Number of successfully delivered IP packets |
| Outgoing Packet Requests | `Router_Cisco_ASR_ipSystemStatsOutRequests.ipv4` | Count | Number of output IP packets requested |
| Outgoing No Routes | `Router_Cisco_ASR_ipSystemStatsOutNoRoutes.ipv4` | Count | Number of IP packets that encountered no route |
| Outgoing Packets Forwarded | `Router_Cisco_ASR_ipSystemStatsOutForwDatagrams.ipv4` | Count | Number of IP datagrams forwarded |
| Outgoing Packet Discards | `Router_Cisco_ASR_ipSystemStatsOutDiscards.ipv4` | Count | Number of discarded IP packets |
| Outgoing Fragmentation Failures | `Router_Cisco_ASR_ipSystemStatsOutFragFails.ipv4` | Count | Number of failed fragmentation attempts |
| Outgoing Packets Transmitted | `Router_Cisco_ASR_ipSystemStatsOutTransmits.ipv4` | Count | Number of transmitted IP packets |
| Outgoing Octets Transmitted | `Router_Cisco_ASR_ipSystemStatsOutOctets.ipv4` | Bytes | Number of transmitted IP octets |

## System Health {#system-health}

Category identifier: `Router_Cisco_ASR_System_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System Uptime | `Router_Cisco_ASR_sysUpTimeInstance` | Seconds | Time since the last device reboot |

## TCP Statistics {#tcp-statistics}

Category identifier: `Router_Cisco_ASR_TCP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Max Connections | `Router_Cisco_ASR_tcpMaxConn.0` | Count | Maximum number of TCP connections |
| Active Opens | `Router_Cisco_ASR_tcpActiveOpens.0` | Count | Number of active TCP connection openings |
| Passive Opens | `Router_Cisco_ASR_tcpPassiveOpens.0` | Count | Number of passive TCP connection openings |
| Failed Connection Attempts | `Router_Cisco_ASR_tcpAttemptFails.0` | Count | Number of failed TCP connection attempts |
| Connection Resets | `Router_Cisco_ASR_tcpEstabResets.0` | Count | Number of TCP connections reset during established state |
| Current Establshed Connections | `Router_Cisco_ASR_tcpCurrEstab.0` | Count | Number of current TCP connections in the established state |
| Incoming TCP Segments | `Router_Cisco_ASR_tcpInSegs.0` | Count | Number of segments received in TCP input |
| Outgoing TCP Segments | `Router_Cisco_ASR_tcpOutSegs.0` | Count | Number of segments sent in TCP output |
| Retransmitted TCP | `Router_Cisco_ASR_tcpRetransSegs.0` | Count | Number of retransmitted TCP segments |
| TCP Input Errors | `Router_Cisco_ASR_tcpInErrs.0` | Count | Number of errors received in TCP input |
| TCP Output Resets | `Router_Cisco_ASR_tcpOutRsts.0` | Count | Number of resets sent in TCP output |

## UDP Statistics {#udp-statistics}

Category identifier: `Router_Cisco_ASR_UDP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Datagrams | `Router_Cisco_ASR_udpInDatagrams.0` | Count | Number of datagrams received via UDP |
| No Port Errors | `Router_Cisco_ASR_udpNoPorts.0` | Count | Number of UDP datagrams received with no open port |
| Incoming Errors | `Router_Cisco_ASR_udpInErrors.0` | Count | Number of errors encountered in UDP input |
| Outgoing Datagrams | `Router_Cisco_ASR_udpOutDatagrams.0` | Count | Number of datagrams sent via UDP |
