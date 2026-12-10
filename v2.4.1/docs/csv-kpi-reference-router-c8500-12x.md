---
title: "C8500-12x Router KPI reference"
description: "KPI names, identifiers, units and descriptions for Router_C8500-12x in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.640Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "15e24b4c-d136-497e-9a33-7aba26ba01e0"
---

Component key: `Router_C8500-12x`. Inventory type: Network.

## Ethernet Statistics {#ethernet-statistics}

Category identifier: `Router_C8500_Ethernet_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Misaligned Frames | `Router_C8500_dot3StatsAlignmentErrors.1` | Count | Count of Ethernet alignment errors |
| FCS Errors | `Router_C8500_dot3StatsFCSErrors.1` | Count | Count of Ethernet Frame Check Sequence errors |
| Single Collision Frames | `Router_C8500_dot3StatsSingleCollisionFrames.1` | Count | Count of frames with a single collision |
| Multiple Collision Frames | `Router_C8500_dot3StatsMultipleCollisionFrames.1` | Count | Count of frames with multiple collisions |
| Signal Quality Error Test Failures | `Router_C8500_dot3StatsSQETestErrors.1` | Count | Count of SQE test errors in Ethernet transmission |
| Deferred Transmissions | `Router_C8500_dot3StatsDeferredTransmissions.1` | Count | Count of deferred Ethernet transmissions |
| Late Collisions | `Router_C8500_dot3StatsLateCollisions.1` | Count | Count of late collisions in Ethernet frames |
| Excessive Collisions | `Router_C8500_dot3StatsExcessiveCollisions.1` | Count | Count of excessive Ethernet collisions |
| Internal MAC Transmit Errors | `Router_C8500_dot3StatsInternalMacTransmitErrors.1` | Count | Count of internal MAC layer transmit errors |
| Carrier Sense Errors | `Router_C8500_dot3StatsCarrierSenseErrors.1` | Count | Count of carrier sense errors in Ethernet transmission |
| Frame Too Long Errors | `Router_C8500_dot3StatsFrameTooLongs.1` | Count | Count of Ethernet frames too long |
| Internal MAC Receive Errors | `Router_C8500_dot3StatsInternalMacReceiveErrors.1` | Count | Count of internal MAC layer receive errors |
| Symbol Errors | `Router_C8500_dot3StatsSymbolErrors.1` | Count | Count of symbol errors in Ethernet frames |
| Pause Operational Mode | `Router_C8500_dot3PauseOperMode.1` | Count | Status of Ethernet Pause frame operation 1-unsupported – The interface does not support Pause frames. 2-disabled – Pause frame support is present but currently disabled. 3-asymmetricSendOnly – The interface can send Pause frames but does not respond to received Pause frames. 4-asymmetricReceiveOnly – The interface can receive Pause frames but does not send them. 5-symmetric – The interface can both send and receive Pause frames. |
| In Pause Frames | `Router_C8500_dot3InPauseFrames.1` | Count | Count of incoming Pause frames |
| Out Pause Frames | `Router_C8500_dot3OutPauseFrames.1` | Count | Count of outgoing Pause frames |

## Forwarding and Routing {#forwarding-and-routing}

Category identifier: `Router_C8500_Forwarding_Routing`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Routing Discards | `Router_C8500_ipRoutingDiscards.0` | Count | Number of discarded routing packets |
| Inet Cidr Route Discards | `Router_C8500_inetCidrRouteDiscards.0` | Count | Number of discarded CIDR routing packets |
| IP Forwarding Status | `Router_C8500_ipForwarding.0` | Count | IP forwarding status of the device 1-forwarding – The device is acting as a router and forwarding IP packets between networks. 2-notForwarding – The device is acting as a host and not forwarding IP packets. |

## ICMP Statistics {#icmp-statistics}

Category identifier: `Router_C8500_ICMP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Errors Received | `Router_C8500_icmpInErrors` | Count | Total number of ICMP messages with errors |
| Destination Unreachable | `Router_C8500_icmpInDestUnreachs` | Count | ICMP Destination Unreachable messages received |
| Time Exceeded | `Router_C8500_icmpInTimeExcds` | Count | ICMP Time Exceeded messages received |
| Incoming Parameter Problems | `Router_C8500_icmpInParmProbs` | Count | ICMP Parameter Problem messages received |
| Redirects Received | `Router_C8500_icmpInRedirects` | Count | ICMP Redirect messages received |
| Outgoing ICMP Errors | `Router_C8500_icmpOutErrors` | Count | Total number of ICMP messages sent with errors |
| Outgoing Destination Unreachable | `Router_C8500_icmpOutDestUnreachs` | Count | Number of ICMP Destination Unreachable messages sent |
| Outgoing Time Exceeded | `Router_C8500_icmpOutTimeExcds` | Count | Number of ICMP Time Exceeded messages sent |
| Outgoing Parameter Problems | `Router_C8500_icmpOutParmProbs` | Count | Number of ICMP Parameter Problem messages sent |
| Incoming ICMP Errors | `Router_C8500_icmpStatsInErrors` | Count | Total number of ICMP messages with errors |
| Outgoing ICMP Errors | `Router_C8500_icmpStatsOutErrors` | Count | Total number of ICMP messages sent with errors |

