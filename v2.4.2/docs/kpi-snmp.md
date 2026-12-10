---
title: "SNMP"
description: "SNMP support and the KPIs HEAL collects for it."
reading_time: 1
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.387Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "00cb363c-108a-4cad-a475-85f65da19820"
---

KPIs HEAL collects for SNMP devices, as shown in Service Details.

| VERSION | KPI\_NAME | KPI\_DESCRIPTION | UNITS |
| --- | --- | --- | --- |
| SNMPv1, SNMPv2c, SNMPv3 | URL Status | Check URL availability. | Count |
| SNMPv1, SNMPv2c, SNMPv3 | Receives (In) | The total number of input datagrams received from interfaces, including those received in error | Count |
|  | Header Errors | The number of input datagrams discarded due to errors in their IP headers, including badchecksums version number mismatch, other format errors, time-to-live exceeded, errors discovered in processing their IP options, etc. | Count |
|  | Address Errors | The number of input datagrams discarded becausethe IP address in their IP headers destination field was not a valid address to be received atthis entity | Count |
|  | Discards (IN) | The number of input IP datagrams for which no problems were encountered to prevent their continued processing, but which were discarded | Count |
|  | Delivers (IN) | The total number of input datagrams successfully delivered to IP user-protocols (including ICMP) Core | Count |
|  | Requests(OUT) | The total number of IP datagrams which local IP user-protocols (including ICMP) supplied to IP in requests for transmission | Count |
|  | Discards(OUT) | The number of output IP datagrams for which no problem was encountered to prevent their transmission to their destination, but which were discarded | Count |
|  | Res Cpu Usage | CPU utilization percentage on Citrix ADC | Count |
|  | Res Mem Usage | Percentage of memory utilization | Count |
|  | Num CPUs | The number of active CPUs. | Count |
|  | Mem Size MB | 'Total amount of system memory, in megabytes' | Count |
|  | Ns CPU usage | CPU utilization percentage. | Count |
|  | Tcp Tot Server Conn Closed | Total number of closed server connections | Count |
|  | Tcp Active Server Conn | Connections to a server currently responding to requests. | Count |
|  | Free Conn Estd | Number of established and active connections freed | Count |
|  | If Throughput | Interface throughput in Mbps | Count |
|  | Tot Memory | current memory usage | Count |
