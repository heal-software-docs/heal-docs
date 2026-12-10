---
title: "OpenShift & Kubernetes Monitoring Overview"
description: "What HEAL monitors inside OpenShift and Kubernetes clusters."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.027Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "62c02d1f-cb6f-4a44-b0f1-cb341197b120"
---

HEAL provides comprehensive monitoring for containerized workloads running on OpenShift and Kubernetes platforms, covering topology synchronization, workload monitoring, behavior monitoring, and log monitoring.

This page covers the supported and configured scope that HEAL monitors inside a cluster and how authorized telemetry flows from the cluster to the HEAL platform.

## Monitoring Capabilities {#monitoring-capabilities}

| Capability | Description |
| --- | --- |
| **Topology Synchronization** | Automatically discovers and maps the cluster topology — namespaces, deployments, pods, services, and nodes |
| **Workload Monitoring** | Tracks resource usage (CPU, memory) for pods, containers, and nodes |
| **Behavior Monitoring** | Monitors application behavior within containers — JVM metrics, transaction traces, response times |
| **Log Monitoring** | Collects and analyzes container logs via Fluentd integration |

## Architecture {#architecture}

HEAL uses multiple data collection methods within the cluster. In-cluster agents — OpenTelemetry (OTEL) agents for traces and metrics, Fluentd for logs, and Prometheus for cluster metrics — send telemetry through an HAProxy load balancer to the HEAL platform's collection pipeline:

OpenShift / Kubernetes Cluster OTEL Agents traces &amp; metrics Fluentd container logs Prometheus cluster metrics HAProxy collector entry point HEAL Platform

### Cluster Components Monitored {#cluster-components-monitored}

| Component | What It Provides |
| --- | --- |
| **Istio** | Service mesh observability — traffic management, security, and telemetry data. Monitored for metrics, traces, and logs. |
| **Prometheus** | Monitoring system and time series database within the cluster for collecting metrics. HEAL pulls metrics using Prometheus APIs. |
| **Fluentd** | Log collector that gathers log data from pods and forwards it to the HEAL log pipeline (Logstash) for processing. |
| **OpenTelemetry (OTEL) Agents** | Collect metrics and traces from applications running within the cluster. |

## Kubernetes API Integration {#kubernetes-api-integration}

HEAL connects to the **Kubernetes API Server** to discover and monitor cluster resources:

| Resource | What's Monitored |
| --- | --- |
| **Namespaces** | Resource quotas, limits, active workloads |
| **Deployments** | Replica count, rollout status, available/unavailable pods |
| **Pods** | CPU/memory usage, restart count, status (Running/Pending/Failed) |
| **Nodes** | Node health, allocatable resources, conditions |
| **Services** | Endpoints, load balancing, connectivity |
| **Events** | Kubernetes events (pod scheduling, restarts, OOM kills) |

## Workload Monitoring {#workload-monitoring}

### Pod-Level Metrics {#pod-level-metrics}

| Metric | Description |
| --- | --- |
| CPU usage | CPU consumed by each pod/container |
| Memory usage | Memory consumed by each pod/container |
| Restart count | Number of container restarts |
| Pod status | Running, Pending, Succeeded, Failed, Unknown |
| Network I/O | Bytes sent/received per pod |

### Node-Level Metrics {#node-level-metrics}

| Metric | Description |
| --- | --- |
| Node CPU utilization | Total CPU usage across pods included in the configured collection scope on the node |
| Node memory utilization | Total memory usage across pods included in the configured collection scope on the node |
| Pod capacity | Number of pods running vs allocatable |
| Disk pressure | Disk space availability on the node |
| Node conditions | Ready, MemoryPressure, DiskPressure, PIDPressure |

## Behavior Monitoring {#behavior-monitoring}

For supported applications running inside containers, HEAL can provide the telemetry enabled by the configured agents, permissions, and collection scope:

-   **JVM metrics** — heap usage, GC pauses, thread count (for Java applications)
-   **Transaction traces** — distributed tracing across containerized microservices
-   **ConfigWatch** — configuration drift detection for containerized app configs
-   **Log analysis** — application-specific log monitoring within containers

## Container Log Monitoring {#container-log-monitoring}

Fluentd collects container logs (stdout/stderr) and forwards them through the HEAL log pipeline:

1.  **Fluentd** runs as a DaemonSet on each configured node within the approved monitoring scope
2.  Collects authorized logs from configured pods on those nodes
3.  Forwards logs via HAProxy to Logstash
4.  Logstash processes and stores in OpenSearch
5.  Logs are searchable via Grafana / OpenSearch Dashboards

See [Log Monitoring](heal-apm-log-monitoring.md) for details on the log pipeline architecture.

## Viewing in the HEAL UI {#viewing-in-the-heal-ui}

1.  Open the HEAL UI
2.  Navigate to your **Application** &gt; **Service**
3.  The Health Summary shows container instances alongside VM instances
4.  Click on a container instance to see:
    -   **Workload** tab — CPU, memory, request metrics
    -   **Behavior** tabs — JVM metrics, ConfigWatch, component-level KPIs
5.  The [Service Dependency Map](heal-apm-service-dependency-map.md) includes containerized services in the topology

For agent and platform deployment options, use [OpenShift &amp; Kubernetes Monitoring Deployment Options](heal-apm-deploying-openshift-kubernetes-monitoring.md).
