---
title: "Radware Alteon — Prerequisites"
description: "Accounts, REST API access and ports for Radware Alteon."
reading_time: 5
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:51.602Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2ee7c2a3-179a-4512-ba85-66e4b2ff0eb5"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

HEAL monitors Radware Alteon application delivery controllers: hardware health and uptime; virtual servers, virtual services and real servers (status, sessions, failures, response and round-trip times); HTTP/1.0, HTTP/1.1 and HTTP/2 requests and connections; SSL/TLS handshakes and certificate checks; compression, caching and AppShape++ statistics; and errors and discards on the physical ports. This shows whether a slowdown or failure starts at the load balancer, at a real server, or behind it.

## Supported versions {#supported-versions}

Radware Alteon appliances, Alteon VA and Alteon vADC instances with REST API access. HEAL also has KPI sets for Alteon vADC (64 KPIs) and Alteon VA (21 KPIs).

## How HEAL collects the data {#how-heal-collects-the-data}

The Component Agent, installed on a HEAL server, polls the Alteon REST API over HTTPS at every collection interval. It reads the statistics of the device, its virtual servers, virtual services and real servers, and sends them to HEAL as KPIs.

As an alternative, the agent polls the device over SNMP v2c (8 KPIs: hardware status, CPU, and real server status and failures).

## Prerequisites {#prerequisites}

-   The devices in scope: name, management IP address, form factor (appliance, VA or vADC) and software version, and the virtual services and real server groups to monitor.
-   REST API access enabled on the management interface.
-   The user name and password of a read-only account for HEAL.
-   The port of the Alteon REST API, open from the HEAL server to each management IP address: 443/TCP by default, or the port set on your device.
-   For SNMP collection: a read-only SNMP v2c community, and 161/UDP from the HEAL server.
-   If the device uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.

## Setup {#setup}

1.  Create the read-only account on each device.
2.  Open the port from the HEAL server to each device.
3.  In HEAL Control Center, add each device as a component instance (Radware Rest) with its address, port, user name and password.
4.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
5.  Install the agent on the HEAL server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Remote Data Collection from Component Agent](ca-guide-remote-data-collection-from-component-agent.md).
6.  Check that the KPIs appear in HEAL, then set thresholds, for example for real servers that are down, failures and response time.

**Note:** If Control Center does not list the component, ask your HEAL team to add it. They also provide the collection script, if the agent needs one.

## KPIs collected {#kpis-collected}

KPIs collected through the REST API (72):

### Hardware and system (5) {#hardware-and-system-5}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Temperature Status | `RadwareRest_hwTemperatureStatus` | Count | Temperature status of the device. |
| Power Supply Status | `RadwareRest_hwPowerSupplyStatus` | Count | Status of the power supplies. |
| Fan Status | `RadwareRest_hwFanStatus` | Count | Status of the fans. |
| System UpTime | `RadwareRest_sysUpTime` | Count | Time since the device last started. |
| Uptime | `Radware_Uptime_Seconds` | Seconds | Total uptime of the device, in seconds. |

### Virtual servers (7) {#virtual-servers-7}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `RadwareRest_slbStatEnhVServerCurrSessions` | Count | Sessions currently open on the virtual server. |
| Total Sessions | `RadwareRest_slbStatEnhVServerTotalSessions` | Count | Sessions handled by the virtual server since the counters were last reset. |
| Highest Sessions | `RadwareRest_slbStatEnhVServerHighestSessions` | Count | Highest number of concurrent sessions on the virtual server. |
| Sessions Per Second | `RadwareRest_slbStatEnhVServerSessionsPerSec` | Count | New sessions per second on the virtual server. |
| Server Bytes Per Sec | `RadwareRest_slbStatEnhVServerOctetsPerSec` | Count | Traffic through the virtual server, in bytes per second. |
| Current Persistent Sessions | `RadwareRest_CurrPSessions` | Count | Persistent sessions currently handled by the virtual server. |
| Total Persistent Sessions | `RadwareRest_TotalPSessions` | Count | Persistent sessions handled by the virtual server in total. |

