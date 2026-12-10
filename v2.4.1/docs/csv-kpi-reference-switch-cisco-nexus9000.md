---
title: "Cisco Nexus 9000 Switch KPI reference"
description: "KPI names, identifiers, units and descriptions for Switch_Cisco_Nexus9000 in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.848Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "663a8cc9-9768-440b-81e1-c5f1b60769f2"
---

Component key: `Switch_Cisco_Nexus9000`. Inventory type: Network.

## Ethernet Statistics {#ethernet-statistics}

Category identifier: `Switch_Cisco_Ethernet_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Misaligned Frames | `Switch_Cisco_dot3StatsAlignmentErrors` | Count | Misaligned frames received |
| Single Collision Frames | `Switch_Cisco_dot3StatsSingleCollisionFrames` | Count | Frames with single collision before transmission |
| Multiple Collision Frames | `Switch_Cisco_dot3StatsMultipleCollisionFrames` | Count | Frames experiencing multiple collisions |
| Signal Quality Error Test Failures | `Switch_Cisco_dot3StatsSQETestErrors` | Count | Signal Quality Error test failures |
| Deferred Transmission Frames | `Switch_Cisco_dot3StatsDeferredTransmissions` | Count | Frames delayed due to busy network |
| Late Collisions | `Switch_Cisco_dot3StatsLateCollisions` | Count | Collisions occurring after 64-byte time |
| Excessive Collisions | `Switch_Cisco_dot3StatsExcessiveCollisions` | Count | Packets dropped due to too many collisions |
| Internal MAC Transmission Errors | `Switch_Cisco_dot3StatsInternalMacTransmitErrors` | Count | Internal MAC transmission errors |
| Carrier Sense Errors | `Switch_Cisco_dot3StatsCarrierSenseErrors` | Count | Carrier signal issues during transmission |
| Frame Too Long Errors | `Switch_Cisco_dot3StatsFrameTooLongs` | Count | Frames exceeding max allowed length |
| Internal MAC Receive Errors | `Switch_Cisco_dot3StatsInternalMacReceiveErrors` | Count | MAC layer receive errors |
| Symbol Errors | `Switch_Cisco_dot3StatsSymbolErrors` | Count | Invalid symbols detected in received frames |
| Received Pause Frames | `Switch_Cisco_dot3InPauseFrames` | Count | Number of received pause frames |
| Sent Pause Frames | `Switch_Cisco_dot3OutPauseFrames` | Count | Number of transmitted pause frames |

## ICMP Statistics {#icmp-statistics}

Category identifier: `Switch_Cisco_ICMP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| ICMP Messages Received | `Switch_Cisco_icmpInMsgs.0` | Count | Total number of ICMP messages received |
| Errors Received | `Switch_Cisco_icmpInErrors` | Count | Number of ICMP error messages received |
| Destination Unreachable | `Switch_Cisco_icmpInDestUnreachs` | Count | Number of unreachable destination messages |
| Time Exceeded | `Switch_Cisco_icmpInTimeExcds` | Count | Number of time exceeded messages received |
| Redirects Received | `Switch_Cisco_icmpInRedirects` | Count | Number of ICMP redirect messages received |
| Echo Requests Received | `Switch_Cisco_icmpInEchos` | Count | Number of ICMP echo (ping) requests received |
| ICMP Outbound Messages | `Switch_Cisco_icmpOutMsgs.0` | Count | Number of ICMP messages sent |
| Outbound Errors | `Switch_Cisco_icmpOutErrors` | Count | Number of ICMP errors sent |
| Outbound Destination Unreachable | `Switch_Cisco_icmpOutDestUnreachs` | Count | Number of destination unreachable messages sent |
| Outbound Time Exceeded | `Switch_Cisco_icmpOutTimeExcds` | Count | Number of time exceeded messages sent |

## Interface Statistics {#interface-statistics}

