---
title: "Kubernetes Cluster KPI reference"
description: "KPI names, identifiers, units and descriptions for Kubernetes Cluster in the HEAL component inventory."
reading_time: 4
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.633Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "154c3f24-f589-4ad3-b44f-734b7394f000"
---

Component key: `Kubernetes Cluster`. Inventory type: Host.

See also: [OpenShift &amp; Kubernetes Monitoring Overview](heal-apm-openshift-kubernetes.md).

## Certificate {#certificate}

Category identifier: `Certificate_Exp`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Certificate Expiry Days | `CERTIFICATE_EXPIRY_DAYS` | Count | Indicates the number of days remaining until the server certificate expires. |

## Cluster Events {#cluster-events}

Category identifier: `KUBE_Cluster_Events`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| crashloop backoff pod count | `kube_crashloop_backoff_pod_count` | Count | crashloop backoff pod count |
| image pull backoff pod count | `kube_image_pull_backoff_pod_count` | Count | image pull backoff pod count |
| create container config error pod count | `kube_create_container_config_error_pod_count` | Count | create container config error pod count |
| completed pod count | `kube_completed_pod_count` | Count | completed pod count |
| error terminated pod count | `kube_error_terminated_pod_count` | Count | error terminated pod count |
| pending pod count | `kube_pending_pod_count` | Count | pending pod count |
| failed pod count | `kube_failed_pod_count` | Count | failed pod count |
| running pod count | `kube_running_pod_count` | Count | running pod count |
| succeeded pod count | `kube_succeeded_pod_count` | Count | succeeded pod count |
| Active jobs | `kube_job_status_active` | Count | kube Active jobs. |
| Failed jobs | `kube_job_status_failed` | Count | kube Failed jobs. |

## Cluster Operator {#cluster-operator}

Category identifier: `kube_cluster_operator`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Cluster Operator Conditions | `kube_cluster_operator_conditions` | Count | Kubernetes Cluster Operator Conditions |
| Cluster Operator Conditions Unavailable | `kube_cluster_operator_conditions_unavailable` | Count | Kubernetes Cluster Operator Conditions Unavailable |

## CPU {#cpu}

Category identifier: `Kube_CPU_Util`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Util | `Kube_CPU_Util` | Percentage | Cluster Level CPU utilization |

## Daemonset {#daemonset}

Category identifier: `Kube_DaemonSet`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| DaemonSet Available Pods | `kube_daemonset_status_number_available` | Count | This metric provides the number of available pods for each DaemonSet in the Kubernetes cluster. A pod is considered available if it is running and ready to handle requests. |
| DaemonSet Ready Pods | `kube_daemonset_status_number_ready` | Count | This metric tracks the number of ready pods for each DaemonSet. A pod is considered "ready" if it has passed its readiness probes and is ready to serve traffic. |
| DaemonSet Desired Scheduled Pods | `kube_daemonset_status_desired_number_scheduled` | Count | This metric shows the desired number of scheduled pods for each DaemonSet, which represents how many pods Kubernetes aims to have running on the nodes. Typically, DaemonSets schedule one pod per node, but this can vary depending on the configuration. |
| Kube DaemonSet Not Scheduled | `kube_daemonset_not_scheduled` | Count | DaemonSets not scheduled on nodes. |
| Kube DaemonSet MisScheduled | `kube_daemonset_mis_scheduled` | Count | DaemonSets scheduled incorrectly. |

## Deployment {#deployment}