## Interface Statistics {#interface-statistics}

Category identifier: `Router_C8500_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Operational Status | `Router_C8500_ifOperStatus.1` | Count | Interface actual operational state 1 up – Interface is operational and transmitting data. 2 down – Interface is not operational. 3 testing – Interface is in test mode. 4 unknown – Interface status is unknown. 5 dormant – Interface is waiting for an external event to become active. 6 notPresent – Interface is missing (e.g. removed or not installed). 7 lowerLayerDown – Interface itself is fine but a lower-layer dependency is down. |
| Incoming Bytes | `Router_C8500_ifInOctets.1` | Bytes | Total number of octets received on the interface |
| Incoming Discards | `Router_C8500_ifInDiscards.1` | Count | Number of discarded input packets |
| Incoming Errors | `Router_C8500_ifInErrors.1` | Count | Number of input errors on the interface |
| Incoming Unknown Protocols | `Router_C8500_ifInUnknownProtos.1` | Count | Number of unknown protocol packets |
| Outgoing Bytes | `Router_C8500_ifOutOctets.1` | Bytes | Total number of octets transmitted on the interface |
| Outgoing Discards | `Router_C8500_ifOutDiscards.1` | Count | Number of discarded output packets |
| Outgoing Errors | `Router_C8500_ifOutErrors.1` | Count | Number of output errors on the interface |

## IP Interface Statistics {#ip-interface-statistics}

Category identifier: `Router_C8500_IP_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Packets Received | `Router_C8500_ipIfStatsInReceives.ipv4.1` | Count | Total number of IPv4 packets received |
| Incoming Octets | `Router_C8500_ipIfStatsInOctets.ipv4.1` | Bytes | Total number of octets received in IPv4 |
| Incoming Header Errors | `Router_C8500_ipIfStatsInHdrErrors.ipv4.1` | Count | Number of header errors in IPv4 packets |
| Incoming No Routes | `Router_C8500_ipIfStatsInNoRoutes.ipv4.1` | Count | Number of packets discarded due to no route |
| Incoming Address Errors | `Router_C8500_ipIfStatsInAddrErrors.ipv4.1` | Count | Number of address errors in IPv4 packets |
| Incoming Unknown Protocols | `Router_C8500_ipIfStatsInUnknownProtos.ipv4.1` | Count | Number of packets with unknown protocols |
| Incoming Truncated Packets | `Router_C8500_ipIfStatsInTruncatedPkts.ipv4.1` | Count | Number of truncated IPv4 packets |
| Reassembly Failures | `Router_C8500_ipIfStatsReasmFails.ipv4.1` | Count | Number of failed reassembly of packets |
| Incoming Packet Discards | `Router_C8500_ipIfStatsInDiscards.ipv4.1` | Count | Number of discarded incoming IPv4 packets |
| Outgoing Packet Requests | `Router_C8500_ipIfStatsOutRequests.ipv4.1` | Count | Number of requests sent by the IPv4 interface |
| Outgoing Packet Discards | `Router_C8500_ipIfStatsOutDiscards.ipv4.1` | Count | Number of discarded outgoing IPv4 packets |
| Fragmentation Failures | `Router_C8500_ipIfStatsOutFragFails.ipv4.1` | Count | Number of failed IPv4 fragmentations |
| Outgoing Packet Transmissions | `Router_C8500_ipIfStatsOutTransmits.ipv4.1` | Count | Number of IPv4 packets transmitted |
| Outgoing Bytes Transmitted | `Router_C8500_ipIfStatsOutOctets.ipv4.1` | Bytes | Total number of octets transmitted in IPv4 |

## IP Statistics {#ip-statistics}

Category identifier: `Router_C8500_IP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Router_C8500_ipInReceives.0` | Count | Total number of IP packets received |
| IncomingHeader Errors | `Router_C8500_ipInHdrErrors.0` | Count | Count of IP header errors |
| Incoming Address Errors | `Router_C8500_ipInAddrErrors.0` | Count | Count of IP address-related errors |
| Incoming Unknown Protocols | `Router_C8500_ipInUnknownProtos.0` | Count | Count of packets with unknown protocols |
| Incoming Discards | `Router_C8500_ipInDiscards.0` | Count | Count of discarded IP packets |
| Incoming Delivered Packets | `Router_C8500_ipInDelivers.0` | Count | Count of IP packets delivered successfully |
| Outgoing Requests | `Router_C8500_ipOutRequests.0` | Count | Count of IP requests sent out |
| Outgoing Discards | `Router_C8500_ipOutDiscards.0` | Count | Count of discarded outgoing IP packets |
| Outgoing No Routes | `Router_C8500_ipOutNoRoutes.0` | Count | Number of outgoing packets with no routes |
| Reassembly Failures | `Router_C8500_ipReasmFails.0` | Count | Number of failed reassembly attempts |
| Fragmentation Failures | `Router_C8500_ipFragFails.0` | Count | Number of failed IP fragmentations |