Category identifier: `Switch_Cisco_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Operational Status | `Switch_Cisco_ifOperStatus` | Count | Interface actual operational state 1 up – Interface is operational and transmitting data.2 down – Interface is not operational.3 testing – Interface is in test mode.4 unknown – Interface status is unknown.5 dormant – Interface is waiting for an external event to become active.6 notPresent – Interface is missing (e.g. removed or not installed).7 lowerLayerDown – Interface itself is fine but a lower-layer dependency is down. |
| Incoming Bytes | `Switch_Cisco_ifInOctets` | Bytes | Bytes received on the interface |
| Incoming Discards | `Switch_Cisco_ifInDiscards` | Count | Inbound packets dropped due to lack of resources |
| Incoming Errors | `Switch_Cisco_ifInErrors` | Count | Number of inbound errors on the interface |
| Incoming Unknown Protocols | `Switch_Cisco_ifInUnknownProtos` | Count | Packets with unknown protocols received |
| Outgoing Bytes | `Switch_Cisco_ifOutOctets` | Bytes | Bytes transmitted on the interface |
| Outgoing Discards | `Switch_Cisco_ifOutDiscards` | Count | Outbound packets dropped due to congestion |
| Outgoing Errors | `Switch_Cisco_ifOutErrors` | Count | Number of outbound errors on the interface |
| Output Queue Length | `Switch_Cisco_ifOutQLen` | Count | Number of packets in output queue |

## IP Interface Statistics {#ip-interface-statistics}

Category identifier: `Switch_Cisco_IP_Interface_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Packets Received | `Switch_Cisco_ipIfStatsInReceives.ipv4` | Count | Total number of received packets. |
| Incoming Octets | `Switch_Cisco_ipIfStatsInOctets.ipv4` | Bytes | Total number of octets received. |
| Incoming Header Errors | `Switch_Cisco_ipIfStatsInHdrErrors.ipv4` | Count | Packets received with header errors. |
| Incoming No Routes | `Switch_Cisco_ipIfStatsInNoRoutes.ipv4` | Count | Packets received without a route. |
| Incoming Address Errors | `Switch_Cisco_ipIfStatsInAddrErrors.ipv4` | Count | Packets with incorrect destination IP. |
| Incoming Unknown Protocols | `Switch_Cisco_ipIfStatsInUnknownProtos.ipv4` | Count | Packets with unknown protocols. |
| Incoming Truncated Packets | `Switch_Cisco_ipIfStatsInTruncatedPkts.ipv4` | Count | Number of truncated packets received. |
| Reassembly Failures | `Switch_Cisco_ipIfStatsReasmFails.ipv4` | Count | Number of reassembly failures. |
| Incoming Packet Discards | `Switch_Cisco_ipIfStatsInDiscards.ipv4` | Count | Number of discarded incoming packets. |
| Outgoing Packet Requests | `Switch_Cisco_ipIfStatsOutRequests.ipv4` | Count | Number of packets transmitted. |
| Outgoing Packet Discards | `Switch_Cisco_ipIfStatsOutDiscards.ipv4` | Count | Number of outgoing discarded packets |
| Fragmentation Failures | `Switch_Cisco_ipIfStatsOutFragFails.ipv4` | Count | Number of failed fragmentation attempts |
| Outgoing Packet Transmissions | `Switch_Cisco_ipIfStatsOutTransmits.ipv4` | Count | Number of packets successfully transmitted |
| Outgoing Bytes Transmitted | `Switch_Cisco_ipIfStatsOutOctets.ipv4` | Bytes | Number of bytes transmitted |

## IP Statistics {#ip-statistics}

Category identifier: `Switch_Cisco_IP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Switch_Cisco_ipInReceives` | Count | Total packets received |
| Incoming Header Errors | `Switch_Cisco_ipInHdrErrors` | Count | Header errors in received packets |
| Incoming Address Errors | `Switch_Cisco_ipInAddrErrors` | Count | Packets received with incorrect addresses |
| Incoming Unknown Protocols | `Switch_Cisco_ipInUnknownProtos` | Count | Packets with unknown protocols received |
| Incoming Discards | `Switch_Cisco_ipInDiscards` | Count | Packets dropped inbound due to lack of resources |
| Incoming Delivered Packets | `Switch_Cisco_ipInDelivers` | Count | Packets successfully delivered |
| Outgoing Packets | `Switch_Cisco_ipOutRequests` | Count | Total packets sent out |
| Outgoing Discards | `Switch_Cisco_ipOutDiscards` | Count | Packets dropped outbound due to congestion |
| Outgoing No Routes | `Switch_Cisco_ipOutNoRoutes` | Count | Packets dropped due to no route availability |
| Reassembly Failures | `Switch_Cisco_ipReasmFails` | Count | Number of failed reassembly attempts |
| Fragmentation Failures | `Switch_Cisco_ipFragFails` | Count | Number of failed fragmentation attempts |

## IP System Statistics {#ip-system-statistics}

