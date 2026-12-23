---
title: "Brocade SAN Switch — Prerequisites"
description: "Accounts, REST API access and ports for Brocade SAN switches."
reading_time: 4
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:44:52.078Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "cb449042-3f00-49d6-a7f7-bbb6a5161bf4"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

HEAL monitors Brocade Fibre Channel SAN switches at switch and port level. For the switch: health from the MAPS policy report (overall, power supplies, fans and temperature sensors), CPU, memory and flash use, firmware version, error log and MAPS alerts. For every port: its state, speed, traffic, errors and SFP optics (temperature, and transmit and receive power). Port errors and optics trends help to find failing cables and SFPs before they affect storage access.

## Supported versions {#supported-versions}

Brocade Fibre Channel switches. REST API collection needs Fabric OS 8.2.2 or later. Switches on earlier releases are monitored through the command line, with fewer KPIs.

## How HEAL collects the data {#how-heal-collects-the-data}

The Component Agent, installed on a HEAL server, polls the Fabric OS REST API of each switch over HTTPS at every collection interval. It converts the responses to KPIs (one instance per port and per SFP) and sends them to HEAL. Counters such as CRC errors and frames are reported as the change per interval.

The REST API gives the KPIs whose identifiers start with `SAN_`. The other seven switch KPIs (port status, event status and memory) come from the Brocade command line, which the agent reads over SSH.

## Prerequisites {#prerequisites}

-   The switches in scope: name, management IP address, model and Fabric OS version.
-   The REST API and HTTPS enabled on each switch, with a valid certificate on the switch. Your SAN administrator can confirm this.
-   The user name and password of a read-only account for HEAL on each switch, for example with the Fabric OS `user` role.
-   The port of the REST API, open from the HEAL server to each management IP address: 443/TCP by default.
-   For command-line collection: SSH (22/TCP) from the HEAL server to each management IP address.
-   If the device uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.

To check the account and the network path, run this command from the HEAL server and enter the password when asked. The response lists the ports of the switch.

```bash
curl -u <user name> -H "Accept: application/yang-data+json" \
  https://<switch>/rest/running/brocade-interface/fibrechannel
```

If the certificate comes from a private certificate authority, add `--cacert <CA certificate file>`.

## Setup {#setup}

1.  Create the read-only account on each switch.
2.  Open the port from the HEAL server to each switch, then run the check above.
3.  In HEAL Control Center, add two component instances for each switch, with its address, port, user name and password: Brocade SAN Switch for the switch KPIs (version `SAN_Switch` for the REST API), and Brocade SAN Port for the port KPIs.
4.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
5.  Install the agent on the HEAL server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Remote Data Collection from Component Agent](ca-guide-remote-data-collection-from-component-agent.md).
6.  Check that the switch and port KPIs appear in HEAL, then set thresholds, for example for switch health, ports that are not online, CRC errors and SFP temperature.

**Note:** If Control Center does not list the component, ask your HEAL team to add it. They also provide the collection script, if the agent needs one.

## KPIs collected {#kpis-collected}

Brocade SAN Switch (17 KPIs) and Brocade SAN Port (14 KPIs):

### Switch health (4) {#switch-health-4}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Switch Health | `SAN_SWITCH_HEALTH` | Status | Overall health of the switch, from the MAPS policy report. Expected value: healthy. |
| Power Supply Health | `SAN_POWER_SUPPLY_HEALTH` | Status | Health of the power supplies. Expected value: healthy. |
| Fan Health | `SAN_FAN_HEALTH` | Status | Health of the fans. Expected value: healthy. |
| Temperature Sensor Health | `SAN_TEMPERATURE_SENSOR_HEALTH` | Status | Health of the temperature sensors. Expected value: healthy. |

### Switch resources (3) {#switch-resources-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Utilization | `SAN_CPU_UTIL` | Percentage | CPU use of the switch, as a percentage. |
| Memory Utilization | `SAN_MEMORY_UTIL` | Percentage | Memory use of the switch, as a percentage. |
| Flash Utilization | `SAN_FLASH_UTIL` | Percentage | Flash storage use of the switch, as a percentage. |

### Switch memory (5) {#switch-memory-5}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Memory | `TOTAL_MEMORY` | Megabytes | Total memory of the switch. |
| Used Memory | `USED_MEMORY` | Megabytes | Memory in use on the switch. |
| Free Memory | `FREE_MEMORY` | Megabytes | Memory available on the switch. |
| Used Memory Percentage | `USED_MEMORY_PERCENTAGE` | Percentage | Memory in use, as a percentage of total memory. |
| Cache Memory | `CACHE_MEMORY` | Megabytes | Memory used for cache on the switch. |

### Switch ports and events (2) {#switch-ports-and-events-2}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Port Status | `PORT_STATUS` | Count | Status of the switch ports, as reported by the switch. |
| Event Status | `EVENT_STATUS` | Count | Status of the events reported by the switch. |

### Firmware, error log and MAPS alerts (3) {#firmware-error-log-and-maps-alerts-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Firmware Version | `SAN_FIRMWARE_VERSION` | Text | Fabric OS version running on the switch. A change in value means that the firmware was upgraded. |
| Error Log | `SAN_ERROR_LOG` | Text | Entries of the switch error log, by severity level, with the message text. |
| MAPS Alert | `SAN_MAPS_ALERT` | Count | MAPS dashboard rule alerts, by rule name: how often each rule was triggered in the interval, with the affected ports. |

### Port availability (1) {#port-availability-1}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Port Operational Status | `SAN_PORT_OPERATIONAL_STATUS` | Status | Physical state of the port. Expected value: online. |

### Port properties (2) {#port-properties-2}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Port Speed | `SAN_PORT_SPEED` | Bits per second | Negotiated speed of the port. |
| Port Type | `SAN_PORT_TYPE` | Count | Port type, for example F-port or E-port. |

### Port statistics (8) {#port-statistics-8}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CRC Errors | `SAN_PORT_CRC_ERRORS` | Count | Frames received with CRC errors, as the change per interval. |
| Link Failures | `SAN_PORT_LINK_FAILURES` | Count | Link failures on the port, as the change per interval. |
| Loss of Sync | `SAN_PORT_LOSS_OF_SYNC` | Count | Loss-of-synchronisation events on the port, as the change per interval. |
| Loss of Signal | `SAN_PORT_LOSS_OF_SIGNAL` | Count | Loss-of-signal events on the port, as the change per interval. |
| In Frames | `SAN_PORT_IN_FRAMES` | Frames | Frames received on the port, as the change per interval. |
| Out Frames | `SAN_PORT_OUT_FRAMES` | Frames | Frames sent on the port, as the change per interval. |
| In Octets | `SAN_PORT_IN_OCTETS` | Octets | Bytes received on the port, as the change per interval. |
| Out Octets | `SAN_PORT_OUT_OCTETS` | Octets | Bytes sent on the port, as the change per interval. |

### SFP media (3) {#sfp-media-3}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| SFP Temperature | `SAN_SFP_TEMPERATURE` | Celsius | Temperature of the SFP module. One instance per SFP. |
| SFP TX Power | `SAN_SFP_TX_POWER` | Microwatts | Transmit power of the SFP module. One instance per SFP. |
| SFP RX Power | `SAN_SFP_RX_POWER` | Microwatts | Receive power of the SFP module. One instance per SFP. |

## See also {#see-also}

-   [Brocade SAN Switch](supported-technologies-brocade-san-switch.md)
-   [Brocade SAN Port KPI reference](csv-kpi-reference-brocade-san-port.md)