Category identifier: `Kube_Deployment`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number Of Deployments | `Kube_Number_Of_Deployment` | Count | Number of deployments in cluster |
| Replica Per Deployment | `Kube_Replica_Per_Deployment` | Count | Number of replicas per deployment |
| Container Restart Per deployment | `Kube_Container_Restart_Per_deployment` | Count | Number of time the containers was restarted per deployment |
| Replicas Ready Per Deployment | `Kube_Replica_Status_Ready_Per_Deployment` | Count | Number of replicas with status ready per deployment |
| Desired Replicas Per Deployment | `Kube_Desired_Replicas_Per_Deployment` | Count | Number of desired replicas per deployment. |
| Unavailable Replicas Per Deployment | `Kube_Unavailable_replicas_Per_Deployment` | Count | Number of replicas with status unavailable per deployment |
| Available Replicas Per deployment | `Kube_Available_Replicas_Per_Deployment` | Count | Number of replicas with status available per deployment |
| Pods Per Deployment | `Kube_Pods_Per_Deployment` | Count | Number of pods per deploymnet |
| Kube Client Errors | `kube_client_errors` | Count | Errors encountered by kube clients. |
| Kube Persistent Volume Filling Up | `kube_pv_filling_up` | Percentage | Persistent volumes nearing capacity. |
| Kube Persistent Volume Inodes Filling Up | `kube_pv_inodes_filling_up` | Percentage | Inode usage nearing capacity. |
| Kube Persistent Volume Errors | `kube_pv_errors` | Count | Errors encountered in PV operations. |
| Kube Container Waiting | `kube_container_waiting` | Count | Containers stuck in waiting state. |
| Kubernetes Job Failure | `kubernetes_job_failure` | Count | Count of failed Kubernetes jobs. |
| Kube Node Unreachable | `kube_node_unreachable` | Count | Nodes in unreachable state. |
| Kube Node Readiness Flapping | `kube_node_readiness_flapping` | Count | Nodes frequently changing readiness. |

## Disk {#disk}

