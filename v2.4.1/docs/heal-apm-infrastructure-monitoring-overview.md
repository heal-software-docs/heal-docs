---
title: "Infrastructure Monitoring Overview"
description: "How HEAL monitors hosts, databases, network devices, TCP services, and container platforms."
reading_time: 2
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.770Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9688073b-2762-4144-9604-fb11b2ee506c"
---

Applications are only as healthy as the infrastructure they run on. HEAL monitors that entire foundation — physical and virtual hosts, databases, network devices, TCP services, and container platforms — and correlates infrastructure signals with the application-level metrics collected by HEAL agents. When a service slows down, HEAL can tell you whether the cause is the code, the database behind it, or the host it runs on.

This page summarizes each infrastructure monitoring capability and points you to the detailed setup and reference guides for each area.

## Capabilities {#capabilities}

| Feature | Description |
| --- | --- |
| **Host/VM Monitoring** | CPU, Memory, Disk, Network, Process metrics |
| **Database Monitoring** | Database performance and health metrics |
| **Network Device Monitoring (SNMP)** | Monitor routers, switches, and other SNMP-enabled devices |
| **TCP Server Monitoring** | Monitor TCP service availability and response |
| **Container Monitoring** | OpenShift/Kubernetes pod-level and Docker host-level monitoring |

## Host Monitoring {#host-monitoring}

The HEAL host agent collects the core operating-system KPIs on every monitored server or VM — CPU, memory, disk, network, and per-process metrics. These host KPIs form the baseline layer of every HEAL deployment: application services are mapped to the hosts they run on, so host-level anomalies surface directly against the services they affect.

For the full list of host and OS KPIs that HEAL collects, see the KPI Reference. Agent installation is covered in the [HEAL Agent Installation Guide](heal-agent-installation-guide/index.md).

## Database Monitoring {#database-monitoring}

HEAL monitors database performance and health, providing visibility into query performance, connection pools, and resource utilization. Database instances are monitored as components of the services that depend on them, so a slow query or exhausted connection pool shows up in the context of the transactions it degrades.

Before onboarding a database instance, review the [Database Server Prerequisites](database-server-prerequisites/index.md) for the monitoring user and permissions each database type requires. The database KPIs HEAL collects are listed in the KPI Reference, and the supported database versions are listed under [Supported Technologies](supported-technologies/index.md).

## Network Device Monitoring (SNMP) {#network-device-monitoring-snmp}

HEAL monitors network devices such as routers, switches, firewalls, and load balancers using the SNMP protocol. Interface utilization, errors, and device availability are collected as KPIs, so network-layer degradation is visible alongside the hosts and services that sit behind those devices.

For supported SNMP versions, device onboarding, and trap configuration, see the [SNMP Configuration Guide](snmp-configuration-guide.md).

## TCP Server Monitoring {#tcp-server-monitoring}

HEAL monitors TCP service availability by checking connectivity to specified TCP ports on target servers. This is a lightweight way to watch services that do not speak HTTP — database listeners, message brokers, or custom socket services — and alert the moment a port stops accepting connections.

The availability and response KPIs produced by these checks are documented in [KPI Metrics Exported](na-guide-kpi-metrics-exported.md).

## Container Monitoring {#container-monitoring}

HEAL monitors containerized workloads at both the orchestration and host level. For cluster environments, HEAL provides pod-level visibility on OpenShift and Kubernetes — see [OpenShift / Kubernetes Monitoring](heal-apm-openshift-kubernetes.md). For standalone Docker hosts, containers can be monitored from the host agent as described in [Monitoring Docker Containers at the Host Level](monitoring-docker-container-at-host-level.md).
