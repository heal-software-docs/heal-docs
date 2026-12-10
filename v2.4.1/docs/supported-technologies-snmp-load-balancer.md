---
title: "SNMP Load Balancer"
description: "SNMP-query monitoring of load balancer performance metrics."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:16.078Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f0fd40e1-f26f-4252-90ec-e95cb213d9e5"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Load Balancer | SNMP-LoadBalancer | V2 |

## Monitoring Strategies for Components {#monitoring-strategies-for-components}

SNMP Load Balancers are monitored using custom scripts executed by HEAL’s Component Agent. These scripts utilize SNMP queries to collect various performance metrics and operational statistics from the load balancers, such as traffic distribution, response times, and error rates.

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| SNMP-LoadBalancer | Hw Temperature Threshold Status CPU1 Get | hwTemperatureThresholdStatusCPU1Get | Get the threshold status of CPU1 warning - if the warning threshold exceeded critical - if the shutdown threshold exceeded | Count |
| SNMP-LoadBalancer | Hw Temperature Threshold Status CPU2 Get | hwTemperatureThresholdStatusCPU2Get | Get the threshold status of CPU2 warning - if the warning threshold exceeded critical - if the shutdown threshold exceeded | Count |
| SNMP-LoadBalancer | slb Enh Stat Virt Service Real Status | slbEnhStatVirtServiceRealStatus | Per Device HTTP Statistics Summary HTTP 2.0 connection count. | Count |
| SNMP-LoadBalancer | hw Fan Status | hwFanStatus | refers to the status of the fans in the hardware and whether they are functioning properly. | Count |
| SNMP-LoadBalancer | Hw Power Supply Status | hwPowerSupplyStatus | refers to the status of the power supply in the hardware and whether it is functioning properly. | Count |
| SNMP-LoadBalancer | Sp Stats Cpu Util 64 Seconds | spStatsCpuUtil64Seconds | CPU utilization statistics for 64 seconds. | Count |
| SNMP-LoadBalancer | Mp Cpu Stats Util 64 Seconds | mpCpuStatsUtil64Seconds | Per Device HTTP Statistics Summary HTTP 2.0 connection count. | Count |
| SNMP-LoadBalancer | Slb Stat Enh RServer Failures | slbStatEnhRServerFailures | The total number of times that the real server is claimed down. | Count |

## Related documentation {#related-documentation}

-   [Prerequisites and installation](prereq-snmp-devices.md)
-   [Supported technology](supported-technologies-snmp-load-balancer.md)