## IP System Statistics {#ip-system-statistics}

Category identifier: `Router_C8500_IP_System_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Router_C8500_ipSystemStatsInReceives` | Count | Total number of received IP packets |
| Incoming Octets | `Router_C8500_ipSystemStatsInOctets` | Bytes | Total number of received octets |
| Incoming Header Errors | `Router_C8500_ipSystemStatsInHdrErrors` | Count | Number of packets with header errors |
| Incoming No Routes | `Router_C8500_ipSystemStatsInNoRoutes` | Count | Packets received with no route |
| Incoming Address Errors | `Router_C8500_ipSystemStatsInAddrErrors` | Count | Packets received with incorrect address |
| Incoming Unknown Protocols | `Router_C8500_ipSystemStatsInUnknownProtos` | Count | Packets received with unknown protocol |
| Incoming Truncated Packets | `Router_C8500_ipSystemStatsInTruncatedPkts` | Count | Number of truncated packets received |
| Reassembly Failures | `Router_C8500_ipSystemStatsReasmFails` | Count | Failed reassembly attempts |
| Incoming Packet Discards | `Router_C8500_ipSystemStatsInDiscards` | Count | Dropped incoming packets |
| Incoming Packet Delivery | `Router_C8500_ipSystemStatsInDelivers` | Count | Successfully delivered incoming packets |
| Outgoing Packet Requests | `Router_C8500_ipSystemStatsOutRequests` | Count | Outgoing packets sent |
| Outgoing No Routes | `Router_C8500_ipSystemStatsOutNoRoutes` | Count | Packets sent with no route |
| Outgoing Packets Forwarded | `Router_C8500_ipSystemStatsOutForwDatagrams` | Count | Forwarded outgoing packets |
| Outgoing Packet Discards | `Router_C8500_ipSystemStatsOutDiscards` | Count | Dropped outgoing packets |
| Outgoing Fragmentation Failures | `Router_C8500_ipSystemStatsOutFragFails` | Count | Failed fragmentation attempts |
| Outgoing Packets Transmitted | `Router_C8500_ipSystemStatsOutTransmits` | Count | Total number of outgoing transmitted packets |
| Outgoing Octets Transmitted | `Router_C8500_ipSystemStatsOutOctets` | Bytes | Total outgoing traffic in bytes |

## System Health {#system-health}

Category identifier: `Router_C8500_System_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System Uptime | `Router_C8500_sysUpTimeInstance` | Seconds | Time since the last device reboot |

## TCP Statistics {#tcp-statistics}

Category identifier: `Router_C8500_TCP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Max Connections | `Router_C8500_tcpMaxConn` | Count | Maximum number of TCP connections allowed |
| Active Opens | `Router_C8500_tcpActiveOpens` | Count | Number of active TCP connection initiations |
| Passive Opens | `Router_C8500_tcpPassiveOpens` | Count | Number of passive TCP connection initiations |
| Failed Connection Attempts | `Router_C8500_tcpAttemptFails` | Count | Number of failed TCP connection attempts |
| Connection Resets | `Router_C8500_tcpEstabResets` | Count | Number of TCP resets for established connections |
| Current Establshed Connections | `Router_C8500_tcpCurrEstab` | Count | Number of currently established TCP connections |
| Incoming TCP Segments | `Router_C8500_tcpInSegs` | Count | Total number of TCP segments received |
| Outgoing TCP Segments | `Router_C8500_tcpOutSegs` | Count | Total number of TCP segments sent |
| Retransmitted TCP | `Router_C8500_tcpRetransSegs` | Count | Number of TCP segments retransmitted |
| Incoming Errors | `Router_C8500_tcpInErrs` | Count | Number of TCP segments received with errors |
| Outgoing Resets | `Router_C8500_tcpOutRsts` | Count | Number of TCP reset segments sent |

## UDP Statistics {#udp-statistics}

Category identifier: `Router_C8500_UDP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Datagrams | `Router_C8500_udpInDatagrams` | Count | Total number of UDP datagrams received |
| No Port Errors | `Router_C8500_udpNoPorts` | Count | Number of UDP packets received with no available port |
| Incoming Errors | `Router_C8500_udpInErrors` | Count | Number of UDP packets received with errors |
| Outgoing Datagrams | `Router_C8500_udpOutDatagrams` | Count | Total number of UDP datagrams sent |