Category identifier: `Kube_Cluster_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk IO Read | `SYSTEM_DISK_IO_READ` | Kilobytes | Disk read latency grouped by device |
| Disk IO Write | `SYSTEM_DISK_IO_WRITE` | Kilobytes | Disk write latency grouped by device |

## Filesystem {#filesystem}

Category identifier: `Kube_Cluster_Filesystem`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Filesystem Free | `SYSTEM_FILESYSTEM_USAGE_FREE` | Bytes | Free filesystem space |
| Filesystem Reserved | `SYSTEM_FILESYSTEM_USAGE_RESERVED` | Bytes | Reserved filesystem space |
| Filesystem Used | `SYSTEM_FILESYSTEM_USAGE_USED` | Bytes | Used filesystem space |

## Horizontal Pod {#horizontal-pod}

Category identifier: `kube_horizontal_pod`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Horizontal Pod Autoscaler Status Current Replicas | `kube_horizontalpodautoscaler_status` | Count | Horizontal Pod Autoscaler Status Current Replicas |

## Istio {#istio}

Category identifier: `Kube_istio`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Frontend Connections | `ingress_frontend_connections` | Count | Total Ingress Frontend Connections |
| Frontend Incoming Traffic | `ingress_frontend_bytes_in` | Bytes | Total Frontend Incoming Traffic |
| Frontend Outgoing Traffic | `ingress_frontend_bytes_out` | Bytes | Frontend Outgoing Traffic |
| Total Request | `ingress_request_total` | Count | Total Request |
| Total Errors | `ingress_request_errors` | Count | Total Errors |
| Istio High Total Request Rate | `istio_total_request_rate` | Count | High total request rate in Istio. |
| Istio High 4xx Error Rate | `istio_high_4xx_error_rate` | Count | High rate of 4xx errors in Istio. |
| Istio High 5xx Error Rate | `istio_high_5xx_error_rate` | Count | High rate of 5xx errors in Istio. |
| Istio High Request Latency | `istio_high_request_latency` | Seconds | High request latency in Istio. |
| Istio Latency 99 Percentile | `istio_latency_99_percentile` | Seconds | 99th percentile request latency. |
| Global request volume | `istio_global_request_volume` | ReqPerSec | istio Global request volume |
| Global success rate | `istio_global_success_rate` | Percentage | istio Global success rate |
| P50 response time | `istio_P50_response_time` | Milliseconds | istio P50 response time |
| P90 response time | `istio_P90_response_time` | Milliseconds | istio P90 response time |
| Success rate | `istio_Success_rate` | Percentage | istio Success rate |
| Frontend Connections | `kube_ingress_frontend_connections` | Count | Frontend Connections |
| Frontend Incoming Traffic | `kube_ingress_frontend_bytes_in` | Bytes | Frontend Incoming Traffic |
| Frontend Outgoing Traffic | `kube_ngress_frontend_bytes_out` | Bytes | Frontend Outgoing Traffic |
| Total Request | `kube_ingress_request_total` | Count | Total Request |
| Total Errors | `kube_ingress_request_errors` | Count | Total Errors |

## Journey {#journey}

Category identifier: `Kube_journey`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Success | `cust_journey_success_count` | Count | journey success count |
| Slow | `cust_journey_slow_count` | Count | journey slow count |
| Failed | `cust_journey_failed_count` | Count | journey failed count |
| Technical Declined | `cust_journey_td_count` | Count | journey Technical Declined count |
| Business Declined | `cust_journey_bd_count` | Count | journey Business Declined count |
| Avg Response Time | `cust_journey_avg_response_time` | Milliseconds | journey avg response time |
| TD Percentage | `cust_journey_td_percentage` | Percentage | TD Percentage Data |
| BD Percentage | `cust_journey_bd_percentage` | Percentage | BD Percentage Data |
| Total | `cust_journey_total_count` | Count | Total Journey Data |
| Total 5xx | `cust_journey_total5xx_count` | Count | journey total 5xx |
| Percentage of 5xx | `cust_journey_total5xx_percentage` | Percentage | journey Percentage data for 5xx |

## Kafka {#kafka}

Category identifier: `kafka_server`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Producer Count | `KUBE_KAFKA_PRODUCER_COUNT` | Count | Count of Kafka Producer |
| Active Controllers | `KUBE_KAFKA_ACTIVE_CONTROLLERS` | Count | Count of Kafka Active Controller |
| Total of Topics | `KUBE_KAFKA_TOTAL_OF_TOPICS` | Count | Total of Topics |
| Under Replicated Partitions | `KUBE_KAFKA_UNDER_REPLICATED_PARTITIONS` | Count | Under Replicated Partitions |
| Online Partitions | `KUBE_KAFKA_ONLINE_PARTITIONS` | Count | Online Partitions |
| Offline Partitions | `KUBE_KAFKA_OFFLINE_PARTITIONS` | Count | Offline Partitions |

## Memory {#memory}

Category identifier: `Kube_Memory_Util`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Mem Util | `Kube_Memory_Util` | Percentage | Cluster Level Memory utilization |
| System Memory Used | `SYSTEM_MEMORY_USED` | Bytes | Total memory used in cluster |
| System Memory Free | `SYSTEM_MEMORY_FREE` | Bytes | Free memory available in cluster |

## NameSpace {#namespace}

Category identifier: `Kube_NameSpace`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| No Of NameSpace | `Kube_No_Of_NameSpace` | Count | Number of namespaces in cluster |
| Containers Per Namespace | `Kube_Containers_Per_Namespace` | Count | The number of containers running in a given namespace in a Kubernetes cluster. |
| Containers Waiting Per Namespace | `Kube_Containers_Waiting_Per_Namespace` | Count | Number of Container with status as waiting per namespaces |
| Containes Terminated Per Namespace | `Kube_Containers_Terminated_Per_Namespace` | Count | Number of Container with status as terminated per namespaces |
| Containers Running Per Namespace | `Kube_Containers_Running_Per_Namespace` | Count | Number of Container with status as running per namespaces |
| Containers Ready Per Namespace | `Kube_Containers_Ready_Per_Namespace` | Count | Number of Container with status as ready per namespaces |
| Container Restarted Per Namespace | `Kube_Containers_Restarted_Per_Namespace` | Count | Numbr of time the containers were restarted per namespace |
| Container Restart OOM Per Namespace | `Kube_Containers_Restarted_OOM_Per_Namespace` | Count | Number of container restart due to out of memory per namespace. |
| Pods Per Namespace | `Kube_Pods_Per_Namespace` | Count | Number of pods per namepace |

## Network {#network}

Category identifier: `Kube_Cluster_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Network Connections | `SYSTEM_NETWORK_CONNECTIONS` | Count | Active network connections |
| Network Dropped Transmit | `SYSTEM_NETWORK_DROPPED_TRANSMIT` | Count | Dropped transmitted packets |
| Network Dropped Receive | `SYSTEM_NETWORK_DROPPED_RECEIVE` | Count | Dropped received packets |
| Network Errors Transmit | `SYSTEM_NETWORK_ERRORS_TRANSMIT` | Count | Transmission errors |
| Network Errors Receive | `SYSTEM_NETWORK_ERRORS_RECEIVE` | Count | Receive errors |
| Network IO Transmitted | `SYSTEM_NETWORK_IO_TRANSMITTED` | Count | Bytes transmitted |
| Network IO Received | `SYSTEM_NETWORK_IO_RECEIVED` | Count | Bytes received |
| Packets Transmitted | `SYSTEM_NETWORK_PACKETS_TRANSMITTED` | Count | Packets transmitted |
| Packets Received | `SYSTEM_NETWORK_PACKETS_RECEIVED` | Count | Packets received |