Category identifier: `Switch_Cisco_IP_System_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Incoming Packets | `Switch_Cisco_ipSystemStatsInReceives` | Count | Total incoming IP packets received including errors |
| Incoming Octets | `Switch_Cisco_ipSystemStatsInOctets` | Bytes | Total incoming IP octets received including errors |
| Incoming Header Errors | `Switch_Cisco_ipSystemStatsInHdrErrors` | Count | Incoming packets with header errors |
| Incoming No Routes | `Switch_Cisco_ipSystemStatsInNoRoutes` | Count | Incoming packets with no route found. |
| Incoming Address Errors | `Switch_Cisco_ipSystemStatsInAddrErrors` | Count | Incoming packets with incorrect destination address. |
| Incoming Unknown Protocols | `Switch_Cisco_ipSystemStatsInUnknownProtos` | Count | Incoming packets with unknown protocols. |
| Incoming Truncated Packets | `Switch_Cisco_ipSystemStatsInTruncatedPkts` | Count | Incoming packets that were truncated. |
| Reassembly Failures | `Switch_Cisco_ipSystemStatsReasmFails` | Count | Failed reassembly attempts. |
| Incoming Packet Discards | `Switch_Cisco_ipSystemStatsInDiscards` | Count | Incoming packets discarded. |
| Incoming Packet Delivery | `Switch_Cisco_ipSystemStatsInDelivers` | Count | Packets successfully delivered to higher layers. |
| Outgoing Packet Requests | `Switch_Cisco_ipSystemStatsOutRequests` | Count | Total outgoing packets sent. |
| Outgoing No Routes | `Switch_Cisco_ipSystemStatsOutNoRoutes` | Count | Outgoing packets with no route found. |
| Outgoing Packets Forwarded | `Switch_Cisco_ipSystemStatsOutForwDatagrams` | Count | Outgoing packets forwarded. |
| Outgoing Packet Discards | `Switch_Cisco_ipSystemStatsOutDiscards` | Count | Outgoing packets discarded. |
| Outgoing Fragmentation Failures | `Switch_Cisco_ipSystemStatsOutFragFails` | Count | Outgoing fragmentation failures. |
| Outgoing Packets Transmitted | `Switch_Cisco_ipSystemStatsOutTransmits` | Count | Total outgoing packets transmitted. |
| Outgoing Octets Transmitted | `Switch_Cisco_ipSystemStatsOutOctets` | Bytes | Total outgoing octets transmitted. |

## System Health {#system-health}

Category identifier: `System_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| System Uptime | `Switch_Cisco_sysUpTimeInstance` | Seconds | Time since the last device reboot |

## TCP Statistics {#tcp-statistics}

Category identifier: `Switch_Cisco_TCP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Maximum Supported TCP Connections | `Switch_Cisco_tcpMaxConn` | Count | Maximum number of TCP connections supported |
| Active Connection Opens | `Switch_Cisco_tcpActiveOpens` | Count | Number of active connection opens |
| Passive Connection Opens | `Switch_Cisco_tcpPassiveOpens` | Count | Number of passive connection opens |
| Failed Connection Attempts | `Switch_Cisco_tcpAttemptFails` | Count | Number of failed connection attempts |
| Connection Resets | `Switch_Cisco_tcpEstabResets` | Count | Number of established connection resets |
| Current Established Connections | `Switch_Cisco_tcpCurrEstab` | Count | Number of currently established TCP connections |
| Incoming TCP Segments | `Switch_Cisco_tcpInSegs` | Count | Number of incoming TCP segments |
| Outgoing TCP Segments | `Switch_Cisco_tcpOutSegs` | Count | Number of outgoing TCP segments |
| Retransmitted TCP Segments | `Switch_Cisco_tcpRetransSegs` | Count | Number of retransmitted TCP segments |

## UDP Statistics {#udp-statistics}

Category identifier: `Switch_Cisco_UDP_Statistics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Received UDP Datagrams | `Switch_Cisco_udpInDatagrams` | Count | Number of received UDP datagrams |
| Received Packets with No Port | `Switch_Cisco_udpNoPorts` | Count | Number of received packets with no port |
| Incoming UDP Errors | `Switch_Cisco_udpInErrors` | Count | Number of incoming UDP errors |
| Sent UDP Datagrams | `Switch_Cisco_udpOutDatagrams` | Count | Number of sent UDP datagrams |