### Virtual services (15) {#virtual-services-15}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `RadwareRest_SlbCurCfgEnhVirtServicesCurrSessions` | Count | Sessions currently open on the virtual service. |
| Total Sessions | `RadwareRest_SlbCurCfgEnhVirtServicesTotalSessions` | Count | Sessions handled by the virtual service since the counters were last reset. |
| Highest Sessions | `RadwareRest_SlbCurCfgEnhVirtServicesHighestSessions` | Count | Highest number of concurrent sessions on the virtual service. |
| Sessions Per Second | `RadwareRest_SlbCurCfgEnhVirtServicesSessionsPerSec` | Count | New sessions per second on the virtual service. |
| Server Bytes Per Sec | `RadwareRest_SlbCurCfgEnhVirtServicesOctetsPerSec` | Count | Traffic through the virtual service, in bytes per second. |
| App Response | `RadwareRest_SlbCurCfgEnhVirtServicesAppResponse` | Count | Application response time measured by the load balancer. |
| Response Time | `RadwareRest_ResponseTime` | Count | Average response time of the virtual service. |
| Client | `RadwareRest_ClientRtt` | Milliseconds | Round-trip time on the client side. |
| Server | `RadwareRest_ServerRtt` | Milliseconds | Round-trip time on the server side. |
| Status | `RadwareRest_Status` | Count | Operational status of the virtual service. |
| RST Sessions | `RadwareRest_RSTSessions` | Count | Sessions closed with a TCP reset. |
| Clients Sending Connection | `RadwareRest_CliUseKeepAlive` | Count | Clients that send Connection: Keep-Alive to the virtual service. |
| HTTP To HTTPS Redirect | `RadwareRest_HttpToHTTPSRedir` | Count | HTTP redirect location headers rewritten from HTTP to HTTPS. |
| Average Number of Requests | `RadwareRest_AvgNumReqPerConn` | Count | Average number of requests per client connection. |
| Transactions Rate | `RadwareRest_TransRate` | Count | Transaction rate of the virtual service. |

### Real servers (8) {#real-servers-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Current Sessions | `RadwareRest_slbStatEnhRServerCurrSessions` | Count | Sessions currently open on the real server. |
| Total Sessions | `RadwareRest_slbStatEnhRServerTotalSessions` | Count | Sessions handled by the real server since the counters were last reset. |
| Highest Sessions | `RadwareRest_slbStatEnhRServerHighestSessions` | Count | Highest number of concurrent sessions on the real server. |
| Real Server Status | `RadwareRest_SlbOperEnhRealServerStatus` | Count | Status of each real server (up or down). |
| RST Sessions | `RadwareRest_SlbEnhStatVirtServiceTableRSTSessions` | Count | Sessions closed with a TCP reset. |
| Client Rtt | `RadwareRest_SlbEnhStatVirtServiceTableClientRtt` | Count | Round-trip time on the client side. |
| Server Rtt | `RadwareRest_SlbEnhStatVirtServiceTableServerRtt` | Count | Round-trip time on the server side. |
| Server Failures | `RadwareRest_SlbStatEnhRServerTable_Failures` | Count | Times the real server was marked down. |

### HTTP (9) {#http-9}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Request | `RadwareRest_httpStatSummHTTP10RequestCount` | Count | HTTP/1.0 requests. |
| Connection Peak | `RadwareRest_httpStatSummHTTP10ConnectionPeak` | Count | Peak number of concurrent HTTP/1.0 connections. |
| Connection | `RadwareRest_httpStatSummHTTP10ConnectionCount` | Count | HTTP/1.0 connections. |
| Request | `RadwareRest_httpStatSummHTTP11RequestCount` | Count | HTTP/1.1 requests. |
| Connection Peak | `RadwareRest_httpStatSummHTTP11ConnectionPeak` | Count | Peak number of concurrent HTTP/1.1 connections. |
| Connection | `RadwareRest_httpStatSummHTTP11ConnectionCount` | Count | HTTP/1.1 connections. |
| Request | `RadwareRest_httpStatSummHTTP20RequestCount` | Count | HTTP/2 requests. |
| Connection Peak | `RadwareRest_httpStatSummHTTP20ConnectionPeak` | Count | Peak number of concurrent HTTP/2 connections. |
| Connection | `RadwareRest_httpStatSummHTTP20ConnectionCount` | Count | HTTP/2 connections. |