## Node Condition {#node-condition}

Category identifier: `Node_Status_Condition`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Node Status Condition Ready | `k8s_kube_node_status_condition_ready` | Count | Status of the node for the condition ‘Ready’ |
| Node Status Condition Memory Pressure | `k8s_kube_node_status_condition_memory_pressure` | Count | Status of the node for the condition ‘Memory Pressure’ |
| Node Status Condition Disk Pressure | `k8s_kube_node_status_condition_disk_pressure` | Count | Status of the node for the condition ‘Disk Pressure’ |
| Node Status Condition Network Unavailable | `k8s_kube_node_status_condition_network_unavailable` | Count | Status of the node for the condition ‘Network Unavailable’ |
| Node Status Condition Pid Pressure | `k8s_kube_node_status_condition_pid_pressure` | Count | Status of the node for the condition ‘PID Pressure’ |

## Nodes {#nodes}

Category identifier: `Kube_Nodes`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number Of Nodes | `kube_Number_Of_Nodes` | Count | Number of Nodes in Cluster |

## Otel exporter {#otel-exporter}

Category identifier: `Kube_Otel_exporter`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Spans exported success per service | `otel_spans_exported_success_total_increase_per_service` | Count | Number of Spans exported success per service |
| Spans seen per service | `otel_spans_seen_total_increase_per_service` | Count | Number of Spans seen per service |
| Spans exported failed per service | `otel_spans_exported_failed_total_increase_per_service` | Count | Number of Spans exported failed per service |
| Dropped spans per service | `otel_dropped_spans_increase_service_1m` | Count | Number of Spans Dropped per service |
| Queue size per service | `otel_queue_size_service` | Count | Number of Queue size per service |

## Pod {#pod}

Category identifier: `Kube_Cluster_Pod`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Number Of Pods | `Kube_Cluster_Number_Of_Pods` | Count | Number of pods in cluster |

## Request {#request}

Category identifier: `Kube_Request`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Count Of Api Server Request Latencies | `KUBELET_REQUEST_COUNT` | Count | number of requests made to the API server |
| Sum Of Api Server Request Latencies | `KUBELET_REQUEST_DURATION` | Microseconds | total latency of a specific resource or verb |

## Storage {#storage}

Category identifier: `Kube_Storage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| PVC Pending | `Kube_PVC_Pending` | Count | PVC Pending |
| PVC Lost | `Kube_PVC_Lost` | Count | PVC Lost |
| PVC Total Size | `kube_pvc_total_size` | Count | kube PVC total size. |
| PVC Utilization | `kube_pvc_utilization` | Count | kube PVC Utilization. |