### SSL/TLS (15) {#ssl-tls-15}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| New HandShake | `RadwareRest_NewhandShake` | Count | New (full) SSL/TLS handshakes. |
| Reused HandShake | `RadwareRest_ReusedhandShake` | Count | SSL/TLS handshakes that reused an existing session. |
| Perc Reused HandShake | `RadwareRest_PercReusedhandShake` | Count | Reused handshakes as a percentage of all handshakes. |
| Rejected HandShake | `RadwareRest_RejectedHandShake` | Count | SSL/TLS handshakes rejected. |
| Rejected Certificates | `RadwareRest_RejectedCertificates` | Count | Certificates rejected. |
| Expired Certificates | `RadwareRest_ExpiredCertificates` | Count | Expired certificates seen. |
| Untrusted Certificates | `RadwareRest_UntrustedCertificates` | Count | Certificates from issuers that are not trusted. |
| Certificate Hostname Mismatches | `RadwareRest_CertificateHostnameMismatches` | Count | Certificates whose host name did not match the server. |
| New HandShake | `RadwareRest_BeNewhandShake` | Count | New (full) SSL/TLS handshakes with the real servers (back end). |
| Reused HandShake | `RadwareRest_BeReusedhandShake` | Count | Back-end handshakes that reused an existing session. |
| Perc Reused HandShake | `RadwareRest_BePercReusedhandShake` | Count | Reused back-end handshakes as a percentage of all back-end handshakes. |
| Rejected HandShake | `RadwareRest_BeRejectedHandShake` | Count | Back-end SSL/TLS handshakes rejected. |
| Rejected Certificates | `RadwareRest_FeRejectedCertificates` | Count | Certificates rejected on the client side (front end). |
| Expired Certificates | `RadwareRest_FeExpiredCertificates` | Count | Expired certificates seen on the client side (front end). |
| Untrusted Certificates | `RadwareRest_FeUntrustedCertificates` | Count | Untrusted certificates seen on the client side (front end). |

### Compression and caching (6) {#compression-and-caching-6}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| UnComprTputKb | `RadwareRest_UnComprTputKb` | Count | Uncompressed throughput, in kilobytes. |
| ComprTputKb | `RadwareRest_ComprTputKb` | Count | Compressed throughput, in kilobytes. |
| Avg Comp Ratio | `RadwareRest_AvgCompRatio` | Count | Average compression ratio. |
| Thrput Comp Ratio | `RadwareRest_ThrputCompRatio` | Count | Compression ratio of the throughput. |
| Stat Per Serv Hit Perc | `RadwareRest_StatPerServHitPerc` | Count | Cache hit percentage of the service. |
| Stat Per Serv Rate | `RadwareRest_StatPerServServRate` | Count | Request rate of the service. |

### AppShape++ (3) {#appshape-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Activations | `RadwareRest_Activations` | Count | Activations recorded by the AppShape++ statistics. |
| Failures | `RadwareRest_Failures` | Count | Failures recorded by the AppShape++ statistics. |
| Aborts | `RadwareRest_Aborts` | Count | Aborts recorded by the AppShape++ statistics. |

### Physical ports (4) {#physical-ports-4}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Packets If Out Discards | `RadwareRest_PhyIfOutDiscards` | Count | Outbound packets discarded although no error was detected, for example to free buffer space. |
| Packets If Out Errors | `RadwareRest_PhyIfOutErrors` | Count | Outbound packets that could not be sent because of errors. |
| Packets If Out Queue Length | `RadwareRest_PhyIfOutQLen` | Count | Length of the output packet queue, in packets. |
| Packets If In Errors | `RadwareRest_PhyIfInErrors` | Count | Inbound packets with errors that prevented their delivery. |

### KPIs collected over SNMP (8) {#kpis-collected-over-snmp-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hw Temperature Threshold Status CPU1 Get | `hwTemperatureThresholdStatusCPU1Get` | Count | Temperature threshold status of CPU 1: warning when the warning threshold is exceeded, critical when the shutdown threshold is exceeded. |
| Hw Temperature Threshold Status CPU2 Get | `hwTemperatureThresholdStatusCPU2Get` | Count | Temperature threshold status of CPU 2: warning when the warning threshold is exceeded, critical when the shutdown threshold is exceeded. |
| slb Enh Stat Virt Service Real Status | `slbEnhStatVirtServiceRealStatus` | Count | Status of the real servers behind each virtual service. |
| hw Fan Status | `hwFanStatus` | Count | Status of the fans. |
| Hw Power Supply Status | `hwPowerSupplyStatus` | Count | Status of the power supply. |
| Sp Stats Cpu Util 64 Seconds | `spStatsCpuUtil64Seconds` | Count | CPU use of the switch processors (SP), averaged over 64 seconds. |
| Mp Cpu Stats Util 64 Seconds | `mpCpuStatsUtil64Seconds` | Count | CPU use of the management processor (MP), averaged over 64 seconds. |
| Slb Stat Enh RServer Failures | `slbStatEnhRServerFailures` | Count | Times a real server was marked down. |

## See also {#see-also}

-   [Radware Rest](kpi-radware-rest.md)
-   [SNMP Load Balancer](supported-technologies-snmp-load-balancer.md)
-   [vADC KPI reference](csv-kpi-reference-vadc.md)
-   [VA KPI reference](csv-kpi-reference-va.md)
-   [SNMP Devices — Prerequisites](prereq-snmp-devices.md)
